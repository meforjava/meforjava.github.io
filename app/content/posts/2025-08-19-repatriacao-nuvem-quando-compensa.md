---
title: "Repatriação da nuvem: quando faz sentido trazer uma carga de trabalho de volta"
date: "2025-08-19"
excerpt: "Retirar software da nuvem pública pode reduzir custos ou melhorar o controle, mas apenas quando a demanda, as dependências e os requisitos operacionais de uma carga de trabalho específica justificam a mudança."
category: "engineering"
author: "Tech Chain Editorial"
image: "/images/cloud-repatriation.jpeg"
---

Após mover sete aplicações da AWS para servidores próprios, a 37signals [relatou em 2024](https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd) que sua conta anual de nuvem havia caído de US$ 3,2 milhões para US$ 1,3 milhão. A empresa informou cerca de US$ 700 mil em hardware novo. Já dispunha, porém, de racks, capacidade elétrica e equipe de operações. A diferença entre duas faturas de nuvem não é uma comparação independente dos custos totais das duas arquiteturas.

A infraestrutura que a 37signals já tinha muda a leitura desses números. Uma empresa pode repatriar só parte da carga, como o banco de dados, e manter a aplicação na nuvem. Nesse caso, precisa medir e operar também a conexão entre os dois ambientes.

## Capacidade ocupada muda a comparação

A nuvem pública transforma grande parte do gasto com infraestrutura em uma conta variável. Isso é valioso quando a demanda é incerta, a capacidade precisa estar disponível rapidamente ou o uso oscila muito. Um data center compromete o operador com determinada capacidade antes de a demanda aparecer. Se um serviço a utiliza de modo constante, o investimento fixo pode ser diluído por um grande volume de trabalho; se a utilização é baixa, servidores ociosos continuam consumindo dinheiro e atenção.

Comece pelo uso mensal real da carga, em vez do preço de tabela ou da cotação de um servidor. Na nuvem, inclua processamento, bancos, armazenamento, backups, suporte, licenças e tráfego de rede. Separe o tráfego normal daquele gerado uma única vez pela migração.

Depois precifique um serviço local comparável: hardware, manutenção, racks, energia, refrigeração, rede, licenças, substituição de equipamentos, pessoal e capacidade de reserva. Se o serviço exige uma segunda instalação ou outra forma de recuperação de desastres, inclua-a também. Some o trabalho da migração e o período em que os dois ambientes operam juntos. Para comparar os resultados, use custo por transação, usuário ou unidade de dados armazenados no nível de serviço exigido, além da fatura mensal.

Vale otimizar também a base de custos da nuvem. Instâncias subutilizadas, camadas de armazenamento inadequadas e demanda que pode se beneficiar de descontos por compromisso podem mudar o resultado sem mudar o local de execução. Na [pesquisa da FinOps Foundation com profissionais em 2025](https://data.finops.org/2025-report/), otimização das cargas de trabalho e redução de desperdício foram as prioridades mais citadas. O resultado descreve as prioridades dos participantes; não demonstra que a repatriação economiza dinheiro para uma organização típica.

A 37signals ilustra tanto a oportunidade quanto o limite da comparação. A redução informada nas despesas de nuvem veio após uma mudança para hardware que cabia nos limites de racks e energia já disponíveis, e a empresa disse não ter aumentado sua equipe de operações. Uma empresa que precise criar essas capacidades do zero enfrentará outra curva de custos. O tráfego de migração feito uma única vez também pode ter preço diferente da saída de dados comum: a [AWS anunciou, em março de 2024, uma isenção para transferências de migração elegíveis](https://aws.amazon.com/blogs/aws/free-data-transfer-out-to-internet-when-moving-out-of-aws/). Os termos de qualquer isenção precisam ser verificados para a mudança específica. O tráfego contínuo entre um serviço mantido na nuvem e um sistema repatriado constitui outro custo, potencialmente recorrente.

## As dependências definem o que pode ser movido

A latência depende de onde estão usuários, dados e sistemas relacionados, além da quantidade e da duração das chamadas entre eles. Aproximar uma aplicação de um controlador industrial ou de um grande conjunto de dados local pode eliminar um salto de rede caro. Afastar seu banco de dados dos servidores de aplicação que permanecem na nuvem pode acrescentar um salto a cada requisição. Uma região de nuvem próxima talvez atenda os usuários finais melhor do que um data center corporativo distante.

Por isso, a unidade de análise deve ser um mapa de dependências, e não uma única máquina virtual. Meça os tempos de resposta de ponta a ponta, o volume e a direção do tráfego, a vazão de pico e a quantidade de estado que precisa ser sincronizada entre locais. As [orientações do Google para arquiteturas híbridas](https://docs.cloud.google.com/architecture/hybrid-multicloud-patterns-and-practices/distributed-patterns) identificam distância geográfica e conectividade de rede como fontes de latência e observam que executar componentes em ambientes diferentes acrescenta trabalho de gerenciamento e confiabilidade. Uma migração parcial pode, portanto, anular a vantagem de um processamento local mais barato se a aplicação continuar fortemente acoplada a bancos de dados, filas ou serviços de identidade na nuvem.

A portabilidade tem um limite parecido. Containers podem empacotar uma aplicação, mas não reproduzem o comportamento de backup de um banco de dados gerenciado, os controles de acesso de um provedor ou um pipeline de deploy. O Kubernetes pode ajudar equipes a executar o mesmo modelo de aplicação em vários lugares; operar seu plano de controle, a rede, o armazenamento, as atualizações e a recuperação passa a integrar a conta local. A pergunta mais difícil é quais serviços específicos do provedor precisarão ser substituídos ou mantidos e quais funcionalidades seriam perdidas nesse processo.

## Controle não significa conformidade automaticamente

Uma organização pode precisar de determinada localização dos dados, trilha de auditoria, configuração de hardware ou separação operacional. Esses requisitos podem justificar uma infraestrutura privada, mas precisam ser especificados com precisão. Uma carga de trabalho regulada não está automaticamente impedida de usar a nuvem pública, e ter a posse dos servidores não comprova, por si só, conformidade. O teste relevante é se uma arquitetura consegue atender aos controles aplicáveis e produzir evidências disso.

A transferência de responsabilidades é concreta. Segundo o [modelo de responsabilidade compartilhada da AWS](https://aws.amazon.com/compliance/shared-responsibility-model/), a AWS opera as instalações e a infraestrutura subjacente, enquanto os clientes permanecem responsáveis por deveres que variam conforme o serviço, inclusive controles sobre dados e aplicações. Após a repatriação, o operador também precisa cuidar de segurança física, manutenção de hardware, atualizações da plataforma, integridade dos backups e capacidade de recuperação, diretamente ou por meio de um provedor de colocation ou nuvem privada. Uma decisão motivada pelo controle deve identificar quem executará e auditará cada tarefa.

## Comprove a mudança com uma carga bem delimitada

Uma candidata é mais forte quando a demanda é estável, a despesa de nuvem continua alta após a otimização, as dependências podem ser transferidas juntas e a organização consegue operar o substituto com a confiabilidade necessária. Um padrão de tráfego com picos grandes e imprevisíveis, uma equipe pequena que depende muito de serviços gerenciados ou um sistema que precisa trocar dados continuamente com componentes na nuvem podem favorecer a permanência. São condições a testar, não categorias que resolvem a decisão antecipadamente.

Para uma mudança proposta, estabeleça uma base de custo por unidade útil de trabalho, carga normal e de pico, latência nos percentis mais altos, disponibilidade e objetivos de recuperação. Modele as mesmas medidas para o ambiente de destino, incluindo folga de capacidade e cenários de falha. Faça um piloto com um serviço ou conjunto de dados delimitado, teste a restauração e o failover e meça o tráfego real entre os ambientes antes de efetivar a migração. Uma estimativa do ponto de equilíbrio só é confiável se explicitar as premissas de utilização, tempo da equipe, vida útil do hardware e crescimento.

O caso da 37signals favorecia a repatriação porque havia demanda previsível e capacidade operacional já instalada. Em outra empresa, essas condições podem custar caro para criar. Antes de mover a carga, compare o custo por trabalho realizado e teste se o novo ambiente atende aos requisitos de desempenho, segurança e recuperação.

Uma [comparação mais ampla dos custos de nuvem e infraestrutura interna](/posts/2023-07-20-custos-nuvem-publica-infraestrutura-interna) ajuda a estabelecer a base antes de calcular a migração.
