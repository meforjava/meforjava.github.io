---
title: "PostgreSQL para filas e busca vetorial: onde a consolidação deixa de funcionar"
date: "2026-12-10"
abstract: "Manter jobs, embeddings e registros da aplicação em um único banco pode tornar atômicas as mudanças de estado e simplificar junções em buscas. A pergunta mais difícil é quando as exigências concorrentes dessas tarefas começam a prejudicar a carga principal."
excerpt: "O PostgreSQL pode acomodar filas de jobs e busca vetorial junto aos dados transacionais, mas a rotatividade da fila e o trabalho com índices vetoriais disputam a mesma capacidade. O ponto de separação é a interferência medida, não um limite de escala da moda."
category: "databases"
author: "Tech Chain Editorial"
draft: false
---

Considere um serviço **hipotético** de documentos. Quando um usuário envia um arquivo, ele registra o documento e agenda a extração do texto. Depois da extração, armazena um embedding para busca semântica. Colocar a linha do documento, a linha do job e o vetor resultante no PostgreSQL parece econômico: um banco para fazer backup, um modelo de controle de acesso para relacionar aos dados e nenhum broker ou cluster de busca separado para conciliar. A mesma escolha também exige que um banco transacional absorva workers que consultam repetidamente a fila, mudanças frequentes no estado dos jobs e consultas por similaridade cujo desempenho depende de índices grandes.

**Por quanto tempo a consolidação continua sendo uma vantagem?** A resposta não é uma contagem de linhas nem um limite universal de requisições por segundo. O PostgreSQL funciona bem como base comum enquanto jobs e busca permanecerem subordinados aos requisitos de transação e latência da aplicação. O design começa a falhar quando a movimentação da fila e o trabalho com índices vetoriais consomem CPU, memória, I/O, capacidade do log antecipado de gravações ou janelas de manutenção necessárias às transações comuns. Separar essas cargas pode trazer isolamento, mas também elimina o limite de transação simples que tornava a consolidação atraente.

## O limite da transação é um benefício real

A linha do documento e um pedido para processá-lo podem ser inseridos em uma única transação PostgreSQL. Ou ambos ficam visíveis ou nenhum deles fica. A [documentação de transações do PostgreSQL][1] descreve essa garantia atômica. Com uma fila externa, um processo pode confirmar o documento e falhar antes de publicar uma mensagem, ou publicar a mensagem e falhar antes de confirmar o documento. Uma transactional outbox pode fechar essa lacuna, mas ainda exige um relay e entrega segura diante de duplicatas. Uma tabela de jobs evita essa passagem enquanto o estado autoritativo do worker puder ficar no mesmo banco.

A busca tem uma vantagem relacionada. Se embeddings e metadados dos documentos estão no PostgreSQL, uma consulta por similaridade pode relacionar candidatos ao tenant, ao estado de publicação ou às tabelas atuais de controle de acesso em um único comando. A aplicação não precisa conciliar uma cópia de busca atualizada de modo assíncrono antes de impor essas regras. Isso é especialmente útil quando os critérios de elegibilidade mudam mais frequentemente que os embeddings. Não torna intrinsecamente correta a classificação de similaridade do modelo; torna as condições relacionais parte da consulta que devolve os resultados.

Esses benefícios dizem respeito à **consistência do estado da aplicação**. São diferentes de desempenho. Um banco compartilhado remove caminhos de entrega e sincronização entre sistemas, mas coloca todas as cargas no mesmo domínio de recursos e falhas. Tabelas ou esquemas separados não criam orçamentos separados de CPU, memória, disco, WAL ou autovacuum.

## Uma tabela de jobs só vira fila após definir a semântica das falhas

O `FOR UPDATE SKIP LOCKED` do PostgreSQL permite que workers reivindiquem linhas diferentes sem esperar pelo bloqueio de linha de outro worker. O [manual do PostgreSQL][2] identifica explicitamente tabelas semelhantes a filas como uso adequado, mas alerta que ignorar linhas bloqueadas produz uma visão inconsistente. Portanto, uma consulta de reivindicação pode priorizar jobs, mas não garantir execução estrita na ordem de chegada diante de reivindicações e novas tentativas simultâneas.

A implementação precisa decidir o que significa reivindicar um job. Manter uma transação e o bloqueio de linha durante uma tarefa de rede lenta ocupa uma conexão do banco e pode deixar uma transação longa aberta. Um design mais prático costuma registrar o responsável ou o prazo de uma concessão em uma transação curta, confirmá-la, realizar a tarefa e então registrar a conclusão. Um worker que cai após reivindicar o job deixa um trabalho que precisa voltar a ser elegível. Um worker que produz um efeito externo e cai antes de marcar o job como concluído pode repetir esse efeito após uma nova tentativa. Repetir concessões expiradas pode oferecer **execução pelo menos uma vez** quando os jobs permanecem registrados de forma durável, mas o efeito colateral precisa de seu próprio contrato de eliminação de duplicatas ou idempotência. `SKIP LOCKED` resolve a disputa pela reivindicação; não faz um e-mail ou pagamento acontecer exatamente uma vez.

`LISTEN` e `NOTIFY` podem acordar workers rapidamente, mas a linha do job deve continuar sendo a fonte autoritativa. O PostgreSQL envia notificações às sessões que [estão ouvindo naquele momento][3]; um worker desconectado não recebe um histórico durável de notificações. Portanto, ao se conectar, um listener pode consultar os jobs pendentes e repetir a consulta periodicamente, usando a notificação como sinal para reduzir a latência. É uma decisão de engenharia inferida da semântica das notificações do PostgreSQL, não a alegação de que as consultas precisam ser constantes ou caras.

## A rotatividade da fila custa mais do que sua contagem de linhas

Uma fila pode conter poucos jobs ativos e ainda produzir muito trabalho no banco. Reivindicar, repetir, concluir e remover jobs atualiza ou exclui linhas continuamente. O armazenamento multiversão do PostgreSQL mantém versões antigas das linhas até que possam ser liberadas; a [limpeza rotineira com vacuum][4] recupera ou reutiliza esse espaço e mantém informações para o planejador. A [otimização heap-only tuple][5] pode evitar parte da atualização dos índices, mas exige que a mudança não altere colunas indexadas e que haja espaço na página para a nova versão da linha. Um índice de fila sobre estado ou horário agendado pode tornar eficientes as consultas de reivindicação, ao mesmo tempo que obriga as transições desses campos a atualizar o índice.

O resultado é uma tensão de design, não um argumento geral contra tabelas de jobs. Crie índices para a consulta real de reivindicação, mantenha limitado o conjunto ativo e escolha deliberadamente a retenção dos jobs concluídos. Depois observe estimativas de linhas mortas, avanço do vacuum, tamanho da tabela e dos índices, geração de WAL e o tempo até a reivindicação do job elegível mais antigo. O PostgreSQL expõe estatísticas de tabelas e WAL para isso [em suas visões de monitoramento][6]. Uma fila que acumula versões mortas mais rápido do que a manutenção consegue removê-las pode prejudicar transações que nunca tocam a tabela de jobs, porque compartilham armazenamento e trabalho em segundo plano.

O limite operacional também importa. Se o banco primário fica indisponível, tanto a transação do cliente quanto o envio de seus jobs param. Um broker separado pode desacoplar os workers das consultas ao banco e oferecer capacidade independente, mas não faz a transação de negócio original dar certo quando o primário está fora. A pergunta útil é se retenção independente, distribuição a vários consumidores, ritmo próprio dos consumidores ou isolamento de falhas são necessários a ponto de justificar uma passagem entre sistemas.

## A busca vetorial muda o perfil do mesmo banco

A [documentação do pgvector][7] parte da busca exata dos vizinhos mais próximos. A busca exata oferece uma base útil de correção: entre as linhas elegíveis para uma consulta, permite estabelecer quais resultados são de fato os mais próximos segundo a medida de distância escolhida. Os índices aproximados HNSW e IVFFlat trocam parte do recall por velocidade. O HNSW geralmente exige mais tempo de construção e memória que o IVFFlat; ajustar o esforço da busca muda o equilíbrio entre latência e recall. São propriedades documentadas dos algoritmos da extensão, não uma promessa de que um índice sempre vencerá nos dados de determinada aplicação.

A filtragem torna a troca menos óbvia. O pgvector aplica um filtro `WHERE` **depois** da varredura de um índice aproximado. Se apenas uma pequena parte dos candidatos pertence ao tenant solicitado ou atende a uma condição de acesso, a busca pode devolver menos resultados elegíveis do que o pedido, mesmo existindo outros. Aumentar o esforço da varredura, usar varreduras iterativas, um índice relacional seletivo, um índice vetorial parcial ou particionamento pode melhorar o resultado; cada escolha muda o trabalho ou a manutenção em outro lugar. O filtro ainda exclui linhas não autorizadas da resposta. A falha é a redução do recall entre linhas *permitidas*, não uma violação automática de permissões. Um teste útil compara resultados aproximados com exatos para tenants e graus de seletividade dos filtros representativos, em vez de informar apenas a latência sem filtros [7].

Atualizações de embeddings e construção de índices também entram no orçamento de capacidade. O pgvector observa que a construção de HNSW acelera quando o grafo cabe na memória de manutenção e alerta para não configurar essa memória tão alta a ponto de esgotar a RAM do servidor [7]. A [documentação de construção simultânea de índices do PostgreSQL][8] afirma que essa opção permite gravações, mas faz mais trabalho total e pode desacelerar outras operações pelo uso adicional de CPU e I/O. Um índice que cabe confortavelmente no lançamento pode se tornar caro de reconstruir depois que o acervo cresce. O custo fica especialmente visível quando busca e uma fila de alta rotatividade compartilham o primário com gravações de pedidos ou contas sensíveis à latência.

## Meça a colisão e então escolha o limite

O teste decisivo executa as cargas **juntas**. Reproduza transações representativas de clientes enquanto os workers reivindicam e concluem jobs, embeddings são inseridos ou atualizados e consultas de similaridade filtradas rodam nos picos esperados. Inclua uma construção de índice ou manutenção e um exercício de recuperação. Registre a latência das transações dos clientes nos percentis mais altos, a idade da fila e a taxa de novas tentativas, a pressão de vacuum e WAL, a latência da busca vetorial e o recall em comparação com resultados exatos. PostgreSQL e pgvector oferecem instrumentação de consultas e armazenamento, incluindo `EXPLAIN (ANALYZE, BUFFERS)` para planos de busca individuais [7]; a aplicação precisa fornecer as medidas de latência percebida pelo usuário e de conclusão dos jobs. Nenhuma fonte aqui fornece um limite seguro universal para essas cargas.

Se o sistema combinado atende às metas de latência, recuperação e qualidade da busca com folga de capacidade, mantê-lo unido tem um benefício defensável. Se a rotatividade da fila pressiona a manutenção e o WAL, uma fila ou broker dedicado pode isolar esse ritmo de mudanças. Se a memória dos índices de embeddings, sua reconstrução ou as varreduras de busca prejudicam a latência transacional, um serviço de busca separado ou outro cluster PostgreSQL pode isolar os recursos. Uma réplica de leitura pode tirar parte do processamento das consultas do primário, mas não elimina o trabalho de gravação e manutenção de índices nele; as respostas também podem ficar atrás das mudanças de elegibilidade atuais. Toda proposta de separação deve nomear o gargalo exato que remove.

A separação traz um novo orçamento de correção. Um broker precisa de passagem confiável a partir da transação de negócio e consumidores seguros diante de duplicatas. Um índice vetorial externo precisa de uma política para atraso na indexação, exclusão e mudanças nos direitos de acesso; talvez seja necessário verificar novamente a autorização na fonte da verdade antes de mostrar um resultado. Esses custos não são motivos para manter toda carga no PostgreSQL indefinidamente. Fazem parte da comparação com a interferência medida no cluster compartilhado.

A consolidação dá certo quando um limite de transação e um sistema operacional simplificam a aplicação mais do que as cargas extras pressionam esse sistema. Falha quando uma fila de mudanças rápidas ou um índice vetorial exigente faz o banco principal descumprir promessas que antes cumpria. O momento de separá-los aparece na idade dos jobs, no recall, na pressão da manutenção e na latência das transações sob carga conjunta. A arquitetura segue essas evidências, não o número de produtos que a equipe gostaria de evitar operar.

## Referências

1. [PostgreSQL Global Development Group, “Transações”, documentação do PostgreSQL 19][1].
2. [PostgreSQL Global Development Group, “SELECT”, documentação do PostgreSQL 19][2].
3. [PostgreSQL Global Development Group, “LISTEN”, documentação do PostgreSQL 19][3].
4. [PostgreSQL Global Development Group, “Vacuum rotineiro”, documentação do PostgreSQL 19][4].
5. [PostgreSQL Global Development Group, “Heap-Only Tuples (HOT)”, documentação do PostgreSQL 19][5].
6. [PostgreSQL Global Development Group, “Sistema de estatísticas acumuladas”, documentação do PostgreSQL 19][6].
7. [Colaboradores do pgvector, README do `pgvector`, versão 0.8.7][7].
8. [PostgreSQL Global Development Group, “CREATE INDEX”, documentação do PostgreSQL 19][8].

[1]: https://www.postgresql.org/docs/19/tutorial-transactions.html
[2]: https://www.postgresql.org/docs/19/sql-select.html
[3]: https://www.postgresql.org/docs/19/sql-listen.html
[4]: https://www.postgresql.org/docs/19/routine-vacuuming.html
[5]: https://www.postgresql.org/docs/19/storage-hot.html
[6]: https://www.postgresql.org/docs/19/monitoring-stats.html
[7]: https://github.com/pgvector/pgvector/blob/v0.8.7/README.md
[8]: https://www.postgresql.org/docs/19/sql-createindex.html
