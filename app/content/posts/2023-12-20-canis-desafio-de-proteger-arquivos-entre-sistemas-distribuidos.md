---
title: "CANIS: o desafio de proteger arquivos entre sistemas distribuídos"
date: "2023-12-20"
excerpt: "Criado a partir de uma pesquisa independente sobre segurança de dados, o CANIS separa a criptografia de arquivos do gerenciamento de chaves. Entenda como a arquitetura funciona, por que ela surgiu e quais cuidados exige."
category: "security"
author: "Tech Chain Editorial"
image: "https://cdn.pixabay.com/photo/2022/10/09/15/41/chess-7509509_1280.jpg"
draft: false
---

Em uma instituição financeira, é comum que diferentes sistemas precisem trocar arquivos com informações sensíveis. Um serviço gera dados de transações, outro realiza a conciliação e um terceiro prepara relatórios. Esses arquivos podem passar por armazenamento compartilhado e processos automatizados antes de chegar ao destino.

Criptografar o conteúdo antes de enviá-lo parece resolver o problema. Mas surge outra pergunta: **como o sistema que recebe o arquivo consegue descriptografá-lo sem que as chaves privadas precisem circular entre as aplicações?**

Foi a partir de questões desse tipo que o engenheiro de software Tiago Souza desenvolveu o [CANIS](https://github.com/metiago/canis), um projeto Java de código aberto voltado ao gerenciamento de chaves criptográficas para a troca de arquivos entre sistemas distribuídos. A proposta é manter a criptografia dos arquivos nas aplicações e concentrar determinadas operações de gerenciamento de chaves em um serviço separado.

A arquitetura reduz a necessidade de distribuir chaves privadas, mas introduz uma dependência importante: os sistemas passam a contar com a disponibilidade e a segurança do serviço de chaves para recuperar seus arquivos.

### Da preocupação com vazamentos ao primeiro projeto

A história começou em 2017. Na época, Souza trabalhava com desenvolvimento de software no setor financeiro e iniciou uma pesquisa independente motivada por incidentes de vazamento de dados, especialmente os que envolviam informações bancárias.

Na entrevista fornecida para este artigo, ele relata que encontrou materiais sobre algoritmos e ferramentas de criptografia, mas que a dificuldade estava em transformar esse conhecimento em uma solução integrada aos sistemas das empresas. O contexto também mudou rapidamente: em 2018, o GDPR passou a ser aplicável na União Europeia e a LGPD foi sancionada no Brasil.

Souza escolheu Java, uma tecnologia que já conhecia do ambiente bancário e que oferecia bibliotecas e mecanismos de segurança adequados ao desenvolvimento. A primeira versão do CANIS foi disponibilizada como código aberto em 2018. Segundo o desenvolvedor, algumas empresas passaram a utilizar o software em seus ambientes. Isso é um relato de adoção, não uma medida independente de escala ou maturidade operacional.

O projeto evoluiu para uma segunda versão e, em 2020, Souza iniciou um processo de registro de software no Instituto Nacional da Propriedade Industrial (INPI). O desafio técnico, porém, permaneceu o mesmo: proteger os arquivos sem transformar cada integração entre sistemas em um projeto próprio de distribuição e recuperação de chaves.

### O arquivo é criptografado na aplicação, não no servidor de chaves

Imagine dois serviços: um produz um arquivo de conciliação e o outro precisa processá-lo algumas horas depois. O produtor não precisa esperar que o consumidor esteja conectado, mas deve garantir que apenas quem possui a autorização e o material criptográfico adequados consiga recuperar o conteúdo.

No modelo documentado pelo CANIS, o cliente Java obtém a chave pública associada ao destinatário e gera uma chave simétrica AES para proteger o arquivo. O conteúdo é criptografado com AES-GCM; em seguida, a chave AES é protegida com RSA usando a chave pública do destinatário. O resultado é armazenado em um envelope criptográfico identificado como `CANISHYB1`, conforme a [especificação do protocolo CANISP](https://github.com/metiago/canis/blob/master/docs/canisp-protocol.md).

Essa combinação é conhecida como criptografia híbrida. A criptografia simétrica é usada para o conteúdo do arquivo, enquanto a assimétrica protege a chave que permite recuperá-lo.

Quando o consumidor recebe o arquivo, utiliza o serviço CANIS para realizar a operação de recuperação da chave AES protegida e, com ela, descriptografa o conteúdo localmente. O servidor de chaves não precisa receber o arquivo inteiro nem acessar seu texto claro para executar essa operação.

Isso faz diferença quando os sistemas compartilham um diretório, um armazenamento de objetos ou um pipeline de processamento. O arquivo pode ficar armazenado em sua forma criptografada enquanto as aplicações cuidam de produzir e consumir os dados em momentos diferentes.

A separação, entretanto, tem um custo operacional. Se o serviço de chaves estiver indisponível no momento da recuperação, o consumidor poderá ficar impedido de processar um arquivo que já está armazenado e acessível. A disponibilidade do armazenamento e a capacidade de descriptografar o conteúdo são problemas distintos.

### Por que criar um protocolo próprio?

A criptografia resolvia apenas parte do trabalho. Os clientes também precisavam solicitar chaves públicas, interagir com o serviço e tratar respostas de forma consistente. Para isso, o CANIS adotou um protocolo de comunicação próprio, chamado **CANISP**.

A implementação documentada, CANISP/1, usa requisições e respostas sobre TCP. Seus comandos são textuais e as respostas incluem indicação de comprimento. A abordagem foi inspirada na simplicidade de interação de sistemas como o Redis, mas não implementa o protocolo RESP do Redis.

Para quem desenvolve aplicações Java, o projeto oferece o cliente `JpawClient`, que encapsula essa comunicação. Assim, uma aplicação não precisa implementar diretamente os comandos do protocolo para usar o serviço.

Ter um protocolo próprio dá ao projeto controle sobre a interface, mas também traz responsabilidades. Mudanças nos comandos, na autenticação e nos formatos das mensagens podem quebrar clientes que continuam executando versões anteriores. A [documentação de versionamento](https://github.com/metiago/canis/blob/master/docs/versioning.md) registra, por exemplo, incompatibilidade entre um cliente Java anterior e a exigência de TLS mútuo na configuração atual do servidor.

A documentação apresentada descreve o software como ainda em desenvolvimento pré-produção. Por isso, a compatibilidade entre versões deve ser verificada antes de qualquer integração, em vez de presumida.

### Centralizar chaves facilita a integração, mas concentra confiança

Uma das escolhas centrais do CANIS é manter as chaves privadas assimétricas sob responsabilidade de um serviço dedicado. Isso evita que cada aplicação precise armazenar e proteger sua própria cópia dessas chaves.

Em contrapartida, o servidor se torna um componente sensível da infraestrutura. Quem consegue executar operações de recuperação de chaves, quais clientes podem acessar quais registros e como o serviço é administrado passam a ser questões tão importantes quanto o algoritmo usado para criptografar os arquivos.

O [modelo de ameaças do projeto](https://github.com/metiago/canis/blob/master/docs/threat-model.md) parte de um ambiente administrado pela própria organização. Ele não oferece, por si só, as mesmas propriedades de isolamento e proteção de chaves que uma solução apoiada em hardware dedicado, como um HSM, ou um serviço gerenciado de chaves com controles específicos.

Há ainda uma verificação necessária antes do uso: a documentação do projeto apresenta descrições que precisam ser reconciliadas sobre a autorização de acesso a chaves por cliente. Uma conexão autenticada não prova, sozinha, que um cliente só pode executar operações sobre as chaves que lhe pertencem. Esse comportamento precisa ser testado na versão efetivamente implantada.

Para equipes com requisitos de isolamento mais rígidos, separar instâncias do serviço ou escolher outra arquitetura pode ser mais apropriado. A centralização reduz a dispersão das chaves privadas, mas não elimina a necessidade de definir limites de confiança.

### O teste decisivo acontece na recuperação

Existe uma falha que pode ser mais difícil de perceber do que um erro de criptografia: perder a capacidade de abrir arquivos antigos porque as chaves deixaram de estar disponíveis.

No CANIS, os pares de chaves ficam registrados em um banco de dados criptografado, protegido por uma chave mestra AES separada. O projeto documenta verificações de configuração e permissões para essa chave, mas essas medidas não substituem a segurança do sistema operacional nem protegem contra todos os acessos privilegiados.

O [guia de recuperação operacional](https://github.com/metiago/canis/blob/master/docs/operational-recovery.md) orienta a manter backups verificáveis tanto do banco de chaves quanto da chave mestra correspondente. Também recomenda testar a restauração usando um arquivo criptografado anteriormente.

Essa última etapa é especialmente importante. Conseguir iniciar o servidor após restaurar um backup não garante que um relatório guardado há meses ainda possa ser aberto. O teste precisa incluir a recuperação real do conteúdo, com o material criptográfico restaurado.

A documentação também reconhece limites de durabilidade relacionados a falhas de armazenamento e interrupções de energia. Esses cenários precisam ser avaliados no ambiente em que o serviço será executado.

### Onde o CANIS se encaixa

O CANIS foi pensado para um cenário específico: aplicações distribuídas que trocam arquivos sensíveis, muitas vezes de forma assíncrona, dentro de um ambiente controlado pela própria organização. Sua proposta é especialmente interessante quando a equipe quer evitar a circulação de chaves privadas entre sistemas e manter o conteúdo em texto claro fora do armazenamento compartilhado.

Isso não significa que seja a escolha adequada para qualquer necessidade de gerenciamento de chaves. Antes de adotá-lo, uma equipe precisaria verificar pelo menos quatro pontos: o isolamento de acesso entre clientes, a recuperação após perda do banco ou da chave mestra, a compatibilidade entre versões e o comportamento das aplicações quando o serviço fica indisponível. Requisitos de HSM, disponibilidade gerenciada ou isolamento forte entre organizações podem apontar para outras soluções.

O [repositório do CANIS](https://github.com/metiago/canis) permite examinar o código e a documentação, mas não apresenta, no material analisado para este artigo, benchmarks comparativos ou uma avaliação independente que justifique promessas de desempenho e segurança para ambientes de produção.

Para Souza, disponibilizar o projeto como código aberto foi também uma forma de compartilhar o conhecimento acumulado durante a pesquisa e a experiência com sistemas financeiros. O resultado é um exemplo concreto de uma decisão recorrente na engenharia de software: uma operação aparentemente simples, como criptografar um arquivo, se torna mais complexa quando precisa funcionar entre aplicações independentes, ao longo do tempo e diante de falhas.

**O desafio não termina quando o arquivo é criptografado. Ele termina quando o destinatário autorizado consegue recuperá-lo com segurança, inclusive depois que a infraestrutura falha.**
