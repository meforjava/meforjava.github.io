---
title: "Como a computação em nuvem transformou a infraestrutura global de TI, 2006–2019"
date: "2022-05-26"
excerpt: "A computação em nuvem mudou mais do que o local dos servidores. Entre 2006 e 2019, a capacidade programável, os serviços gerenciados e os data centers regionais alteraram a forma de construir software e a distribuição dos riscos operacionais."
category: "cloud-computing"
author: "Tech Chain Editorial"
draft: false
---

Em fevereiro de 2017, um comando de manutenção retirou capacidade excessiva de subsistemas do Amazon S3 no norte da Virgínia. O [relato da AWS sobre a interrupção](https://aws.amazon.com/message/41926/) descreve efeitos em EC2, EBS e Lambda: serviços diferentes dependiam do mesmo armazenamento regional. Até a ferramenta usada para atualizar o painel de saúde da AWS dependia do S3. O episódio revelou um lado menos visível da nuvem: obter infraestrutura por uma API não significa que seus componentes tenham domínios de falha independentes.

Entre 2006 e 2019, a nuvem mudou o trabalho de engenharia ao tornar capacidade, bancos de dados, execução de código e localização geográfica acessíveis por software. As equipes ganharam opções para lançar e ampliar serviços sem comprar servidores antes. Também passaram a decidir quais responsabilidades delegar ao provedor e quais dependências compartilhadas aceitar.

## De servidores adquiridos a capacidade solicitada

O [lançamento do S3 em março de 2006](https://aws.amazon.com/about-aws/whats-new/2006/03/13/announcing-amazon-s3---simple-storage-service/) ofereceu armazenamento de objetos por uma interface web. A [versão beta do EC2, apresentada em agosto](https://aws.amazon.com/about-aws/whats-new/2006/08/24/announcing-amazon-elastic-compute-cloud-amazon-ec2---beta/), expôs máquinas virtuais configuráveis por outra interface. Hospedagem remota e virtualização já existiam. A novidade prática da combinação era solicitar e liberar recursos por software e pagar pelo consumo, sem esperar um ciclo de aquisição e instalação.

Isso permitia criar um ambiente de teste para um projeto e removê-lo depois, ou acrescentar máquinas quando a demanda crescesse. Não garantia economia. Uma instância podia continuar cobrando enquanto fazia pouco trabalho; uma aplicação incapaz de distribuir carga não aproveitaria máquinas extras. S3 também não era um sistema de arquivos local, e EC2 não entregava sozinho uma plataforma pronta para a aplicação.

A [definição de computação em nuvem do NIST, de 2011](https://csrc.nist.gov/pubs/sp/800/145/final), ajuda a nomear o que mudou: autosserviço sob demanda, acesso pela rede, recursos compartilhados, elasticidade e serviço medido. O NIST também distinguiu infraestrutura, plataforma e software como serviço. Uma máquina hospedada podia ser útil sem oferecer todo esse modelo de controle.

## A camada gerenciada muda o trabalho, não elimina decisões

A [prévia do Google App Engine em 2008](https://googleblog.blogspot.com/2008/04/developers-start-your-engines.html) mostrou outro ponto de entrada: entregar uma aplicação compatível com a plataforma, em vez de começar pela configuração de uma máquina virtual. O provedor assumia mais operação; a equipe aceitava as interfaces, runtimes e limites da plataforma.

Em 2009, a AWS [apresentou o RDS](https://aws.amazon.com/about-aws/whats-new/2009/10/27/introducing-amazon-relational-database-service/) com MySQL e automação de tarefas como backups e atualizações do software de banco de dados. Isso retirava trabalho rotineiro da equipe, mas não definia esquema, retenção, capacidade nem plano de recuperação. “Gerenciado” descrevia uma divisão de tarefas, não uma garantia de que o desenho dos dados deixaria de importar.

A [disponibilidade geral do Windows Azure e SQL Azure em 2010](https://blogs.microsoft.com/blog/2010/02/01/windows-azure-general-availability/) ampliou as opções de plataforma. Já não se tratava somente de escolher onde alugar um servidor. Uma equipe podia preservar controle sobre o sistema operacional ou aceitar mais restrições para administrar menos componentes. A escolha dependia da parte da pilha que ela precisava modificar e da operação que conseguia sustentar.

A localização tornou essa decisão concreta. A AWS [abriu uma região em São Paulo em 2011](https://aws.amazon.com/about-aws/whats-new/2011/12/14/announcing-the-south-america-sao-paulo-region/). Hospedar processamento e dados mais perto de usuários brasileiros podia reduzir distância de rede e ajudar a atender requisitos de localização, desde que a aplicação realmente usasse a região e entendesse o tráfego que cruzava seus limites. “Global” continuava dependente de instalações e redes físicas em lugares específicos.

## A infraestrutura ficou mais programável

O [Kubernetes, lançado como código aberto em 2014](https://cloud.google.com/blog/products/gcp/from-open-source-to-sustainable-success-the-kubernetes-graduation-story), permitiu declarar um estado desejado para aplicações em containers e reconciliá-lo com um cluster. Podia rodar fora da nuvem pública, embora provedores depois passassem a oferecer clusters gerenciados. Empacotar a aplicação em containers melhorava uma parte da portabilidade; bancos gerenciados, redes e identidade específicos de um provedor continuavam impondo limites.

No mesmo ano, a AWS [apresentou o Lambda](https://aws.amazon.com/about-aws/whats-new/2014/11/13/introducing-aws-lambda/) para executar código em resposta a eventos, com cobrança por requisições e duração. Uma tarefa intermitente deixava de exigir uma instância ociosa dedicada ao handler. Em troca, a equipe precisava aceitar o modelo de eventos, permissões, runtime e falhas do serviço.

Não houve uma sequência obrigatória de máquinas virtuais para containers e depois funções. Sistemas podiam combinar os três modelos. Em cada passo, o engenheiro trocava parte da administração direta por um contrato mais específico com a plataforma.

## A adoção e o risco não foram uniformes

A disponibilidade mundial de serviços não significou migração universal das empresas para infraestrutura pública. O [Eurostat informou](https://ec.europa.eu/eurostat/documents/2995521/9447642/9-13122018-BP-EN.pdf/731844ac-86ad-4095-b188-e03f9f713235?t=1544686413000) que 26% das empresas da União Europeia com pelo menos dez funcionários compravam serviços de nuvem em 2018, ante 19% em 2014. Entre as compradoras, 69% usavam e-mail, 68% armazenamento de arquivos e 23% capacidade de processamento para executar o próprio software. Esses números descrevem aquela população, não o mundo. Também mostram que usar software hospedado não é o mesmo que migrar a infraestrutura de uma aplicação.

Houve uma consequência física. A [Agência Internacional de Energia avaliou em 2019](https://www.iea.org/commentaries/data-centres-and-energy-from-global-headlines-to-local-headaches) que hardware mais eficiente e a consolidação de instalações ajudaram a limitar o crescimento da eletricidade consumida por data centers apesar do aumento de demanda digital. É uma observação agregada; não demonstra que mover uma carga específica reduza emissões. A fonte de energia e a localização ainda importam.

O incidente de 2017 lembra que a abstração de serviços também concentra dependências. Escolher produtos com nomes diferentes não garante independência se compartilham região, armazenamento ou plano de controle. O [NIST já apontava desafios de segurança, privacidade e portabilidade](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-146.pdf): o provedor pode operar a instalação, enquanto o cliente continua responsável por acesso aos dados, configuração, cópias e testes de recuperação.

Entre 2006 e 2019, a pergunta deixou de ser apenas quantos servidores comprar. Passou a incluir quais capacidades solicitar, em que região, sob quais contratos e com quais caminhos de recuperação. A nuvem tornou a infraestrutura mais acessível e programável. Sua utilidade depende de conhecer os sistemas físicos e operacionais que sustentam essas APIs.

*Declaração editorial: o OpenAI Codex auxiliou na pesquisa de fontes, na análise e na redação.*
