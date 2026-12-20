---
title: "SQLite em produção: quando um banco em um único nó supera uma estrutura distribuída"
date: "2026-12-03"
abstract: "Para cargas cujos dados e gravações cabem em uma máquina, transações locais evitam uma dependência de rede. As evidências decisivas são a disputa por gravações, o tempo de recuperação e o custo de perder um nó."
excerpt: "SQLite pode ser uma boa escolha para produção quando as gravações são breves, os dados são locais e os objetivos de recuperação permitem um único nó ativo. Sua simplicidade deixa de compensar quando a contenção ou os requisitos de disponibilidade exigem outra topologia."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

Um serviço pequeno pode usar réplicas, failover e um servidor de banco remoto para resolver problemas que ainda não tem. Essas peças são valiosas quando a disponibilidade ou a distribuição da carga as exige. Também acrescentam rede, coordenação e trabalho operacional. Se código e dados podem permanecer na mesma máquina, SQLite merece uma comparação séria.

SQLite executa dentro do processo e guarda o banco em arquivo local. Retira uma chamada de rede do caminho das consultas, mas deixa três perguntas: as gravações cabem na fila de **um escritor por vez**? Quanto tempo o serviço pode ficar indisponível se a máquina falhar? Que dados confirmados podem ser perdidos na recuperação?

## Compare topologias, não rótulos

“Banco distribuído” pode significar um primário com réplicas, um par com failover, partições ou múltiplos escritores. Um PostgreSQL em um só servidor é cliente/servidor, mas não necessariamente distribuído. Réplicas de leitura podem ajudar na recuperação e em certas consultas; não ampliam automaticamente a capacidade de gravação do primário. Partições podem distribuir escritores, ao custo de colocar posicionamento e operações entre partições no design da aplicação.

O [guia de usos adequados do SQLite](https://www.sqlite.org/whentouse.html) distingue usuários que acessam um servidor de aplicação pela rede de máquinas que precisam acessar diretamente o mesmo arquivo de banco. No primeiro caso, aplicação e dados ainda podem ficar juntos. É essa topologia que evita o salto até um servidor SQL, sem tornar atômicos efeitos externos como envio de e-mail ou cobrança de cartão.

## O teste decisivo é a espera para gravar

No modo [WAL do SQLite](https://www.sqlite.org/wal.html), leitores podem avançar enquanto um escritor acrescenta mudanças, vendo snapshots estáveis. Checkpoints levam páginas confirmadas ao arquivo principal. O limite permanece: há apenas um escritor por vez para aquele arquivo. Mais threads na aplicação não criam escritores simultâneos.

Uma carga de muitas leituras e transações de escrita curtas pode funcionar bem. Já uma transação que espera uma API externa ou executa um lote longo segura o caminho das gravações seguintes. O [comportamento de transações](https://www.sqlite.org/lang_transaction.html) pode produzir `SQLITE_BUSY`; configurar [busy timeout](https://www.sqlite.org/pragma.html) faz uma conexão esperar, mas não aumenta a capacidade de escrita.

Meça taxa de chegada, duração das transações, espera pelo escritor, ocorrência de `SQLITE_BUSY` e latência nos percentis altos durante picos. Use os índices, configurações de durabilidade e armazenamento previstos para produção. Tire chamadas de rede de dentro de transações de escrita quando possível. Um benchmark de `SELECT` isolados não revela disputa entre escritores.

WAL exige atenção adicional. Um leitor que mantém seu snapshot por muito tempo pode impedir o avanço completo do checkpoint, fazendo o arquivo WAL crescer. Acompanhe seu tamanho e o progresso dos checkpoints. “Incorporado” não significa sem manutenção.

## Durabilidade de arquivo não resolve a falha da máquina

A configuração também define o que uma confirmação significa diante de uma queda. Em WAL, `synchronous=FULL` sincroniza o log a cada commit; com `NORMAL`, uma transação confirmada pode ser revertida após falha do sistema ou energia, embora o banco permaneça consistente. A [documentação de pragmas](https://www.sqlite.org/pragma.html) descreve a diferença. Escolha conforme a perda de dados tolerável, não apenas pela vazão medida em condições normais.

Nenhuma dessas opções mantém disponível uma máquina que desapareceu. Defina ponto de recuperação — quantos dados recentes podem ser perdidos — e tempo de recuperação — quanto tempo o serviço pode parar. Um catálogo reconstruível pode tolerar cópias espaçadas; registros de pedidos confirmados talvez não. O critério pertence ao negócio e ao procedimento de restauração.

Em WAL, copiar apenas o arquivo principal durante gravações pode omitir transações confirmadas. A [API de backup online](https://www.sqlite.org/backup.html) ou `VACUUM INTO` permite produzir cópias consistentes de um banco ativo. Mova as cópias para fora da máquina, abra-as em ambiente isolado e meça quanto dura restaurar o serviço. Um job de backup concluído não comprova que há recuperação.

Replicação altera a troca, sem torná-la gratuita. A [documentação de alta disponibilidade do PostgreSQL 19](https://www.postgresql.org/docs/19/high-availability.html) explica que uma réplica assíncrona pode perder transações recentes no failover; confirmação síncrona pode aumentar a latência. Também será necessário promover a réplica e redirecionar clientes. Compare garantias e procedimentos de falha testados, não a presença de uma segunda máquina no diagrama.

## Execução local pode ter proteção distribuída ao redor

Os [Durable Objects da Cloudflare](https://developers.cloudflare.com/durable-objects/concepts/what-are-durable-objects/) usam SQLite com processamento e armazenamento próximos para cada objeto lógico. A plataforma pode crescer distribuindo muitos objetos independentes, sem transformar um objeto em banco de múltiplos escritores. Essa é uma forma distinta de usar localidade.

O [relato de engenharia da Cloudflare](https://blog.cloudflare.com/sqlite-in-durable-objects/) descreve também armazenamento remoto e máquinas seguidoras para proteger alterações e snapshots. A execução SQL local não significa que a infraestrutura de durabilidade seja de um único nó. Se muitos usuários disputam o mesmo objeto lógico, porém, ele permanece um ponto de concentração.

Um arquivo SQLite em sistema de arquivos de rede não reproduz essas propriedades. O [WAL exige processos na mesma máquina](https://www.sqlite.org/wal.html), e o guia de uso do SQLite alerta para bloqueios em sistemas de arquivos de rede. Se várias instâncias precisam modificar diretamente o mesmo estado, um endpoint cliente/servidor ou uma divisão deliberada dos dados oferece um contrato mais claro.

SQLite é forte quando localidade é característica da carga, escritores são breves e a recuperação medida atende às promessas do serviço. Um banco em rede, réplica ativa ou partição passa a valer o custo quando vários nós precisam do mesmo estado mutável, a espera por gravação rompe o prazo ou a perda de uma máquina excede o objetivo de recuperação. A escolha começa pelas medições de contenção e falha, não por um número universal de requisições por segundo.
