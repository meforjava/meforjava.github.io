---
title: "Nuvem pública ou infraestrutura interna: quanto custa a carga de trabalho?"
date: "2023-07-20"
excerpt: "Uma fatura de nuvem e a cotação de um servidor medem coisas diferentes. Uma comparação defensável precifica capacidade, resiliência, operação e demanda equivalentes no mesmo horizonte de tempo."
category: "cloud-computing"
author: "Tech Chain Editorial"
image: "https://cdn.pixabay.com/photo/2018/09/26/09/24/board-3704096_1280.jpg"
---

*Nota do editor (novembro de 2026): este artigo foi revisado desde sua publicação original em 2023. A data e a URL originais foram mantidas.*

Uma fatura mensal de nuvem e o preço de compra de um servidor respondem a perguntas diferentes. A fatura registra um período de consumo, muitas vezes distribuído entre vários serviços. O preço de compra adquire uma capacidade que precisa de espaço, energia, operação e, no futuro, substituição. Declarar que um ambiente é mais barato com base apenas nesses dois números pode esconder os custos que determinam o resultado.

A pergunta útil é mais específica: **quanto custará entregar a mesma carga de trabalho, com o mesmo nível de serviço, diante de uma faixa plausível de demanda?** Tanto a nuvem pública quanto a infraestrutura operada internamente podem ser econômicas. Suas estruturas de custo são diferentes, assim como as responsabilidades de engenharia incluídas no preço.

## Compare serviços equivalentes

Comece pelo trabalho que o sistema precisa realizar: transações ou tarefas concluídas, dados armazenados, pico de demanda, latência, alcance geográfico e disponibilidade exigida. Depois, defina os objetivos de recuperação, o prazo de retenção dos backups, os controles de segurança e o horizonte de planejamento. Uma única máquina virtual na nuvem não equivale a um servidor físico se uma proposta inclui armazenamento replicado e failover e a outra não. Tampouco um banco de dados gerenciado equivale a um operado pela própria equipe sem considerar administração, atualizações, monitoramento e recuperação.

A comparação também deve distinguir infraestrutura como serviço, plataformas gerenciadas e assinaturas de software. Uma máquina virtual basicamente aluga capacidade de processamento; um banco de dados gerenciado transfere parte do trabalho operacional ao provedor; um serviço de software entrega uma aplicação. Comparar os preços de tabela como se essas opções oferecessem a mesma função tornaria o resultado inútil.

Para uma carga de trabalho existente, a demanda medida é um ponto de partida mais sólido do que a estimativa de um fornecedor. Registre o uso normal e de pico dos recursos, o crescimento do armazenamento, os fluxos de rede e os períodos em que a capacidade pode realmente ser desligada. Para uma carga nova, use cenários explícitos de demanda baixa, esperada e alta em vez de uma única previsão confiante. O nível de serviço exigido deve permanecer o mesmo em cada cenário.

## A utilização muda as contas

A nuvem pública transforma grande parte das despesas de infraestrutura em cobranças por uso. Isso ajuda quando a demanda é incerta, uma carga de trabalho tem vida curta ou a capacidade precisa crescer rapidamente. Não significa que todo recurso deixe de custar quando a aplicação está ociosa. Uma [instância On-Demand do Amazon EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-on-demand-instances.html), por exemplo, é cobrada enquanto está em execução, mesmo que a CPU fique quase sem uso. Armazenamento, backups e outros serviços provisionados podem continuar gerando cobranças após o desligamento da capacidade de processamento.

Equipamentos próprios seguem outra curva. O custo de compra ou aluguel é assumido antes de a carga chegar, e a capacidade ociosa ainda ocupa espaço e exige atenção operacional. Se uma carga estável mantém essa capacidade produtivamente ocupada, o custo fixo pode ser distribuído por mais trabalho. Se a demanda cai, o mesmo hardware fica mais caro por transação. Se ela ultrapassa a capacidade instalada, o operador talvez precise comprar com antecedência, aceitar um limite de serviço ou encontrar outra fonte de capacidade.

Os preços de nuvem também seguem mais de uma curva. [Preços baseados em compromisso](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost07.html) podem reduzir a tarifa para uso previsível, mas dimensionar o compromisso para um pico temporário pode deixar o comprador pagando por capacidade não utilizada. A modalidade On-Demand preserva flexibilidade por outra tarifa. Uma comparação honesta confronta uma configuração de nuvem otimizada com uma infraestrutura interna cuja utilização seja realista, em vez de comparar a opção de nuvem mais cara com um servidor presumido em plena capacidade.

## Coloque todos os custos no mesmo escopo

O lado da nuvem inclui mais do que horas de processamento. Precifique a combinação real de máquinas virtuais ou serviços gerenciados, bancos de dados, camadas de armazenamento, snapshots, logs, monitoramento, suporte, licenças e caminhos de rede. O tráfego para usuários, entre regiões ou entre zonas de disponibilidade pode seguir regras de cobrança diferentes. As [orientações da AWS para modelar transferência de dados](https://docs.aws.amazon.com/wellarchitected/2022-03-31/framework/cost_data_transfer_modeling.html) recomendam mapear o movimento dos dados antes de calcular seu custo; uma única linha para “largura de banda” pode esconder a arquitetura que gera a conta.

O lado interno inclui pagamentos pela aquisição ou aluguel, financiamento quando pertinente, racks ou colocation, energia, refrigeração, conectividade de rede, contratos de manutenção, licenças de software, ciclos de substituição e tempo da equipe. Capacidade de reserva, componentes redundantes, backups fora do local e uma segunda instalação talvez sejam necessários para igualar os objetivos de recuperação do desenho na nuvem. Esses são custos da carga de trabalho mesmo quando uma instalação existente paga a fatura de modo centralizado. A [pesquisa de 2023 do Uptime Institute com operadores](https://uptimeinstitute.com/uptime_assets/74fd7ed906aad2b6df2a96dfeb803dde83d52ee3dffdd8ae41a50fab4e23182f-uptime-institute_global-data-center-survey-2023_executive-summary.pdf) também aponta energia, pessoal e resiliência como preocupações permanentes de data centers; uma cotação de servidor não contempla esses itens.

Custos compartilhados exigem uma regra explícita de rateio. Um circuito de rede, uma plataforma de monitoramento, uma equipe de segurança ou uma instalação de recuperação de desastres pode atender várias aplicações. Atribuir todo o custo a uma única carga exagera seu valor; não atribuir nada o subestima. As [orientações de rateio da FinOps Foundation](https://framework.finops.org/framework/capabilities/allocation/) tratam custos compartilhados como parte do problema contábil, não como despesas que desaparecem por não terem uma etiqueta de recurso conveniente.

A responsabilidade operacional importa nos dois lados. O provedor mantém suas instalações e a infraestrutura subjacente, mas o cliente que executa máquinas virtuais ainda administra os sistemas operacionais convidados, o software da aplicação e a configuração. O limite exato muda conforme o serviço, como explica o [modelo de responsabilidade compartilhada da AWS](https://aws.amazon.com/compliance/shared-responsibility-model/). A operação interna acrescenta trabalho com hardware, instalações e recuperação física. Nenhuma abordagem torna a mão de obra de engenharia gratuita; elas mudam qual trabalho a organização realiza e qual ela compra.

## Teste a conclusão diante da demanda e das falhas

Considere um serviço **hipotético** de processamento de pedidos, com uma carga de base estável e picos sazonais breves. Um cluster interno pode atender à carga de base com eficiência, mas comprar hardware suficiente para o pico deixaria grande parte dele ociosa no restante do ano. Um desenho na nuvem pode acrescentar capacidade durante o pico se a aplicação e os serviços de dados realmente crescerem com ela; um banco de dados provisionado permanentemente ou um gargalo de rede pode limitar esse benefício. Uma solução híbrida traz seus próprios custos de rede e operação. Nenhum desses resultados pode ser deduzido apenas do preço de um servidor.

Para cada desenho viável, calcule o custo total no mesmo horizonte e divida-o por uma unidade útil de trabalho, como pedidos concluídos dentro do nível de serviço exigido. As [orientações de custo da AWS](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost02-bp02.html) fazem a mesma distinção entre gasto total e custo por resultado de negócio. Registre as premissas capazes de mudar a resposta: utilização, crescimento, vida útil do hardware, preço da energia, pessoal, transferência de dados e custo de atingir as metas de recuperação. Refaça o cálculo com demanda baixa, esperada e de pico. Um resultado que se inverte quando uma premissa plausível muda é uma conclusão condicional, não uma recomendação universal.

A decisão entre nuvem e infraestrutura interna, portanto, depende de comparar serviços equivalentes e medir a demanda. A nuvem pode ser atraente para cargas variáveis ou incertas; a capacidade interna já disponível pode ser convincente para cargas previsíveis, desde que a organização consiga operá-la bem. A escolha mais defensável é aquela cujo custo integral e cujas responsabilidades em caso de falha continuam aceitáveis nas condições que a carga provavelmente enfrentará.
