---
title: "Segurança em Java: da autenticação à proteção dos dados em aplicações corporativas"
date: "2023-04-10"
excerpt: "Uma abordagem de defesa em profundidade para aplicações corporativas Java, com foco em autenticação, autorização, criptografia, gerenciamento de chaves e desenvolvimento seguro."
category: "security"
author: "Tiago Souza"
image: ""
draft: false
---

### Resumo

A segurança das aplicações Java não depende exclusivamente dos mecanismos oferecidos pela linguagem ou pelo ambiente de execução. Em sistemas distribuídos que processam informações pessoais e financeiras, falhas de autorização, entrada de dados, criptografia, configuração e dependências podem comprometer a confidencialidade e a integridade das informações mesmo quando componentes individuais funcionam corretamente. Este artigo propõe uma abordagem de defesa em profundidade para aplicações corporativas Java, com ênfase na autorização por recurso, na validação de dados, no uso seguro de APIs criptográficas e na integração de controles ao ciclo de desenvolvimento.

**Palavras-chave:** Java, segurança de aplicações, controle de acesso, criptografia, APIs, DevSecOps, proteção de dados.

### 1. Introdução: segurança além da linguagem

Aplicações corporativas desenvolvidas em Java frequentemente intermediam operações de pagamento, cadastros, relatórios, integração entre serviços e consultas a documentos confidenciais. Uma falha nesses sistemas pode expor informações pessoais, registros bancários ou estratégias comerciais, além de permitir alterações indevidas e indisponibilidade de serviços essenciais.

A plataforma Java fornece mecanismos importantes, como verificação de tipos, gerenciamento de memória, APIs para criptografia e comunicação segura. Esses recursos, entretanto, não conhecem as regras de negócio de uma aplicação. Um método pode ser executado corretamente pela JVM e ainda retornar informações a quem não deveria acessá-las. Uma consulta ao banco de dados pode ser válida e, mesmo assim, cruzar os limites de acesso entre clientes.

O OWASP API Security Top 10 de 2019 destaca problemas ligados a identidade, controle de acesso ao objeto e consumo de recursos. Essas categorias ajudam a demonstrar por que uma aplicação precisa considerar não apenas ataques à infraestrutura, mas também o uso indevido de funcionalidades legítimas. [^1]

A questão central é: como construir aplicações Java que preservem a segurança dos dados ao longo de toda a operação, desde a chegada de uma solicitação até sua persistência, processamento e auditoria?

A abordagem examinada neste artigo combina controles independentes, estabelece limites explícitos de confiança e propõe critérios verificáveis. Como cenário de referência, considera-se uma API fictícia que consulta documentos financeiros de usuários pertencentes a diferentes organizações. Os exemplos são ilustrativos e não utilizam dados de clientes.

### 2. Modelagem de ameaças e defesa em profundidade

Antes de selecionar bibliotecas ou frameworks, é necessário identificar os dados que precisam ser protegidos, seus usuários legítimos e as fronteiras entre componentes. Em uma API financeira, os ativos incluem documentos, credenciais, tokens de acesso, chaves criptográficas, metadados de negócios, registros de auditoria e a disponibilidade da operação.

Considere um cliente que se comunica por HTTPS com uma API Java. A aplicação valida sua identidade, verifica a autorização sobre o documento solicitado, consulta o banco de dados e, quando necessário, recupera o conteúdo cifrado. Um serviço de identidade e um serviço de gerenciamento de chaves podem participar do fluxo, mas possuem responsabilidades separadas.

```text
Cliente
   |
   | HTTPS
   v
API Java -------> Serviço de identidade
   |
   | validação + autorização por objeto
   v
Camada de negócio
   |
   +-----------> Banco de dados / armazenamento
   |
   +-----------> Gerenciador de chaves
   |
   +-----------> Auditoria protegida
```

*Figura 1. Arquitetura lógica de referência. A API deve verificar a identidade e a autorização antes de consultar ou decifrar dados. Os serviços auxiliares operam sob identidades e permissões próprias.*

O princípio da defesa em profundidade estabelece que nenhuma proteção isolada deve ser considerada suficiente. Se um token válido for utilizado em uma operação fora das permissões concedidas, a autorização por recurso deve restringir o acesso. Se um arquivo armazenado indevidamente for copiado, a criptografia pode reduzir a exposição de seu conteúdo, desde que as chaves permaneçam protegidas.

O modelo também explicita suas limitações. Parte-se da premissa de que o provedor de identidade, a configuração de confiança e a infraestrutura de chaves são administrados corretamente. O comprometimento integral do processo Java que possui autorização para recuperar dados em texto claro pode superar diversas barreiras; a arquitetura deve limitar o alcance desse comprometimento, não prometer sua impossibilidade.

| Ameaça | Controle principal | Limitação ou controle complementar |
| --- | --- | --- |
| Acesso a documento de outro usuário | Autorização por objeto e organização | Política deve abranger leitura, escrita e exportação |
| Injeção de código SQL | Consultas parametrizadas | Identificadores SQL dinâmicos exigem lista permitida |
| Cópia indevida de dados armazenados | Criptografia e chave separada | Controle de acesso à chave e proteção do texto claro |
| Exaustão de memória ou conexões | Limites, quotas e tempos máximos | Monitoramento e isolamento de recursos |
| Biblioteca com falha conhecida | Inventário e correção de dependências | Testes de compatibilidade e análise de risco |

*Tabela 1. Ameaças e controles no cenário proposto. As medidas são complementares e não equivalem a uma garantia absoluta de segurança.*

### 3. Autenticar não significa autorizar

A autenticação estabelece a identidade das partes. A autorização determina quais operações aquela identidade pode realizar. Confundir esses conceitos é particularmente perigoso em arquiteturas de microsserviços: aceitar uma solicitação autenticada em um endpoint não significa permitir acesso a todos os recursos atendidos pelo endpoint.

Quando uma API utiliza tokens JWT, deve validar sua assinatura com chaves confiáveis e algoritmos explicitamente permitidos, bem como o emissor, o destinatário e as restrições temporais aplicáveis. O simples ato de decodificar a representação do token não estabelece sua autenticidade; o RFC 8725 de 2020 descreve práticas para evitar interpretações inseguras de JWTs. [^2]

A aplicação deve construir o contexto de segurança somente após a validação da credencial. O identificador da organização ativa, por exemplo, deve resultar de uma associação confiável entre a identidade autenticada e a organização, não de um campo arbitrário recebido no corpo da solicitação. Também é preciso considerar expiração e revogação de permissões conforme o risco da operação.

A falha conhecida como Broken Object Level Authorization (BOLA) ocorre quando o servidor aceita que um cliente acesse um objeto sem verificar sua relação com a identidade e a ação solicitadas. O OWASP inclui esse risco na edição de 2019 dedicada à segurança de APIs. [^3]

Suponha que a regra de negócio permita a um usuário consultar somente os documentos dos quais é proprietário dentro de sua organização. A política precisa ser aplicada no acesso aos dados, independentemente de o identificador do documento ser um número sequencial ou um UUID. Identificadores difíceis de adivinhar não são controles de autorização.

Uma política de acesso explícita pode ser expressa como:

```text
permitir(U, D) = autenticado(U) e membro(U, D.organização) e titular(U, D)
```

em que U representa o usuário e D o documento. O modelo é propositalmente restrito. Em um sistema real que permita compartilhamento, delegação ou acesso por auditores, a regra deve incluir essas permissões verificáveis sem eliminar o isolamento entre organizações.

### 4. Implementação em Java: segurança no acesso ao banco de dados

Uma fronteira importante de proteção está entre a aplicação e o banco de dados. A criação de consultas por concatenação de informações externas pode permitir que valores fornecidos por um cliente sejam interpretados como parte da instrução SQL. O OWASP Top 10:2021 reúne esse problema na categoria de injeção. [^4]

A interface PreparedStatement do JDBC permite separar a estrutura da consulta de seus parâmetros. Em conjunto com a restrição por organização e proprietário, a consulta pode aplicar duas barreiras diferentes: a separação entre comandos e dados e a delimitação do conjunto de registros acessíveis. A primeira ajuda a prevenir injeção SQL; a segunda é uma regra de autorização. [^5]

O exemplo a seguir trabalha com identificadores textuais no banco de dados. O objeto Actor representa uma identidade construída exclusivamente pela camada de autenticação do servidor após a verificação da associação ativa à organização. O cliente não instancia nem fornece esse objeto diretamente.

```java
record Actor(String userId, String tenantId) {}
record DocumentSummary(String id, String status) {}

Optional<DocumentSummary> findOwnedDocument(
        DataSource ds, Actor actor, String documentId)
        throws SQLException {
    String sql = """
        SELECT id, status FROM financial_document
        WHERE id = ? AND tenant_id = ? AND owner_id = ?
        """;
    try (Connection c = ds.getConnection();
         PreparedStatement st = c.prepareStatement(sql)) {
        st.setString(1, documentId);
        st.setString(2, actor.tenantId());
        st.setString(3, actor.userId());
        try (ResultSet rs = st.executeQuery()) {
            if (!rs.next()) return Optional.empty();
            return Optional.of(new DocumentSummary(
                rs.getString("id"), rs.getString("status")));
        }
    }
}
```

*Código 1. Método ilustrativo com JDBC, utilizando Java 17. Requer os imports de java.sql, java.util.Optional e javax.sql.DataSource, além do esquema de dados indicado. A conexão utiliza uma conta de banco de dados com privilégios limitados. O fragmento não foi executado nem testado em uma base de dados.*

A assinatura do método não substitui a validação da sessão. Uma chamada ao repositório só é permitida depois de a camada de negócio estabelecer a identidade confiável e confirmar que a ação de leitura faz parte das permissões do usuário. O retorno vazio permite à API tratar recursos inexistentes e recursos não acessíveis de forma uniforme, conforme sua política de respostas.

O uso de parâmetros não torna automaticamente seguras todas as consultas. Nomes de colunas, expressões de ordenação ou tabelas geralmente não podem ser parametrizados como valores; quando precisam variar, devem ser selecionados de um conjunto conhecido pelo servidor. Bibliotecas ORM também exigem parâmetros apropriados em consultas dinâmicas.

Por fim, a API de exemplo retorna somente identificador e estado do documento. Evita expor todo o objeto persistido, que poderia conter valores, dados bancários e campos internos. A política de minimização precisa ser aplicada também na serialização de respostas, nos relatórios e nos endpoints de exportação. Os mesmos limites de acesso devem ser respeitados em operações de alteração e exclusão.

### 5. Validação de entradas e limites de processamento

O processamento de uma solicitação deve começar pela verificação de seu contrato: tipos aceitos, campos obrigatórios, comprimentos máximos, formatos válidos e faixas de valores. Validar informações na interface do usuário melhora a experiência, mas não protege a API, uma vez que clientes podem enviar solicitações diretamente.

Valores monetários, por exemplo, exigem regras explícitas de precisão, escala, moeda e limites aceitáveis. A utilização de BigDecimal evita erros associados à representação de muitos valores decimais em ponto flutuante binário, mas não verifica se uma quantia é autorizada ou se uma operação faz sentido para o negócio. Essa responsabilidade continua sendo da aplicação.

Uploads precisam ter limites de tamanho, nomes de armazenamento definidos pelo servidor, validação do tipo de conteúdo e tratamento adequado. Documentos não devem ser disponibilizados por caminhos de arquivos diretamente informados pelo cliente. Em formatos compactados, o servidor deve restringir tanto o tamanho de entrada quanto a expansão e o volume de processamento.

A desserialização nativa de objetos Java merece atenção especial. Evite reconstruir objetos a partir de fluxos de origem não confiável. Quando um sistema legado exige esse formato, filtros de desserialização, como ObjectInputFilter da plataforma Java, permitem restringir classes e características da estrutura processada, reduzindo riscos sem assegurar que o conteúdo aceito seja logicamente válido. [^6]

Outra dimensão da validação é a capacidade do sistema. Limites de paginação, concorrência, tamanho de resposta, tempo de execução e número de conexões reduzem a possibilidade de uma única operação consumir recursos desproporcionais. A edição de 2019 do OWASP API Security Top 10 trata a ausência de limites de consumo de recursos e de frequência de solicitações como um risco específico. [^7]

Esses limites devem refletir necessidades reais do negócio e ser testados sob carga normal e de fronteira. Uma política indiscriminada de bloqueio pode prejudicar usuários legítimos; uma política permissiva demais pode permitir que operações custosas afetem a disponibilidade de todo o serviço.

### 6. Criptografia no transporte, no armazenamento e na aplicação

Proteger a comunicação não é o mesmo que proteger os dados armazenados. HTTPS com TLS e certificados corretamente verificados protege a comunicação entre os pontos onde a conexão termina. A aplicação ou um intermediário autorizado ainda pode manipular o texto claro. O banco de dados e os arquivos persistidos precisam de proteções adicionais de acordo com a natureza dos dados.

Na camada de aplicação, algoritmos de criptografia autenticada permitem proteger conjuntamente o conteúdo e sua integridade. O AES-GCM é especificado pelo NIST SP 800-38D. Nesse modo, a unicidade do nonce para cada chave é uma condição de segurança; reutilizá-lo sob a mesma chave pode comprometer as garantias do algoritmo. [^8]

O exemplo seguinte demonstra a utilização de Cipher e GCMParameterSpec para cifrar um campo de tamanho limitado. A chave é fornecida por uma camada de gerenciamento confiável; o nonce é gerado com SecureRandom. Os dados associados autenticados (AAD) permitem vincular o conteúdo a um contexto de negócio, como a versão do formato e identificadores canônicos de organização e documento. Eles não são cifrados. [^9]

```java
record EncryptedField(byte[] nonce, byte[] ciphertextAndTag) {}

EncryptedField encryptField(SecretKey key, byte[] cleartext,
                            byte[] authenticatedContext)
        throws GeneralSecurityException {

    byte[] nonce = new byte[12];
    new SecureRandom().nextBytes(nonce);

    Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
    cipher.init(Cipher.ENCRYPT_MODE, key,
                new GCMParameterSpec(128, nonce));
    cipher.updateAAD(authenticatedContext);

    return new EncryptedField(
        nonce, cipher.doFinal(cleartext));
}
```

*Código 2. Exemplo conceitual de criptografia autenticada com Java 17. Requer imports de javax.crypto.Cipher, javax.crypto.SecretKey, javax.crypto.spec.GCMParameterSpec, java.security.SecureRandom e java.security.GeneralSecurityException. A aplicação deve persistir também a versão do formato e o identificador da chave. Na decifragem, deve usar o mesmo contexto e aceitar o conteúdo somente após a verificação da etiqueta de autenticação.*

O fragmento não constitui uma biblioteca criptográfica completa. A geração aleatória de nonces exige uma política que limite o volume de operações por chave com base nos requisitos de unicidade; um gerenciador deve garantir a rotação e controlar os usos. O contexto autenticado deve ser reconstruído a partir de metadados confiáveis e usar uma codificação não ambígua. O exemplo não foi submetido a uma auditoria de segurança.

Senhas constituem um caso diferente: quando não é necessário recuperar o valor original, devem ser protegidas por funções apropriadas de derivação de hash para senhas, com salt e fatores de custo adequados. Criptografia reversível e hashes rápidos de propósito geral não substituem esse controle.

A criptografia de dados pessoais e financeiros pode reduzir a exposição caso informações armazenadas sejam copiadas por uma parte sem acesso às chaves. Ela não impede que um usuário autorizado de forma indevida consulte os dados nem protege automaticamente a informação após a decifragem. Por isso, o acesso ao texto claro, os registros de log e os arquivos temporários precisam ser tratados como parte da mesma fronteira de segurança.

### 7. Gerenciamento de segredos e chaves

A qualidade de um algoritmo não compensa a exposição de sua chave. Chaves mantidas no código-fonte, parâmetros de implantação desprotegidos ou imagens de contêiner podem comprometer simultaneamente diversos ambientes. Credenciais de desenvolvimento, homologação e produção devem possuir identidade, escopo e ciclo de vida independentes.

O NIST SP 800-57 Part 1, revisão 5, descreve princípios de gerenciamento de material criptográfico, incluindo proteção, inventário e ciclo de vida de chaves. [^10] Em uma arquitetura corporativa, a aplicação deve obter acesso ao material criptográfico por um mecanismo com autenticação, autorização restrita e auditoria, em vez de manter segredos fixos no código.

Uma estratégia de rotação exige mais do que gerar uma nova chave. Caso os dados existentes precisem continuar legíveis, é necessário associar cada registro cifrado à versão de chave correspondente. A chave de gravação ativa pode mudar sem invalidar o conteúdo histórico. O processo de retirada de uma chave deve considerar os registros antigos, as cópias de segurança e o período de retenção.

As permissões do serviço de criptografia devem refletir as operações realmente necessárias. Uma aplicação que apenas produz documentos não precisa necessariamente ter acesso às operações de decifragem. A capacidade de decifrar informações em massa deve ser considerada especialmente sensível, e a auditoria deve ajudar a distinguir o uso esperado de padrões anormais.

Mesmo quando a chave está em um serviço dedicado, o processo Java que manipula a informação decifrada permanece uma superfície de exposição. O acesso a diagnósticos, dumps de memória e arquivos temporários deve ser restringido. Reduzir o tempo de vida e a quantidade de dados sensíveis mantidos na memória ajuda a limitar a exposição, mas o gerenciamento de memória da JVM não oferece garantias gerais de eliminação imediata de todas as cópias de um segredo.

### 8. Dependências, configuração e desenvolvimento seguro

A segurança do código de negócio depende também das bibliotecas, do JDK, do servidor de aplicação e da configuração de implantação. Dependências transitivas introduzidas pelo Maven ou pelo Gradle podem permanecer fora da atenção de uma equipe que monitora apenas bibliotecas declaradas diretamente.

O OWASP Top 10 de 2021 trata componentes vulneráveis e desatualizados como uma categoria de risco. A manutenção eficaz envolve identificar as versões em uso, acompanhar vulnerabilidades, remover componentes desnecessários e testar correções em tempo adequado à criticidade. [^11]

Em um fluxo de integração contínua, a análise de composição de software (SCA) ajuda a identificar dependências com vulnerabilidades conhecidas. A análise estática (SAST) pode encontrar padrões problemáticos no código; a análise dinâmica (DAST) avalia comportamentos da aplicação em funcionamento. Nenhuma dessas técnicas prova ausência de falhas, especialmente nas regras específicas de autorização.

O Secure Software Development Framework (SSDF), publicado pelo NIST em 2022, recomenda incorporar práticas de segurança ao ciclo de desenvolvimento. [^12] Isso inclui considerar requisitos de proteção no projeto, proteger os artefatos de construção, verificar o software e tratar as causas de vulnerabilidades identificadas.

A revisão de código deve procurar mais do que problemas sintáticos: mudanças na autorização, novas dependências, manipulação de segredos, falhas de tratamento de erros, aumento de privilégios e alterações em limites de recursos. O processo de entrega precisa identificar a versão real dos componentes construídos e permitir correções reproduzíveis e reversíveis.

Em produção, configure contas de serviço com o menor privilégio necessário, restrinja interfaces administrativas, evite mensagens detalhadas de exceção para clientes e separe as credenciais de ambientes. Para TLS, utilize configurações compatíveis com os requisitos contemporâneos da implantação e nunca desative a validação de certificados ou de identidades para contornar erros de integração.

### 9. Auditoria e critérios de verificação

Uma aplicação que rejeita corretamente operações indevidas precisa também registrar eventos relevantes para investigação. Registros úteis incluem identificador de correlação, tipo de operação, resultado, horário e uma referência apropriada à identidade, de acordo com as regras de privacidade. Não devem conter tokens de acesso, senhas, chaves, números completos de cartões ou o conteúdo de documentos financeiros. A categoria de falhas de registro e monitoramento do OWASP de 2021 contempla tanto ausência de registros necessários quanto exposição de dados sensíveis por logs. [^13]

Para o cenário de referência, a verificação pode utilizar organizações e usuários fictícios, documentos sintéticos e chaves geradas exclusivamente para testes. A matriz seguinte apresenta propriedades esperadas, não resultados de testes executados.

| Propriedade | Cenário de teste | Critério de aceitação |
| --- | --- | --- |
| Autenticação | Credencial expirada ou destinatário incorreto | Rejeição antes do acesso aos dados |
| Isolamento entre organizações | Usuário da organização A solicita recurso de B | Nenhum dado de B é retornado |
| Escopo do proprietário | Dois usuários da mesma organização | Acesso conforme a política de titularidade |
| Injeção SQL | Entrada com caracteres especiais e valores fora do contrato | Estrutura SQL permanece fixa; resposta adequada |
| Integridade criptográfica | Alteração de conteúdo, etiqueta ou contexto autenticado | Decifragem rejeitada e texto claro não exposto |
| Rotação de chaves | Leitura de registro antigo após a troca da chave ativa | Registros válidos permanecem recuperáveis |
| Disponibilidade | Solicitações acima dos limites definidos | Rejeição controlada, sem degradação inaceitável |
| Auditoria | Operações negadas e erros de validação | Eventos registráveis sem segredos ou dados excessivos |

*Tabela 2. Matriz proposta de verificação dos controles. Os limites quantitativos de disponibilidade devem ser definidos conforme os requisitos da aplicação.*

Para tornar a avaliação reproduzível, registre a versão do JDK e do provedor criptográfico, as revisões de código, as dependências, as configurações de segurança e os dados sintéticos utilizados. Inclua testes positivos e negativos em cada regra de acesso. A verificação deve atingir a API e a camada de persistência, e não somente métodos isolados.

Quando houver avaliação de desempenho, meça latência e taxa de processamento sob uma carga de referência, incluindo concorrência e proporção de solicitações rejeitadas. Registre as condições do ambiente e compare versões equivalentes. Não é apropriado atribuir ganhos de segurança ou percentuais de redução de incidentes a uma arquitetura sem evidências empíricas.

### 10. Conclusão

A segurança de uma aplicação Java é uma propriedade do sistema como um todo, não apenas da linguagem de programação. A combinação de autenticação confiável, autorização por recurso, consultas parametrizadas, validação de entradas, criptografia autenticada, gerenciamento de chaves e monitoramento estabelece barreiras complementares contra diferentes formas de comprometimento.

No cenário ilustrativo de documentos financeiros, a separação de responsabilidades permite distinguir a identidade do usuário de suas permissões, restringir consultas aos registros autorizados e manter a proteção dos dados armazenados. Essa abordagem pode contribuir para reduzir o impacto da exposição indevida de informações pessoais e corporativas, desde que os controles correspondam às ameaças reais e sejam operados corretamente.

A contribuição deste artigo está na integração dessas práticas em um modelo de desenvolvimento e verificação coerente. O modelo não substitui a análise de riscos de cada organização nem constitui comprovação de ausência de vulnerabilidades. A construção de sistemas confiáveis exige que as decisões de segurança sejam incorporadas desde o desenho da arquitetura, avaliadas durante a implementação e continuamente verificadas em operação.

### Referências bibliográficas

- OWASP Foundation. OWASP API Security Top 10 — edição de 2019, categorias API1 e API4. https://api-security.owasp.org/editions/2019/en/0x11-t10/

- Sheffer, Yaron; Hardt, Dick; Jones, Michael B. JSON Web Token Best Current Practices. RFC 8725 (2020). https://www.rfc-editor.org/rfc/rfc8725

- OWASP Foundation. OWASP Top 10 — edição de 2021, categorias A03, A06 e A09. https://top10.owasp.org/2021/

- Oracle. Java SE 17 & JDK 17 API Specification (edição Java 17, 2021). PreparedStatement, ObjectInputFilter, Cipher e GCMParameterSpec. https://docs.oracle.com/en/java/javase/17/docs/api/

- Dworkin, Morris. Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM) and GMAC. NIST SP 800-38D (2007). https://doi.org/10.6028/NIST.SP.800-38D

- Barker, Elaine. Recommendation for Key Management: Part 1 — General. NIST SP 800-57 Part 1, Rev. 5 (2020). https://doi.org/10.6028/NIST.SP.800-57pt1r5

- Souppaya, Murugiah; Scarfone, Karen; Dodson, Donna. Secure Software Development Framework (SSDF) Version 1.1. NIST SP 800-218 (2022). https://doi.org/10.6028/NIST.SP.800-218

[^1]: OWASP Foundation, OWASP API Security Top 10 — 2019, categorias API1 a API10.

[^2]: Yaron Sheffer, Dick Hardt e Michael B. Jones, JSON Web Token Best Current Practices, RFC 8725 (2020), seção 3.

[^3]: OWASP Foundation, API1:2019 Broken Object Level Authorization (2019).

[^4]: OWASP Foundation, A03:2021 — Injection (2021).

[^5]: Oracle, Java SE 17 & JDK 17 API Specification (edição Java 17, 2021), interface PreparedStatement.

[^6]: Oracle, Java SE 17 & JDK 17 API Specification (edição Java 17, 2021), interface ObjectInputFilter.

[^7]: OWASP Foundation, API4:2019 Lack of Resources & Rate Limiting (2019).

[^8]: Morris Dworkin, Recommendation for Block Cipher Modes of Operation: GCM and GMAC, NIST SP 800-38D (2007), seção 8.

[^9]: Oracle, Java SE 17 & JDK 17 API Specification (edição Java 17, 2021), classes Cipher e GCMParameterSpec.

[^10]: Elaine Barker, Recommendation for Key Management: Part 1 — General, NIST SP 800-57 Part 1, Rev. 5 (2020).

[^11]: OWASP Foundation, A06:2021 — Vulnerable and Outdated Components (2021).

[^12]: Murugiah Souppaya, Karen Scarfone e Donna Dodson, Secure Software Development Framework (SSDF) Version 1.1, NIST SP 800-218 (2022).

[^13]: OWASP Foundation, A09:2021 — Security Logging and Monitoring Failures (2021).
