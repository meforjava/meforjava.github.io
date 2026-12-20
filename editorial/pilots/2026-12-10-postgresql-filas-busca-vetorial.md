---
title: "PostgreSQL para filas e busca vetorial: onde a consolidação deixa de funcionar"
date: "2026-12-10"
abstract: "Manter jobs, embeddings e registros da aplicação em um único banco pode tornar atômicas as mudanças de estado e simplificar junções em buscas. A pergunta mais difícil é quando as exigências concorrentes dessas tarefas começam a prejudicar a carga principal."
excerpt: "O PostgreSQL pode acomodar filas de jobs e busca vetorial junto aos dados transacionais, mas a rotatividade da fila e o trabalho com índices vetoriais disputam a mesma capacidade. O ponto de separação é a interferência medida, não um limite de escala da moda."
category: "databases"
author: "Tech Chain Editorial"
draft: false
---

Um usuário envia um documento. A aplicação precisa guardá-lo, agendar a extração de texto e, depois, criar um embedding para busca semântica. Em um serviço **hipotético** como esse, manter documentos, jobs e vetores no PostgreSQL simplifica duas coisas: registrar documento e job na mesma transação e consultar embeddings junto às regras de acesso atuais. Também concentra no mesmo banco o trabalho dos workers, as atualizações da fila e as consultas vetoriais.

A decisão, portanto, não depende de um número mágico de jobs ou vetores. Depende de uma pergunta mensurável: **essas cargas conseguem coexistir sem prejudicar a latência, a recuperação e a qualidade da busca exigidas pela aplicação?** Antes de separar sistemas, vale entender o benefício que se perderia e o tipo de interferência que se quer remover.

## O que o banco único simplifica

Ao receber o documento, a aplicação pode inserir sua linha e o pedido de processamento na mesma transação. A [garantia de atomicidade das transações do PostgreSQL](https://www.postgresql.org/docs/19/tutorial-transactions.html) faz com que ambos se tornem visíveis ou nenhum deles se torne. Com um broker externo, surge uma passagem entre sistemas: o documento pode ser confirmado sem que a mensagem seja publicada, ou a publicação pode ocorrer antes da confirmação do documento. Uma *transactional outbox* pode fechar essa lacuna, mas acrescenta um relay e exige consumidores preparados para duplicatas.

A busca também se beneficia da proximidade com os dados transacionais. Se documento, embedding e regras de elegibilidade estão no mesmo banco, a consulta pode combinar similaridade, tenant e estado de publicação. Por exemplo, no esquema hipotético abaixo, o filtro faz parte da própria consulta:

```sql
SELECT d.id
FROM documents AS d
JOIN embeddings AS e ON e.document_id = d.id
WHERE d.tenant_id = $1 AND d.published = true
ORDER BY e.embedding <-> $2::vector
LIMIT 10;
```

O exemplo pressupõe que esses predicados representam **todas** as regras de elegibilidade relevantes; se há outras regras de autorização, elas também precisam ser aplicadas. Manter os dados juntos evita conciliar uma cópia de busca assíncrona antes de consultar essas regras. Isso não garante que o modelo de embeddings classifique bem os documentos. A vantagem aqui é poder consultar o estado relacional atual no mesmo comando.

Essa simplicidade tem um preço: tabelas e esquemas separados continuam compartilhando CPU, memória, disco, WAL, autovacuum e a disponibilidade do primário. O benefício de consistência não equivale a isolamento de recursos.

## A fila precisa de um contrato para falhas

Uma tabela de jobs é mais do que uma consulta que encontra linhas pendentes. O PostgreSQL permite usar [`FOR UPDATE SKIP LOCKED` para evitar disputa entre consumidores de uma tabela semelhante a fila](https://www.postgresql.org/docs/19/sql-select.html). Como linhas já bloqueadas são ignoradas, a visão é inconsistente: a técnica ajuda workers a reivindicar jobs diferentes, mas não garante execução estrita em ordem de chegada sob concorrência e tentativas repetidas.

Também é preciso decidir por quanto tempo dura a reivindicação. Se o worker mantém a transação aberta durante uma chamada de rede lenta, ocupa uma conexão e prolonga o bloqueio. Uma alternativa é registrar o worker ou o prazo de uma concessão em uma transação curta, confirmar essa mudança, executar a tarefa e depois registrar a conclusão. Se o worker cair, o job deve voltar a ser elegível quando a concessão expirar.

Há uma segunda falha: o worker pode produzir o efeito externo e cair antes de marcar o job como concluído. Nesse caso, uma nova tentativa pode repetir o efeito. Com jobs duráveis e concessões recuperáveis, o processamento pode seguir uma semântica de **pelo menos uma vez**; e-mail, pagamento ou outra ação externa ainda precisa de idempotência ou deduplicação própria. `SKIP LOCKED` resolve a disputa pela reivindicação, não a execução exatamente uma vez do efeito.

[`LISTEN`/`NOTIFY` avisam sessões que estão ouvindo naquele momento](https://www.postgresql.org/docs/19/sql-listen.html). Um worker desconectado não recebe um histórico durável de avisos. Por isso, a linha do job deve continuar sendo a fonte autoritativa: consultar pendências ao conectar e periodicamente depois é uma forma de recuperar trabalho; a notificação serve para reduzir a espera entre consultas. Essa é uma escolha de projeto derivada da semântica documentada das notificações.

## O custo da fila aparece na rotatividade

Uma fila pequena pode movimentar muitas linhas. Reivindicar, reagendar, concluir e remover jobs produz atualizações e exclusões. No PostgreSQL, versões antigas dessas linhas permanecem até poderem ser removidas; o [vacuum recupera ou reutiliza espaço e atualiza informações usadas pelo planejador](https://www.postgresql.org/docs/19/routine-vacuuming.html). Um índice sobre estado ou horário facilita encontrar o próximo job, mas a alteração desses campos também exige trabalho nos índices.

A otimização [heap-only tuple (HOT)](https://www.postgresql.org/docs/19/storage-hot.html) pode evitar parte desse trabalho quando a atualização não modifica colunas indexadas e há espaço na página. Assim, o desenho do índice e das transições de estado importa tanto quanto o número de jobs pendentes.

O que observar? Estimativas de linhas mortas, avanço do vacuum, tamanho da tabela e dos índices, geração de WAL e idade do job elegível mais antigo. As [visões de monitoramento do PostgreSQL](https://www.postgresql.org/docs/19/monitoring-stats.html) expõem estatísticas de tabelas e WAL; a aplicação precisa medir a idade e a conclusão dos jobs. Se versões mortas e manutenção passam a disputar I/O com transações de clientes, o problema já não está restrito à tabela da fila.

Se o primário ficar indisponível, a transação do cliente e o registro dos jobs param. Um broker dedicado pode dar capacidade e ritmo próprios aos consumidores, mas não faz a transação original funcionar sem o banco. A separação se justifica quando retenção independente, distribuição a vários consumidores ou isolamento de recursos e falhas compensam a nova passagem entre sistemas.

## A busca aproximada acrescenta outra disputa

O [pgvector 0.8.7](https://github.com/pgvector/pgvector/blob/v0.8.7/README.md) permite busca exata e índices aproximados HNSW e IVFFlat. A busca exata é uma referência para avaliar quais linhas elegíveis são as mais próximas segundo a distância escolhida. Os índices aproximados podem reduzir a latência à custa de recall. Em geral, HNSW usa mais memória e demora mais para construir que IVFFlat, enquanto parâmetros de busca alteram o equilíbrio entre velocidade e recall. O resultado na aplicação depende dos dados, filtros e configurações usados.

O filtro do exemplo anterior merece atenção. [Com um índice aproximado, o pgvector aplica o `WHERE` depois da varredura do índice](https://github.com/pgvector/pgvector/blob/v0.8.7/README.md#filtering). Se poucos candidatos pertencem ao tenant solicitado ou passam pelas regras de acesso, a consulta pode retornar menos de dez resultados mesmo quando há outros documentos elegíveis. O filtro continua excluindo linhas não autorizadas da resposta; o risco descrito aqui é perder resultados **entre as linhas permitidas**, não expor automaticamente dados de outros tenants.

O que fazer depende da seletividade. Um índice relacional para o filtro pode favorecer uma busca exata; aumentar o esforço da varredura, usar varreduras iterativas, índices vetoriais parciais ou particionamento pode melhorar o recall da busca aproximada. Cada opção muda o custo de consulta, memória ou manutenção. Compare busca aproximada e exata em tenants e filtros representativos antes de escolher.

Construir e manter o índice também consome capacidade. O pgvector informa que a construção de HNSW acelera quando o grafo cabe em `maintenance_work_mem`, mas [alerta para não esgotar a memória do servidor com esse ajuste](https://github.com/pgvector/pgvector/blob/v0.8.7/README.md#index-build-time). O PostgreSQL permite [criar índices de forma concorrente](https://www.postgresql.org/docs/19/sql-createindex.html), mantendo gravações, ao custo de mais trabalho total e possível impacto de CPU e I/O nas outras operações. Um índice viável no lançamento pode ficar caro de reconstruir quando o acervo crescer.

## Meça as cargas juntas antes de separar

O teste útil reproduz o que concorre no mesmo primário: transações de clientes, workers que reivindicam e concluem jobs, inserções ou atualizações de embeddings e buscas filtradas. Inclua os picos esperados, uma operação de manutenção ou construção de índice e um exercício de recuperação. Medir cada carga isoladamente não mostra a interferência que motivaria a separação.

Registre a latência das transações nos percentis altos, a idade da fila e as novas tentativas, a pressão de vacuum e WAL, a latência da busca e seu recall comparado à busca exata. [`EXPLAIN (ANALYZE, BUFFERS)` ajuda a examinar consultas individuais](https://github.com/pgvector/pgvector/blob/v0.8.7/README.md#querying); métricas de experiência do usuário e de conclusão dos jobs precisam vir da aplicação. Essas medições devem ser feitas na carga e no ambiente relevantes para a decisão. A documentação não oferece um limite universal seguro para a combinação.

Se as metas de latência, recuperação e qualidade da busca são atendidas com folga de capacidade, manter o banco único conserva uma transação simples e regras relacionais atuais. Se a fila pressiona WAL e manutenção, considere mover a entrega de jobs. Se memória, construção de índices ou varreduras vetoriais elevam a latência transacional, avalie outro cluster PostgreSQL ou um serviço de busca. Uma réplica de leitura pode aliviar consultas no primário, mas o trabalho de gravação e manutenção dos índices continua nele, e a réplica pode responder com dados atrasados. Nomeie o gargalo que cada alternativa deve remover.

Separar também cria novos contratos. O broker precisa receber eventos de forma confiável a partir da transação de negócio, e seus consumidores devem tolerar duplicatas. A busca externa precisa de regras para atraso de indexação, exclusões e mudanças de autorização; pode ser necessário conferir a permissão na fonte da verdade antes de exibir o resultado.

A decisão final é operacional: mantenha as cargas juntas enquanto a transação compartilhada e a consulta relacional compensarem a interferência medida. Separe a carga que faz o primário descumprir uma meta concreta e teste o novo contrato de consistência que essa separação introduz. Idade dos jobs, recall sob filtros, pressão de manutenção e latência transacional sob carga conjunta indicam onde está esse limite.
