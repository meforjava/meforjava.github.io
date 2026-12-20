---
title: "CANIS: criptografia de envelope e proteção de chaves privadas na integração de sistemas Java"
date: "2024-03-07"
excerpt: "Estudo de caso sobre a arquitetura do CANIS, a criptografia híbrida de arquivos, o gerenciamento de chaves privadas e a integração segura entre sistemas Java."
category: "security"
author: "Tiago Souza"
image: ""
draft: false
---

### Resumo

A troca assíncrona de arquivos entre sistemas exige proteção que se estenda além da duração de uma conexão de rede. Criado em 2018, o CANIS é um projeto Java voltado à integração segura de aplicações e à separação entre a criptografia de arquivos e as operações com chaves privadas.

O sistema produtor cifra localmente o conteúdo com uma chave AES gerada para cada arquivo, protege essa chave com a chave pública RSA do destinatário e publica um envelope criptográfico. O consumidor recupera a chave de dados por meio do protocolo CANISP e decifra o arquivo localmente. Este estudo de caso examina a arquitetura, o protocolo, os mecanismos criptográficos, a autorização vinculada à identidade e as estratégias de recuperação.

Palavras-chave: Java, criptografia de envelope, gerenciamento de chaves, sistemas distribuídos, AES-GCM, RSA-OAEP, TLS mútuo, troca assíncrona de arquivos.

### 1. Introdução: o arquivo como interface entre sistemas

Uma chave simétrica compartilhada entre produtores e consumidores é simples de distribuir, mas amplia o acesso aos arquivos para todos os detentores dessa chave. Na criptografia assimétrica, o produtor pode utilizar somente a chave pública do destinatário. O desafio passa a ser preservar a chave privada sem replicá-la em cada aplicação.

As pesquisas que deram origem ao CANIS começaram em 2017, em um contexto de preocupação com vazamentos de dados. A primeira versão foi criada em 2018 como um projeto de código aberto, com o objetivo de facilitar a integração entre sistemas que necessitavam trocar arquivos de forma protegida.

A proposta do CANIS consiste em manter chaves assimétricas de serviços em um componente dedicado, enquanto as aplicações manipulam o conteúdo dos arquivos. O produtor utiliza a chave pública do destinatário; o consumidor recupera a chave de criptografia de dados (Data Encryption Key, DEK) por meio de uma operação com chave privada. A contribuição analisada está no padrão de integração e na interface entre sistemas, não na criação de um novo algoritmo criptográfico.

Escopo e método. O objeto de estudo é a implementação disponível no repositório público do CANIS, revisão 6fa28afb41dfef1e76b658cfd960999545969e49, consultada em 20 de dezembro de 2026: https://github.com/metiago/canis/tree/6fa28afb41dfef1e76b658cfd960999545969e49

### 2. Separação entre o fluxo de dados e o fluxo de chaves

A arquitetura distingue três categorias de chaves, cada qual com escopo e ciclo de vida próprios:

a DEK de cada arquivo, o par de chaves RSA associado a um serviço e a chave mestra utilizada para proteger o repositório persistente de chaves. As recomendações do NIST sobre gerenciamento de chaves fornecem fundamentos para distinguir seus requisitos de proteção e ciclo de vida. [1] O produtor consulta a chave pública do destinatário, gera uma DEK, cifra o conteúdo e protege a DEK. O envelope resultante é enviado ao armazenamento. Posteriormente, o consumidor recupera o envelope, envia a DEK protegida para recuperação e decifra localmente o arquivo.

```text
Produtor         Armazenamento compartilhado          Consumidor
   |                         |                             |
   |-- envelope cifrado ---> |                             |
   |                         |-- envelope cifrado ------>|
   |                         |                             |
   +-- consulta de chave -- CANIS -- recuperação DEK -----+
                             |
                     repositório cifrado
                             |
                     chave mestra separada
```

Figura 1. Fluxos conceituais de dados e controle. O conteúdo do arquivo não passa pelo CANIS; a consulta da chave pública e a recuperação da chave de dados protegida são operações de controle. O diagrama representa a arquitetura lógica, não uma topologia de implantação.

O volume de dados da operação de recuperação no servidor de chaves não aumenta com o tamanho do arquivo: o servidor processa a DEK encapsulada, e não o arquivo completo. O armazenamento é responsável pelo transporte ou disponibilização do artefato. Essa característica decorre da arquitetura e não representa um resultado de desempenho medido.

O serviço de chaves, entretanto, torna-se uma dependência crítica. Se a consulta da chave pública ou a recuperação da DEK estiver indisponível, a operação poderá aguardar ou falhar. É necessário preservar os arquivos cifrados durante novas tentativas, diferenciar chaves ausentes de falhas transitórias de comunicação e evitar a substituição de uma chave apenas porque uma recuperação falhou.

### 3. Construção criptográfica e representação dos arquivos

O cliente combina AES-GCM e RSA-OAEP na classe EnvelopeCryptographer. O Galois/Counter Mode (GCM) oferece criptografia autenticada; durante a decifragem, a etiqueta de autenticação precisa ser verificada. A implementação gera uma nova DEK e um nonce aleatório de 12 bytes para cada envelope. A especificação NIST SP 800-38D define o GCM e estabelece a necessidade de que o nonce não se repita para a mesma chave. [2] A DEK tem 256 bits, e a etiqueta GCM tem 128 bits. Para proteger a representação da DEK, o cliente utiliza RSA/ECB/OAEPWithSHA-256AndMGF1Padding com parâmetros explícitos em OAEPParameterSpec: SHA-256 para a função de resumo e para MGF1, além de um rótulo vazio. A definição explícita evita dependência de valores padrão do provedor criptográfico. O RFC 8017 especifica o RSAES-OAEP. [3] Sejam M os bytes do arquivo, K a nova DEK, N um nonce de 96 bits e PK_R a chave pública do destinatário. Calcula-se (C, T) = GCM-Encrypt(K, N, M), em que C representa o conteúdo cifrado e T a etiqueta de autenticação. Calcula-se também W = RSA-OAEP-Encrypt(PK_R, K).

O envelope contém W, N, C e T. O consumidor recupera K por meio do serviço e calcula GCM-Decrypt(K, N, C, T), rejeitando o arquivo quando a autenticação falha.

O formato binário CANISHYB1, observado na revisão analisada, armazena um identificador seguido de quatro comprimentos codificados com DataOutputStream.writeInt e dos respectivos vetores de bytes. O formato não inclui o nome do serviço; a aplicação deve preservar a associação entre o envelope e o destinatário.

| Campo | Tamanho em bytes | Finalidade |
| --- | --- | --- |
| CANISHYB1 | 9 | Identificar o formato do envelope |
| Comprimentos (quatro inteiros) | 16 | Informar os tamanhos de W, N, C e T |
| DEK encapsulada W | 256 para RSA-2048 | Proteger a chave AES do arquivo |
| Nonce N | 12 | Valor de inicialização do GCM |
| Conteúdo cifrado C | Igual ao tamanho do arquivo | Proteger o conteúdo |
| Etiqueta de autenticação T | 16 | Verificar a autenticação GCM |

Tabela 1. Estrutura do formato CANISHYB1 para um par de chaves RSA de 2.048 bits. O cliente valida o identificador, os tamanhos do nonce e da etiqueta e o comprimento total declarado antes de recuperar a DEK.

Com RSA-2048, o tamanho do envelope é n + 309 bytes para um arquivo de n bytes. O acréscimo corresponde a 9 + 16 + 256 + 12 + 16 bytes de metadados e material criptográfico.

Para um arquivo de 1 MiB (1.048.576 bytes), o tamanho resultante é de 1.048.885 bytes, aproximadamente 0,0295% maior. O cálculo é derivado do formato binário e exclui metadados do armazenamento e do transporte; não é um benchmark.

O utilitário analisado lê arquivos e envelopes inteiros em vetores de bytes e cria estruturas intermediárias. Portanto, o consumo de memória cresce com o tamanho do arquivo. Solicitações pequenas ao servidor de chaves não significam baixo consumo de memória em todo o fluxo.

Uma implementação futura por fluxo ou por blocos deve preservar a autenticação e detectar truncamentos.

O GCM não identifica o produtor: qualquer entidade que obtenha a chave pública do destinatário pode criar um novo envelope válido. A implementação inspecionada não inclui uma assinatura digital nem utiliza updateAAD para vincular metadados adicionais. A identificação do produtor, a detecção de reenvios e a associação autenticada a identificadores de negócio exigem controles adicionais da aplicação.

### 4. CANISP/1: operações com chaves como protocolo de controle

Na revisão estudada, o CANISP/1 é um protocolo interno de solicitação e resposta sobre TCP. Os comandos são textos terminados por uma quebra de linha; as respostas contêm um comprimento representado por um inteiro de quatro bytes com sinal e uma mensagem UTF-8. Os resultados comuns possuem um prefixo identificável. O formato binário dos arquivos é independente do protocolo de comunicação e não necessita de uma conexão persistente.

O comando de cadastro (|set) cria um par RSA associado a um identificador de serviço válido, sem substituir silenciosamente uma chave existente. A consulta (|get) retorna a chave pública codificada. A recuperação (|decrypt) realiza a operação com a chave privada RSA sobre o conteúdo cifrado fornecido, correspondente a W no fluxo de envelope. A exclusão (|del) remove a chave ativa. Os comandos de versão e saúde auxiliam o diagnóstico.

O TCP é um fluxo de bytes: uma resposta pode chegar dividida em várias leituras. O cliente deve validar o comprimento declarado antes de alocar memória, e o servidor deve limitar o tamanho dos comandos recebidos. A documentação da revisão analisada estabelece limites de 1.048.576 caracteres por comando e 1.048.576 bytes por resposta alocada no cliente, com tempo limite de socket de 30 segundos. Os nomes dos serviços são validados e diferenciam maiúsculas de minúsculas. O servidor calcula o comprimento da resposta após sua codificação em UTF-8.

O cliente Java analisado retorna Optional.empty() na ausência da chave pública; falhas de comunicação, protocolo ou decodificação geram exceções. Esse comportamento difere de uma interface documentada anteriormente, que aceitava retorno nulo. O cliente também implementa AutoCloseable, encapsulando o ciclo de vida da conexão.

A biblioteca cliente Java abstrai a delimitação das mensagens, a interpretação de respostas e a conversão Base64. A compatibilidade do protocolo e a compatibilidade de formatos de envelope ainda precisam de testes próprios. Durante o desenvolvimento, é recomendável utilizar versões correspondentes do servidor e do cliente.

### 5. Da autenticação à autorização

A documentação da implantação estudada exige TLS 1.3, verificação do certificado e do nome do servidor, validação do certificado do cliente e autenticação adicional na aplicação após o estabelecimento da conexão. O RFC 8446, publicado em 2018, fornece a base histórica para o TLS 1.3. A camada de transporte autentica o canal, enquanto a política de autorização é responsabilidade da aplicação. [4] No código, a classe ClientHandler mantém a identidade de serviço da sessão (serviceIdentity), derivada do campo Common Name (CN) do certificado de cliente validado, conforme o modelo de ameaças. As operações de criação, recuperação e exclusão rejeitam os nomes de serviço que não correspondem à identidade da sessão. A consulta de chaves públicas é compartilhada entre clientes admitidos, permitindo que um produtor destine um arquivo a outro serviço.

Por exemplo, um serviço chamado ledger-export pode obter a chave pública de ledger- import. O serviço de importação recupera a DEK utilizando sua própria identidade. O servidor rejeita uma solicitação de recuperação feita pelo exportador em nome do importador. O comportamento esperado deve ser verificado em testes de integração com certificados distintos.

Esse modelo é compatível em princípio com o menor privilégio: cada componente recebe somente as permissões necessárias às suas funções. Saltzer e Schroeder discutem esse princípio de projeto em seu trabalho clássico sobre proteção de informações. [5] A política de emissão de certificados deve impedir que aplicações com autorizações independentes obtenham o mesmo CN.

Administradores, sistema operacional do servidor, infraestrutura de chaves públicas (PKI) e contas de serviço integram a base de confiança. Um cliente comprometido pode utilizar indevidamente sua própria chave, e o comprometimento privilegiado do servidor está fora do modelo de ameaças documentado. O CANIS não equivale a um módulo de segurança de hardware (HSM) ou a um serviço de gerenciamento de chaves (KMS) multitenant.

A revisão examinada contém inconsistências de documentação: o README e guias anteriores descrevem operações de chaves compartilhadas sem a mesma restrição por proprietário, enquanto o modelo de ameaças e o código do servidor descrevem autorização vinculada ao nome do serviço. Esta análise segue o comportamento do código. A documentação precisa ser reconciliada e os testes de autorização executados antes de uma implantação.

### 6. Utilização das interfaces Java no fluxo de arquivos

A Java Cryptography Architecture e as interfaces da Java Cryptography Extension fornecem mecanismos para selecionar transformações criptográficas e declarar parâmetros de operação. A documentação do Java SE 17, edição disponibilizada em 2021, descreve as classes Cipher, GCMParameterSpec e OAEPParameterSpec. [6] Na API do CANIS inspecionada, a consulta da chave pública (Optional<PublicKey>) e a recuperação da chave encapsulada são separadas das operações com arquivos em EnvelopeCryptographer. Esse utilitário aceita uma função de recuperação, mantendo o processamento do arquivo independente do transporte. O exemplo a seguir foi adaptado às assinaturas observadas na revisão do repositório;

```java
import io.canis.jpaw.client.JpawClient;
import io.canis.jpaw.utils.EnvelopeCryptographer;
import java.io.File;
import java.io.IOException;
import java.security.PublicKey;

final class LedgerExchange {
    private static final String RECIPIENT = "ledger-import";

     static void produce(File plain, File encrypted) throws Exception {
         try (JpawClient client = new JpawClient()) {
             PublicKey recipientKey = client.get(RECIPIENT)
                 .orElseThrow(() -> new IOException("Chave ausente"));
             EnvelopeCryptographer.encryptFile(plain, encrypted, recipientKey);
         }
     }

     static void consume(File encrypted, File recovered) throws Exception {
         try (JpawClient client = new JpawClient()) {
             EnvelopeCryptographer.decryptFile(encrypted, recovered,
                 wrappedKey -> client.decrypt(RECIPIENT, wrappedKey));
         }
     }
}
```

Código 1. Exemplo ilustrativo de integração entre dois processos Java configurados separadamente. Pressupõe que o destinatário já tenha criado a própria chave de serviço e que a conexão com autenticação mútua esteja configurada. O exemplo não foi executado neste estudo.

Cada método deve ser executado por uma aplicação configurada de forma independente. As identidades TLS e os repositórios protegidos de certificados e confiança devem ser provisionados fora do código-fonte. A compilação deve seguir os requisitos da revisão escolhida do CANIS, utilizando módulos de cliente e servidor compatíveis e inicializando explicitamente a base de dados. A referência ao Java SE 17 serve à fundamentação da API criptográfica. Integrações em produção devem escrever artefatos temporários e publicá-los somente após a criptografia ou a decifragem autenticada ser concluída com sucesso.

### 7. Persistência, recuperação e exclusão de chaves

A chave privada correspondente ao destinatário precisa ser preservada durante todo o período em que o envelope deve permanecer legível. Na revisão analisada, o CANIS serializa pares de chaves no formato CANISDB1 e protege o repositório por meio de uma chave mestra AES separada, na representação CANISGCM1 descrita pela documentação. O banco e a chave mestra devem ser protegidos e copiados sob controles de acesso distintos; ambos são necessários para a recuperação.

A inicialização da base de dados é explícita. O funcionamento normal não deve criar silenciosamente um repositório vazio após o desaparecimento da base anterior, pois isso poderia indicar um serviço operacional enquanto arquivos históricos já não podem ser recuperados. As instruções de recuperação distinguem uma base nova da reabertura de uma base existente.

A exclusão de uma chave remove a entrada ativa, não necessariamente todas as suas cópias em memória, backups ou snapshots. A rotação de certificados e a rotação dos pares RSA dos serviços são processos distintos. Migração e retirada de chaves precisam considerar os arquivos ainda armazenados e as regras de autorização por identidade. O formato de envelope estudado não oferece um sistema geral de versionamento de chaves.

Um exercício de recuperação deve restaurar uma base conhecida e a chave mestra correspondente em um ambiente isolado, decifrar um artefato de teste previamente criado e comparar os bytes com o original. Devem ser registrados o resultado e a revisão analisada, nunca os segredos criptográficos. A inicialização bem-sucedida do serviço, por si só, não comprova a capacidade de recuperação.

O esquema de auditoria documentado contempla autenticação, operações com chaves e falhas. O código do servidor registra rejeições por autorização e por limites de solicitações, além de limitar comandos que não sejam de verificação de saúde por endereço IP. Retenção, monitoramento e integridade dos registros coletados permanecem responsabilidades operacionais.

### 8. Comparação com abordagens alternativas

SFTP e HTTPS permitem transportar um arquivo por um canal protegido. Um envelope criptográfico na camada de aplicação pode mantê-lo cifrado mesmo após o fim da transferência.

Portanto, a proposta do CANIS complementa, e não substitui, as camadas de armazenamento e transporte.

| Abordagem | Responsabilidade pelas chaves | Principal compromisso arquitetural |
| --- | --- | --- |
| Segredo compartilhado | Distribuído entre as aplicações participantes | Integração simples; exposição mais ampla e rotação coordenada |
| Chave privada por consumidor | Cada consumidor mantém a chave do destinatário | Menor dependência central; cada aplicação precisa proteger e recuperar a chave |
| Recuperação pelo CANIS | Serviço interno mantém chaves privadas RSA; aplicações utilizam DEKs por arquivo | Operação privada centralizada; recuperação depende da disponibilidade e das identidades provisionadas |
| KMS gerenciado ou serviço com HSM | Provedor ou componente de hardware protege as chaves | Pode oferecer isolamento e recursos de ciclo de vida; integração, operação e custos dependem da solução |

A escolha entre abordagens depende do modelo de ameaças real. Quando chaves privadas precisam permanecer fora de um sistema operacional de propósito geral, pode ser necessário adotar uma solução baseada em HSM. Requisitos de isolamento multitenante, alta disponibilidade gerenciada ou certificação exigem avaliações próprias.

### 9. Avaliação e reprodutibilidade

O repositório contém testes de cliente e servidor, além de instruções de verificação com Maven. Esses testes não foram executados para este artigo. A metodologia proposta utiliza arquivos sintéticos controlados e uma revisão identificada do código, sem dados de produção.

Registre as versões do JDK, do provedor criptográfico e do Maven. Provisione dois certificados de cliente distintos, inicialize um servidor isolado e preserve uma base de referência para testar a recuperação.

| Avaliação | Procedimento | Evidência a coletar |

| --- | --- | --- |
| Ida e volta | Cifrar e decifrar arquivos vazios, de 1 KiB, 1 MiB e maiores | Igualdade dos bytes, tamanho do envelope e falhas observadas |
| Autenticação | Usar certificados confiáveis e não confiáveis; testar nome de servidor divergente | Aceitação ou rejeição e categoria de evento sem dados sensíveis |
| Autorização | Consultar chave pública alheia e tentar operações privadas em nome de outro serviço | Consulta permitida e operação privada rejeitada, se a política funcionar conforme previsto |
| Integridade | Alterar conteúdo cifrado ou etiqueta em uma cópia do envelope de teste | Falha de autenticação sem disponibilizar texto claro |
| Recuperação | Restaurar a base e a chave mestra; decifrar envelope criado antes do backup | Igualdade dos bytes e tempo de recuperação |
| Desempenho | Repetir transferências com tamanhos e níveis de concorrência fixos | Tempo de processamento, latência, pico de memória, vazão e erros |

Tabela 3. Experimentos propostos e evidências de aceitação. Os resultados esperados devem ser verificados;

Separe as etapas de criptografia no cliente, publicação no armazenamento, consulta de chave, recuperação e decifragem. Registre CPU, memória, sistema de arquivos, rede, JDK, tamanhos de arquivo, concorrência e reaproveitamento de conexões. Apresente a mediana e os percentis superiores das latências em múltiplas repetições, além da vazão, dos erros e do pico de memória.

### 10. Conclusão

Criado em 2018, o CANIS representa um estudo de caso Java de separação entre a criptografia local de arquivos e operações com chaves privadas por meio de um serviço dedicado. Na implementação analisada, AES-GCM protege o conteúdo, RSA-OAEP protege a DEK e o protocolo CANISP conduz as operações do serviço de chaves. O acréscimo teórico ao tamanho do envelope e a análise das interfaces esclarecem as responsabilidades da arquitetura.

O CANIS contribui para a segurança da informação ao oferecer mecanismos de criptografia destinados à proteção de dados sensíveis de empresas e pessoas físicas. Sua arquitetura permite que arquivos sejam compartilhados entre diferentes sistemas de forma protegida, reduzindo os riscos de exposição, acesso não autorizado e comprometimento de informações confidenciais.

Essa proteção é especialmente relevante em setores que manipulam dados financeiros, bancários, cadastrais, comerciais e pessoais. Em situações de interceptação ou acesso indevido aos arquivos criptografados, seu conteúdo permanece protegido, desde que as chaves criptográficas estejam devidamente preservadas.

Além disso, a centralização do gerenciamento de chaves criptográficas reduz a necessidade de armazenar chaves privadas em diferentes aplicações, diminuindo a superfície de exposição a potenciais ameaças.

Dessa forma, o CANIS contribui para a preservação da confidencialidade e da integridade das informações, auxiliando na redução dos impactos de incidentes de segurança, fraudes financeiras, vazamentos de dados e violações de privacidade. Sua aplicação representa uma abordagem tecnológica para fortalecer a proteção de informações em ambientes corporativos e sistemas que processam dados pessoais sensíveis, trazendo benefícios à sociedade.

### Referências bibliográficas

1. Barker, Elaine. Recommendation for Key Management: Part 1 — General. NIST SP 800-57 Part 1, Rev. [5] (2020). https://doi.org/10.6028/NIST.SP.800-57pt1r5

2. Dworkin, Morris. Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM) and GMAC. NIST SP 800-38D (2007). https://doi.org/10.6028/NIST.SP.800-38D

3. Moriarty, Kathleen, et al. PKCS #1: RSA Cryptography Specifications Version 2.2. RFC 8017 (2016). https://www.rfc-editor.org/rfc/rfc8017

4. Rescorla, Eric. The Transport Layer Security (TLS) Protocol Version 1.3. RFC 8446 (2018). https://www.rfc-editor.org/rfc/rfc8446

5. Saltzer, Jerome H.; Schroeder, Michael D. The Protection of Information in Computer Systems. Proceedings of the IEEE, v. 63, n. 9, p. 1278–1308 (1975). https://doi.org/10.1109/PROC.1975.9939

6. Oracle. Java SE 17 and JDK 17 API Specification: Cipher, GCMParameterSpec e OAEPParameterSpec (edição Java 17, 2021). https://docs.oracle.com/en/java/javase/17/docs/api/java.base/javax/crypto/Cipher.html

