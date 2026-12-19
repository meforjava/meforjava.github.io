*Segurança da Informação / Artigo técnico*

# CANIS: Gerenciamento de chaves criptográficas para a troca segura de arquivos em sistemas distribuídos

Criptografar um arquivo é uma operação relativamente bem compreendida. Gerenciar as chaves criptográficas que permitem a sistemas que operam de forma independente trocar e recuperar esse arquivo introduz uma categoria diferente de desafios arquiteturais e operacionais.

**Redação da Tech Chain**

Considere uma instituição financeira que opera três serviços independentes: um responsável pelo processamento de transações, outro pela conciliação e um terceiro pela elaboração de relatórios regulatórios. Cada um produz e consome arquivos que contêm informações sensíveis. Esses arquivos podem passar por ambientes de armazenamento compartilhado, redes internas e pipelines de processamento automatizado antes de chegar aos seus destinos.

Criptografar os arquivos antes de sua publicação reduz a exposição de informações sensíveis, mas deixa diversas questões sem resposta. Como um produtor obtém a chave pública do destinatário? Onde as chaves privadas devem ser armazenadas? O que acontece quando uma chave é perdida, substituída ou se torna indisponível?

Essas questões dizem respeito à arquitetura do sistema distribuído, e não apenas ao algoritmo de criptografia.

O CANIS, um projeto Java de código aberto desenvolvido pelo engenheiro de software Tiago Souza, aborda esse problema separando a criptografia de arquivos do gerenciamento de chaves criptográficas. As aplicações realizam a criptografia localmente, enquanto um serviço dedicado gerencia as chaves assimétricas necessárias para viabilizar a troca assíncrona de arquivos.

O benefício arquitetural está na separação de responsabilidades. Em contrapartida, o acesso ao material criptográfico passa a depender de um componente de infraestrutura compartilhado.

## Dos sistemas financeiros a uma arquitetura de gerenciamento de chaves

As origens do CANIS remontam a 2017, quando Tiago Souza começou a realizar pesquisas independentes na área de segurança da informação, motivado por incidentes de vazamento de dados sensíveis, especialmente no setor bancário.

Sua experiência profissional no desenvolvimento de software para bancos e instituições financeiras proporcionou uma perspectiva prática sobre o problema. As organizações lidavam com volumes consideráveis de informações confidenciais, ao mesmo tempo que enfrentavam os custos e a complexidade técnica associados à implementação de mecanismos de segurança adequados.

O cenário regulatório reforçou essas preocupações em 2018, quando o Regulamento Geral sobre a Proteção de Dados (GDPR) da União Europeia passou a ser aplicável e o Brasil sancionou a Lei Geral de Proteção de Dados Pessoais (LGPD).

Segundo Tiago Souza, um dos principais desafios não era identificar técnicas criptográficas, mas transformar os resultados da pesquisa em um software capaz de atender aos requisitos de integração corporativa.

A escolha do Java refletiu esse contexto. Sua presença consolidada nos sistemas bancários e de pagamentos, aliada ao seu ecossistema de segurança, ofereceu uma base para o desenvolvimento de uma solução que pudesse ser integrada às aplicações existentes.

A primeira versão do CANIS foi desenvolvida e disponibilizada como software de código aberto em 2018. Tiago Souza relata que algumas empresas passaram a utilizar o software em seus próprios ambientes. À medida que o projeto evoluiu para sua segunda versão, ele iniciou, em 2020, um processo de registro de software junto ao Instituto Nacional da Propriedade Industrial (INPI), no Brasil.

O projeto surgiu de uma distinção que permanece relevante nas arquiteturas distribuídas contemporâneas: implementar criptografia não equivale a projetar um sistema para o gerenciamento de informações criptografadas.

## Separando a criptografia de arquivos do gerenciamento de chaves

Uma abordagem direta para a troca de arquivos criptografados consiste em distribuir as chaves criptográficas diretamente às aplicações participantes. Isso pode ser administrável quando apenas dois serviços estão envolvidos, mas a inclusão de novas integrações traz responsabilidades adicionais de configuração, armazenamento de chaves e gerenciamento de seu ciclo de vida.

O CANIS adota uma arquitetura cliente-servidor na qual os pares de chaves criptográficas são gerenciados por um serviço dedicado, enquanto a criptografia e a descriptografia dos arquivos ocorrem dentro das aplicações participantes.

A [documentação do protocolo CANISP](https://github.com/metiago/canis/blob/master/docs/canisp-protocol.md) do projeto descreve um modelo de criptografia híbrida que combina criptografia simétrica e assimétrica.

A aplicação produtora obtém a chave pública associada ao destinatário pretendido. O cliente Java gera uma chave AES, criptografa o arquivo utilizando AES-GCM e protege essa chave AES com a chave pública RSA do destinatário. O conteúdo criptografado e as informações criptográficas associadas são armazenados em um envelope de arquivo identificado como `CANISHYB1`.

O arquivo resultante pode ser publicado em um ambiente de armazenamento compartilhado sem que a infraestrutura de armazenamento precise processar seu conteúdo em texto claro.

Quando uma aplicação consumidora obtém o arquivo criptografado, ela solicita ao CANIS a recuperação da chave AES protegida. O servidor executa a operação correspondente com a chave privada, permitindo que a aplicação descriptografe o arquivo localmente.

Essa separação é importante porque o serviço de gerenciamento de chaves não precisa receber o documento, o relatório de transações ou o conjunto de dados integral que está sendo trocado. Sua responsabilidade é gerenciar o material criptográfico necessário para recuperar essas informações.

Isso também permite que produtores e consumidores operem de forma assíncrona. A aplicação destinatária não precisa estar em execução quando a aplicação produtora publica um arquivo criptografado.

Entretanto, isso não elimina as dependências de infraestrutura. Um produtor precisa ter acesso à chave pública apropriada, e um consumidor precisa ter acesso à operação correspondente de recuperação da chave. Portanto, a indisponibilidade do serviço de gerenciamento de chaves pode atrasar o processamento, mesmo quando os arquivos criptografados permanecem acessíveis.

## Um protocolo dedicado torna a criptografia uma questão de integração

Durante o desenvolvimento do CANIS, Tiago Souza identificou que a criptografia de arquivos, por si só, não ofereceria uma solução completa. As aplicações participantes também precisavam de um mecanismo consistente para se comunicar com o serviço de gerenciamento de chaves.

Esse requisito deu origem ao CANISP, o protocolo de comunicação interno do projeto.

A implementação documentada, `CANISP/1`, utiliza um modelo de requisição e resposta sobre TCP, com comandos textuais e respostas precedidas por um indicador de comprimento. Seu design se inspira no estilo de comunicação do Redis, sem implementar o Redis Serialization Protocol (RESP).

O protocolo disponibiliza operações para gerar pares de chaves criptográficas, obter chaves públicas, recuperar material criptográfico criptografado e excluir chaves registradas. As aplicações podem acessar essas operações por meio do cliente Java do projeto, `JpawClient`, em vez de implementar o protocolo de comunicação por conta própria.

A versão atual em desenvolvimento exige autenticação mútua por meio do TLS 1.3, seguida da verificação de credenciais na camada de aplicação. Limites de comunicação, validação de entradas e respostas de erro controladas também fazem parte da interface documentada.

A definição de um protocolo dedicado proporciona ao CANIS um contrato explícito entre o serviço e seus clientes. Ela também cria uma obrigação de manutenção que vai além da implementação do servidor.

Alterações no comportamento dos comandos, nos requisitos de autenticação ou nos formatos das mensagens podem afetar aplicações implantadas de forma independente. A [documentação de versionamento](https://github.com/metiago/canis/blob/master/docs/versioning.md) do projeto ilustra essa distinção: o cliente Java publicado anteriormente é incompatível com a configuração obrigatória de TLS mútuo do servidor atual.

Atualmente, a documentação indica que o projeto está em fase de desenvolvimento pré-produção, com a previsão de que as garantias de compatibilidade do protocolo sejam estabelecidas em sua primeira versão pronta para produção.

Um protocolo dedicado pode simplificar a integração ao oferecer às aplicações uma interface consistente, mas seu valor depende, em última análise, da capacidade de evolução dessa interface sem comprometer os sistemas existentes ou o acesso a informações criptografadas anteriormente.

## A centralização das chaves criptográficas altera o limite de confiança

Manter as chaves privadas assimétricas dentro de um serviço dedicado reduz a necessidade de distribuí-las entre os ambientes das aplicações.

Esse é um benefício arquitetural significativo, especialmente quando as aplicações são implantadas de forma independente e mantidas por diferentes equipes de engenharia. Cada local adicional que contém material de chaves privadas pode introduzir um novo conjunto de responsabilidades relacionadas ao armazenamento, aos backups e ao controle de acesso.

A centralização, entretanto, concentra a responsabilidade em vez de eliminá-la.

A arquitetura do CANIS é destinada a ambientes gerenciados pelas próprias organizações. Seu modelo de segurança pressupõe que os administradores de infraestrutura, os sistemas operacionais, os processos de implantação e a infraestrutura corporativa de identidade sejam confiáveis.

O projeto se distingue explicitamente dos serviços de gerenciamento de chaves em nuvem pública, dos módulos de segurança de hardware (HSMs) e das plataformas de segurança com múltiplos locatários (multi-tenant).

Essa distinção é importante ao avaliar sua adequação a um determinado ambiente. Uma conexão autenticada estabelece que um cliente foi autorizado a acessar o serviço, mas a autenticação, por si só, não define o escopo das operações que esse cliente deve ter permissão para executar.

Atualmente, o README do repositório e a documentação do modelo de ameaças descrevem abordagens diferentes para a autorização de acesso às chaves no nível do cliente. Consequentemente, uma organização que esteja avaliando o CANIS precisaria verificar o comportamento efetivo da autorização na versão específica a ser implantada antes de confiar no isolamento entre aplicações.

Para aplicações que operam sob requisitos de segurança independentes, pode ser necessário implantar instâncias separadas do serviço para estabelecer limites de confiança apropriados.

A lição mais ampla para a engenharia de software é que o armazenamento criptografado, as conexões autenticadas e o gerenciamento centralizado de chaves tratam de diferentes aspectos da segurança. Nenhum deles deve ser considerado um substituto para um modelo de autorização claramente definido.

## A recuperação faz parte da arquitetura de segurança

A confidencialidade de um arquivo criptografado só tem valor enquanto os sistemas autorizados mantêm a capacidade de recuperar seu conteúdo.

O CANIS mantém seus pares de chaves registrados em um banco de dados criptografado. Uma chave mestra AES separada protege o material criptográfico armazenado, e o serviço valida a configuração dessa chave mestra antes de aceitar conexões.

A [documentação da chave mestra](https://github.com/metiago/canis/blob/master/docs/master-key.md) do projeto descreve mecanismos de proteção destinados a evitar a exposição acidental e configurações inseguras, incluindo verificações da propriedade dos arquivos, das permissões e do formato da chave.

Esses mecanismos reduzem determinados riscos de implantação, mas não conseguem proteger o material criptográfico contra todas as ameaças. Um sistema operacional comprometido ou um administrador com acesso privilegiado permanece fora dos limites de proteção previstos.

Há também uma consequência para a disponibilidade. Se o banco de dados criptografado de chaves ou sua chave mestra correspondente se tornar irrecuperável, as aplicações poderão perder permanentemente o acesso aos arquivos criptografados anteriormente.

O [manual de procedimentos de recuperação operacional](https://github.com/metiago/canis/blob/master/docs/operational-recovery.md) do projeto aborda esse problema ao exigir backups verificados de ambos os componentes e recomendar que a recuperação seja testada utilizando um arquivo criptografado existente.

Um serviço que inicia com sucesso após uma restauração demonstrou apenas que é capaz de inicializar. Recuperar um arquivo criptografado antes do incidente oferece evidências mais sólidas de que o material criptográfico restaurado permanece utilizável.

A documentação também reconhece limitações na durabilidade dos dados do sistema de arquivos em caso de falhas. A substituição do banco de dados envolve operações distintas no sistema de arquivos, e testes bem-sucedidos de falhas de processo não comprovam a durabilidade dos dados em todos os cenários de interrupção de energia ou falha de armazenamento.

Essas são propriedades operacionais que precisam ser validadas no ambiente real de implantação.

Para uma organização que lida com registros financeiros ou outras informações sensíveis de longa duração, a retenção de chaves, a proteção dos backups, os procedimentos de recuperação e a rotação de chaves devem fazer parte do projeto arquitetural, em vez de serem adiados até que ocorra um incidente operacional.

## Avalie a arquitetura de acordo com a carga de trabalho e o modelo de ameaças

O CANIS ocupa um espaço arquitetural específico: a troca de arquivos criptografados entre aplicações distribuídas que operam em um ambiente gerenciado pela própria organização.

Sua abordagem é particularmente relevante quando os serviços trocam arquivos sensíveis de forma assíncrona, quando o conteúdo em texto claro deve permanecer fora do armazenamento compartilhado e quando a distribuição de chaves privadas assimétricas entre aplicações aumentaria a complexidade operacional.

Uma avaliação adequada não se limita a verificar se o software consegue criptografar e descriptografar um arquivo com sucesso.

As equipes de engenharia também devem analisar a latência na recuperação de chaves sob demandas simultâneas, o comportamento das aplicações durante interrupções do serviço, a expiração de certificados, os limites de autorização, a rotação de chaves, a restauração do banco de dados e a compatibilidade entre versões do cliente e do servidor implantadas de forma independente.

Quando são necessários um isolamento mais rigoroso, proteção de chaves baseada em hardware, políticas de acesso aplicadas de forma independente ou garantias de disponibilidade gerenciada, outras arquiteturas de gerenciamento de chaves podem ser mais adequadas.

A documentação disponível do projeto não apresenta benchmarks comparativos de desempenho nem garantias de segurança verificadas de forma independente. Essas propriedades exigiriam testes e avaliações com base em requisitos organizacionais explícitos.

Para Tiago Souza, a decisão de disponibilizar o CANIS como código aberto também representou uma oportunidade de compartilhar o conhecimento acumulado por meio de pesquisas independentes e da experiência profissional. O código-fonte oferece aos desenvolvedores uma implementação concreta por meio da qual é possível examinar a relação entre criptografia, protocolos de comunicação e arquitetura de software distribuído.

À medida que a computação em nuvem, a inteligência artificial e as integrações entre plataformas ampliam o número de sistemas que lidam com informações sensíveis, essa relação se torna cada vez mais importante.

O CANIS ilustra por que a troca segura de arquivos não pode ser reduzida à escolha de um algoritmo de criptografia. As operações criptográficas devem existir dentro de uma arquitetura que defina como as aplicações se comunicam, onde a confiança é estabelecida, como as chaves são protegidas e o que acontece quando a infraestrutura falha.

A criptografia protege a informação. O gerenciamento de chaves determina se essa proteção permanece utilizável, recuperável e adequada aos sistemas que dela dependem.

## Referências

1. Tiago Souza, [CANIS — Serviço de gerenciamento de chaves de código aberto](https://github.com/metiago/canis), GitHub.
2. CANIS, [Referência do protocolo CANISP/1](https://github.com/metiago/canis/blob/master/docs/canisp-protocol.md).
3. CANIS, [Modelo de ameaças](https://github.com/metiago/canis/blob/master/docs/threat-model.md).
4. CANIS, [Pacote do cliente Java](https://github.com/metiago/canis/blob/master/docs/client-package.md).
5. CANIS, [Chave mestra do banco de dados](https://github.com/metiago/canis/blob/master/docs/master-key.md).
6. CANIS, [Manual de procedimentos de recuperação operacional](https://github.com/metiago/canis/blob/master/docs/operational-recovery.md).
7. CANIS, [Versionamento e lançamentos](https://github.com/metiago/canis/blob/master/docs/versioning.md).
