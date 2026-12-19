---
title: "As evidências que faltam em incidentes de sistemas distribuídos"
date: "2024-07-25"
updated: "2026-12-02"
excerpt: "Quando o trabalho passa por uma fila, um produtor rápido e um worker rápido podem coexistir com uma requisição lenta para o cliente. Encontrar o atraso exige medições da passagem entre eles, não apenas das extremidades."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

Um serviço de pedidos publica um job de verificação de fraude e espera o resultado. A operação de publicação é rápida. A chamada do worker ao provedor antifraude também é rápida. Ainda assim, o cliente espera. Entre essas duas operações medidas, o job pode ter ficado parado em um broker, sido entregue a um consumidor ocupado, esperado em um pool local de workers ou passado por uma nova tentativa após uma falha anterior. As duas extremidades da passagem podem parecer saudáveis enquanto ela domina o tempo de resposta.

Esse é um cenário ilustrativo, não o relato de um incidente real. Ele mostra uma fragilidade específica nas investigações de sistemas distribuídos: o trabalho assíncrono cria intervalos sem um responsável evidente. Um trace pode registrar que uma operação levou a outra sem medir o tempo entre elas. A pergunta central não é apenas como coletar mais logs ou spans. É como localizar o intervalo ausente com precisão suficiente para escolher uma resposta defensável.

## A fila é mais do que uma linha entre spans

Em um limite assíncrono, “enviado” e “processado” não são eventos adjacentes. Uma chamada de publicação pode terminar quando o broker aceita a mensagem, dependendo do cliente e do modo de confirmação. O broker pode então guardar a mensagem até que um consumidor consiga recebê-la. Uma biblioteca de consumo pode fazer prefetch antes de o código da aplicação começar a trabalhar. O processamento pode terminar antes que a confirmação chegue ao broker. Cada transição tem um relógio e uma forma de falha diferentes.

Isso importa porque a medida adequada depende de onde ocorreu a espera. Mais workers podem ajudar quando mensagens prontas se acumulam e os consumidores estão saturados. Podem fazer pouco por uma partição bloqueada, uma mensagem que falha e é entregue repetidamente ou um worker que aceitou jobs mas não consegue agendar seus handlers. Um provedor externo mais rápido não corrige o tempo gasto antes do envio de sua requisição. A profundidade da fila, por si só, não distingue esses casos: ela é o estoque de trabalho em determinado momento, enquanto o incidente diz respeito ao tempo de espera de trabalhos específicos e ao motivo da mudança na vazão.

As métricas do broker tornam alguns desses estados visíveis, mas seus significados variam entre sistemas. A [documentação de monitoramento do RabbitMQ](https://www.rabbitmq.com/docs/prometheus) separa mensagens prontas para entrega daquelas entregues, mas ainda não confirmadas. A métrica de consumidor `records-lag-max` do [Apache Kafka](https://kafka.apache.org/36/operations/monitoring/) conta registros atrasados em uma partição, não a duração percebida por um pedido individual. A métrica [`ApproximateAgeOfOldestMessage` do Amazon SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html) informa uma idade aproximada e tem exclusões documentadas para mensagens recebidas repetidamente. Tratar qualquer um desses números como “o tempo na fila” da requisição afetada seria afirmar mais do que ele mede.

## Reconstrua a passagem e depois investigue a lacuna

A investigação deve começar determinando se o atraso afeta todos os jobs ou uma rota, classe de mensagem, tenant, partição ou versão de deploy específica. A latência da requisição de ponta a ponta estabelece o sintoma percebido pelo usuário; as taxas de entrada e saída no broker, o acúmulo de mensagens e a concorrência dos consumidores mostram se o trabalho está se acumulando. Esses agregados restringem a busca, mas não identificam o percurso de um job.

Para um job afetado incluído na amostra, a sequência útil é: o produtor entrega a mensagem ao cliente; o broker confirma que a aceitou; o broker disponibiliza a mensagem; o consumidor a recebe ou ela lhe é entregue; o handler da aplicação começa; o handler termina; e o broker registra a conclusão. Raramente a instrumentação expõe todos esses pontos. Nomeie os limites que são realmente medidos. Um span do produtor e outro do handler, por exemplo, deixam um intervalo que pode incluir permanência no broker, prefetch e agendamento local. O tamanho desse intervalo em um visualizador de traces também é vulnerável a diferenças entre os relógios das máquinas.

Meça a espera em disputa no componente responsável por ela. A idade observada pelo broker pode apoiar a hipótese de permanência na fila, dentro da semântica documentada para esse broker. Um timer local entre o recebimento pelo consumidor e o início do handler pode revelar atraso de agendamento sem subtrair timestamps de duas máquinas. A duração do handler e o tempo até a confirmação separam processamento lento na aplicação de uma conclusão lenta. Se o broker não informa o tempo de permanência por mensagem, uma medida de idade por grupo e registros de eventos correlacionados ainda podem reduzir as possibilidades, mas o relatório deve dizer que o tempo individual na fila continua desconhecido.

Suponha, ainda hipoteticamente, que a classe de jobs afetada apresente acúmulo crescente de mensagens prontas enquanto a vazão dos workers cai após um deploy. O padrão favorece uma hipótese de capacidade ou agendamento antes da chamada ao provedor. Não estabelece se mudou um limite de concorrência, se os handlers ficaram mais lentos ou se uma partição parou de avançar. Compare a ocupação dos workers, as distribuições de duração do processamento, as contagens de falhas e reentregas e o estado das partições ou do grupo de consumidores antes de escolher uma medida. Um rollback sob carga comparável pode fortalecer a hipótese de uma regressão ligada ao deploy; não torna observado por mágica um intervalo que não foi medido.

## Um ID de trace compartilhado não mede a espera

A propagação de contexto é necessária para conectar as evidências do produtor e do consumidor. O produtor deve anexar o contexto do trace aos metadados da mensagem, e o consumidor precisa extraí-lo. As [convenções de mensagens do OpenTelemetry](https://opentelemetry.io/docs/specs/semconv/messaging/messaging-spans/) geralmente usam links entre spans para relacionar o trabalho do consumidor ao contexto de criação da mensagem, inclusive quando lotes ou vários consumidores tornam inadequada uma única relação de pai e filho. Para uma única mensagem, o consumidor pode usar esse contexto como pai. Essas relações respondem *quais trabalhos estão conectados*; não revelam quanto tempo a mensagem esperou em cada estado intermediário.

Propagar e registrar também são coisas diferentes. O [modelo de traces do OpenTelemetry](https://opentelemetry.io/docs/specs/otel/trace/data-model/) permite que um contexto atravesse um serviço cujo span não foi exportado. Amostragem, filtragem, atraso na exportação e limites da consulta podem criar um fragmento de trace. Se um consumidor de fila iniciar um trace novo sem link, produtor e worker podem parecer desconectados apesar de ambos estarem instrumentados. Se o link existir, a relação causal será preservada, mas o visualizador precisa permitir segui-lo; os dois traces não viram um único gráfico de cascata contínuo.

Um identificador estável de mensagem ou conversa pode ajudar a juntar registros do broker, do produtor e do consumidor quando a cobertura de traces é incompleta. Ele deve ser tratado como evidência controlada por requisição, não usado como label de métrica. O Prometheus [alerta contra valores de labels sem limites](https://prometheus.io/docs/practices/naming/) porque cada combinação única cria uma série temporal. O próprio identificador também precisa de regras de retenção e acesso quando puder ser associado a um cliente ou transação.

## As evidências têm seus próprios modos de falha

Um incidente pode afetar o sistema que o registra. Filas de exportação podem encher, e traces podem chegar atrasados ou ser descartados; o [OpenTelemetry documenta essas formas de perda no Collector](https://opentelemetry.io/docs/collector/resiliency/). As métricas agregadas de um broker podem continuar disponíveis enquanto os logs por mensagem expiram, ou vice-versa. Antes de concluir que um job não atravessou determinado limite, verifique se o produtor, o consumidor e o pipeline de telemetria estavam registrando durante o intervalo. A ausência de um registro só é convincente quando se esperava que o caminho de registro o produzisse e se sabe que ele estava funcionando.

O objetivo prático é um conjunto pequeno de medições que separe escolhas operacionais. Contagens de mensagens prontas e não confirmadas apontam para estados diferentes no RabbitMQ. O atraso do consumidor e a taxa de processamento distinguem acúmulo de uma breve rajada de tráfego no Kafka, embora o atraso não seja tempo decorrido. Um timer local de agendamento separa o trabalho já entregue daquele ainda no broker. A correlação de mensagens e os links entre traces conectam o mesmo job nessas visões. Nenhuma medida é resposta universal; juntas, escolhidas para a fila em uso, elas podem transformar uma lacuna inexplicada em um relato testável.

Incidentes assíncronos são difíceis porque um segundo ausente pode pertencer a vários componentes sem aparecer no span do handler de nenhum deles. A investigação mais forte identifica qual transição não foi medida, coleta evidências do componente responsável por ela e declara o que permanece incerto. Essa disciplina produz uma correção melhor do que atribuir uma causa ao span visível mais próximo.

## Referências

- OpenTelemetry, [convenções semânticas de mensagens](https://opentelemetry.io/docs/specs/semconv/messaging/messaging-spans/), [modelo de dados de traces](https://opentelemetry.io/docs/specs/otel/trace/data-model/) e [resiliência do Collector](https://opentelemetry.io/docs/collector/resiliency/).
- RabbitMQ, [monitoramento com Prometheus e Grafana](https://www.rabbitmq.com/docs/prometheus).
- Apache Kafka, [monitoramento](https://kafka.apache.org/36/operations/monitoring/).
- Amazon Web Services, [métricas do CloudWatch disponíveis para o Amazon SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html).
- Prometheus, [nomes de métricas e labels](https://prometheus.io/docs/practices/naming/).
