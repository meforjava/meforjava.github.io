---
title: "SQLite em produção: quando um banco em um único nó supera uma estrutura distribuída"
date: "2026-12-03"
abstract: "Para cargas cujos dados e gravações cabem em uma máquina, transações locais evitam uma dependência de rede. As evidências decisivas são a disputa por gravações, o tempo de recuperação e o custo de perder um nó."
excerpt: "SQLite pode ser uma boa escolha para produção quando as gravações são breves, os dados são locais e os objetivos de recuperação permitem um único nó ativo. Sua simplicidade deixa de compensar quando a contenção ou os requisitos de disponibilidade exigem outra topologia."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

Réplicas de banco de dados, failover e encaminhamento de conexões resolvem problemas reais, mas cada recurso acrescenta trabalho à operação de um serviço cujos dados e volume de gravações talvez caibam em uma só máquina. Os nós extras podem ser justificados por uma exigência de recuperação. Não tornam automaticamente o serviço mais rápido ou fácil de operar. Para uma pequena carga transacional, a pergunta mais importante é se a aplicação realmente precisa de uma fronteira de rede entre seu código e seus dados.

Essa é a razão para considerar SQLite em produção. O SQLite roda dentro do processo da aplicação e guarda o banco em um arquivo local. Pode retirar do caminho de cada consulta um servidor de banco de dados, um pool de conexões remotas e uma requisição de rede. Mas o ganho depende de condições: o arquivo tem um escritor por vez, a máquina define um limite de disponibilidade e alguém ainda precisa criar e restaurar backups. **Uma implantação de SQLite em um único nó funciona melhor quando a carga pode manter seu estado mutável local e a organização consegue cumprir suas promessas de recuperação sem réplicas ativas.** Quando uma dessas condições deixa de valer, um banco em rede ou distribuído pode justificar seus mecanismos adicionais.

## Primeiro, defina a alternativa com precisão

“Banco de dados distribuído” pode significar um nó primário com réplicas de leitura, um par com failover, um cluster particionado ou um sistema que aceita gravações em várias regiões. Esses designs resolvem problemas diferentes. Um único servidor PostgreSQL é um banco cliente/servidor acessado pela rede, mas não uma implantação distribuída. Um primário com réplicas pode melhorar a recuperação e atender algumas leituras em outros nós; não aumenta necessariamente a capacidade de gravação porque o primário talvez continue responsável por todas elas. Um sistema particionado ou com vários escritores pode distribuir as gravações, mas o posicionamento das partições e as operações entre elas passam a fazer parte do design da aplicação.

Essa distinção evita uma comparação injusta. A maior vantagem do SQLite não é que um arquivo de banco seja intrinsecamente melhor do que um servidor. É que **quando código e dados já pertencem à mesma máquina**, incorporar o mecanismo elimina um salto de rede e um serviço de banco operado separadamente. O próprio [guia de usos adequados do SQLite][1] recomenda um mecanismo cliente/servidor quando muitos computadores precisam acessar diretamente o mesmo banco, mas permite expressamente que um servidor de aplicação e seu banco fiquem juntos mesmo quando usuários acessam o servidor pela rede. A topologia do *acesso ao banco*, não a existência de tráfego web, é o limite relevante.

Para um serviço em uma única região, com atualizações modestas, isso pode simplificar desempenho e correção. Uma transação que altera várias tabelas relacionadas permanece em um banco local. A aplicação não precisa tratar cada comando SQL como uma chamada remota que pode atingir o timeout enquanto o resultado no servidor fica incerto. Isso não torna atômica a operação de negócio ao redor: enviar um e-mail ou cobrar um cartão ainda atravessa outra fronteira. Significa, porém, que o estado relacional local pode ser alterado e confirmado sem coordenação com outra máquina.

## O bloqueio de gravação é a verdadeira questão de capacidade

O modo de log antecipado de gravações do SQLite, ou WAL, permite que leitores continuem enquanto um escritor acrescenta mudanças. Os leitores enxergam um snapshot estável, e checkpoints posteriores transferem páginas confirmadas ao arquivo principal do banco. A [documentação do WAL][2] é igualmente clara sobre o limite: um arquivo de banco ainda tem apenas um escritor por vez. Acrescentar mais threads à aplicação não o transforma em um banco com vários escritores.

A importância desse limite depende menos do tráfego HTTP total do que do tempo durante o qual as gravações mantêm o banco ocupado. Um serviço que faz principalmente leituras e confirma atualizações curtas pode deixar o bloqueio de gravação livre boa parte do tempo. Uma transação que espera uma API externa, percorre uma tabela grande antes de atualizá-la ou executa um job longo em lote pode fazer gravações não relacionadas esperarem. Um busy timeout configurado permite que uma conexão aguarde a liberação do bloqueio; não cria mais capacidade de gravação. O SQLite documenta o comportamento `SQLITE_BUSY` [durante transações][3] e o [busy timeout][4].

O teste de produção, portanto, é concreto. Meça a taxa de chegada das gravações, a duração das transações, o tempo de espera pelo escritor, os erros `SQLITE_BUSY` e a latência nos percentis mais altos durante picos. Teste com os mesmos índices, configurações de durabilidade, armazenamento e comportamento das conexões esperados no serviço. Mantenha chamadas de rede fora das transações de escrita e divida atualizações grandes quando as regras de negócio permitirem. Se, após essas mudanças, a espera pelo bloqueio se tornar parte importante do prazo de resposta, o design de um único escritor está se tornando uma restrição arquitetural. Um benchmark de comandos `SELECT` isolados não revelaria isso.

O WAL acrescenta outro sinal operacional. Um leitor que permanece ativo por muito tempo pode impedir a conclusão de um checkpoint, deixando o arquivo WAL crescer e tornando as leituras mais lentas. O SQLite chama isso de [inanição do checkpoint][2]. Acompanhe o tamanho do WAL e o avanço dos checkpoints e investigue transações que mantêm snapshots abertos. É um modo de falha administrável, mas mostra que “incorporado” não significa “sem manutenção”.

## Durabilidade local não é disponibilidade da máquina

O SQLite pode oferecer transações locais duráveis, mas a garantia depende da configuração e do sistema de armazenamento. No modo WAL, `synchronous=FULL` sincroniza o log a cada confirmação; com `synchronous=NORMAL`, uma transação confirmada pode ser revertida após uma queda do sistema operacional ou falta de energia, embora o banco permaneça consistente. A [documentação da configuração synchronous][4] explicita a diferença. A escolha deve seguir a perda que o serviço tolera, não uma recomendação genérica de vazão.

Nenhuma configuração mantém disponível uma máquina que falhou. Se a máquina ou seu disco desaparecer, o serviço só volta quando outra estiver preparada e os dados atualizados estiverem disponíveis nela. Uma implantação com SQLite precisa de objetivos explícitos de ponto de recuperação (quantos dados confirmados podem ser perdidos) e tempo de recuperação (por quanto tempo o serviço pode ficar indisponível). Um backup ocasional pode bastar para um catálogo que pode ser reconstruído; não substitui bem uma redundância ativa quando cada pedido recém-confirmado precisa sobreviver à perda da máquina. O julgamento depende do registro de negócio, não da correção do SQLite como mecanismo de banco de dados.

Backups exigem engenharia, não o hábito de copiar arquivos. No modo WAL, o log faz parte do estado persistente do banco; copiar apenas o arquivo principal enquanto há gravações pode deixar de fora dados confirmados. O SQLite oferece uma [API de backup online][5] e `VACUUM INTO` para criar uma cópia consistente de um banco ativo. Um plano de recuperação útil transfere as cópias para fora da máquina, verifica se podem ser abertas e ensaia a restauração em uma infraestrutura substituta. A idade do backup e a duração da restauração são as evidências para os objetivos de recuperação; um job de backup bem-sucedido, sozinho, não basta.

Réplicas podem mudar essa conta, mas trazem suas próprias escolhas. A [documentação de alta disponibilidade do PostgreSQL][6] explica que a replicação assíncrona pode perder transações confirmadas recentemente durante um failover, enquanto a síncrona espera uma confirmação remota e pode aumentar a latência da confirmação. A comparação não é entre “simples, mas inseguro” e “complexo, mas seguro”. É entre garantias declaradas de falha e latência, cada uma apoiada por um procedimento de recuperação testado. A replicação também exige decidir como promover uma réplica e para onde os clientes se conectarão após o failover.

## Execução local pode coexistir com durabilidade distribuída

Os Durable Objects da Cloudflare com SQLite oferecem um contraponto útil à ideia de que escolher SQLite determina um serviço de uma única máquina. A Cloudflare descreve [um objeto endereçável por nome lógico][7], com processamento e armazenamento no mesmo lugar. As requisições de determinado objeto convergem para ele, permitindo que suas operações locais com SQLite evitem uma chamada separada ao banco de dados. A plataforma pode crescer criando muitos objetos para unidades independentes de estado, em vez de transformar cada objeto em um banco com vários escritores.

Isso, porém, **não** demonstra que um arquivo SQLite isolado ofereça disponibilidade global. O [relato de engenharia da Cloudflare][8] descreve um relay de armazenamento separado que encaminha mudanças confirmadas às máquinas seguidoras e preserva lotes de alterações e snapshots. O modelo de execução local reduz a coordenação no caminho das consultas; a infraestrutura distribuída da Cloudflare oferece recuperação e durabilidade além daquela máquina. Seu design lembra que “SQLite em produção” e “nenhum sistema distribuído em lugar algum” são afirmações diferentes. Também mostra o limite da divisão em objetos: se muitas requisições precisam atualizar o mesmo objeto lógico, ele continua sendo um ponto de concentração de carga.

## Escolha a menor topologia que cumpre a promessa diante de falhas

Os melhores candidatos a um único banco SQLite são serviços em que a aplicação pode ficar vinculada a uma máquina com armazenamento local persistente, as gravações são breves e pouco frequentes o suficiente para esperar em fila e uma interrupção durante a substituição da máquina é aceitável conforme um plano de recuperação medido. Ferramentas internas, serviços com fluxos limitados e processamento local de dados podem se encaixar, mas a categoria do produto não é prova. O que importa é o padrão real de gravações e o valor dos dados criados desde a última cópia recuperável.

Um banco acessado pela rede justifica seu custo quando vários servidores de aplicação precisam de acesso direto ao mesmo conjunto de dados mutáveis. A replicação ativa justifica o seu quando o serviço precisa continuar após a falha de uma máquina com pouca interrupção; particionamento ou outra arquitetura de gravação pode ser necessária quando a contenção medida não pode ser removida dentro do orçamento de latência da aplicação. Colocar um único arquivo SQLite em modo WAL em um sistema de arquivos de rede não fornece essas propriedades: o [SQLite afirma que o WAL exige processos na mesma máquina][2], e seu guia de uso alerta para riscos mais gerais de bloqueio em sistemas de arquivos de rede [aqui][1]. Se várias instâncias da aplicação precisam de um banco mutável, um endpoint cliente/servidor ou uma divisão deliberada do estado lhes dá um modelo de responsabilidade mais claro.

Antes de selecionar qualquer design, compare a mesma carga de trabalho e os mesmos objetivos diante de falhas. Registre as taxas normais e de pico de leitura e gravação, a espera por bloqueios e a latência das consultas, o crescimento do banco, a idade dos backups, o tempo de restauração e a consequência da perda de uma máquina. Para a alternativa replicada, inclua latência de rede, atraso das réplicas, comportamento de failover e o trabalho necessário da equipe para mantê-la saudável. Nenhum número publicado de vazão do SQLite resolve essa comparação para as transações e o hardware de outra aplicação.

A justificativa para SQLite é mais forte quando a localidade é uma característica da carga de trabalho. Um único nó ativo pode então oferecer transações locais rápidas com uma pequena superfície operacional. Um serviço que exige uma segunda cópia ativa ou mais escritores simultâneos precisa de uma arquitetura capaz de oferecê-los, junto com a coordenação que isso implica. A decisão de engenharia é saber qual promessa o serviço realmente faz antes de pagar pelo sistema que a cumpre ou abrir mão dele.

## Referências

1. [SQLite, “Usos adequados para SQLite”][1].
2. [SQLite, “Log antecipado de gravações”][2].
3. [SQLite, “Transações”][3].
4. [SQLite, “Comandos pragma suportados pelo SQLite”][4].
5. [SQLite, “API de backup do SQLite”][5].
6. [PostgreSQL Global Development Group, “Alta disponibilidade, balanceamento de carga e replicação”, documentação do PostgreSQL 19][6].
7. [Cloudflare, “O que são Durable Objects?”][7], atualizado em 21 de novembro de 2026.
8. [Cloudflare, “Armazenamento SQLite sem latência em cada Durable Object”][8], setembro de 2024.

[1]: https://www.sqlite.org/whentouse.html
[2]: https://www.sqlite.org/wal.html
[3]: https://www.sqlite.org/lang_transaction.html
[4]: https://www.sqlite.org/pragma.html
[5]: https://www.sqlite.org/backup.html
[6]: https://www.postgresql.org/docs/19/high-availability.html
[7]: https://developers.cloudflare.com/durable-objects/concepts/what-are-durable-objects/
[8]: https://blog.cloudflare.com/sqlite-in-durable-objects/
