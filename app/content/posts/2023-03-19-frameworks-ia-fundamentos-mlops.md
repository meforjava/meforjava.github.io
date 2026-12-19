---
title: "A expansão dos frameworks de IA expõe os fundamentos de MLOps"
date: "2023-03-19"
excerpt: "TensorFlow, PyTorch, JAX e bibliotecas de modelos ampliaram as opções para criar IA. A questão de engenharia mais difícil é tornar seus resultados reproduzíveis, testáveis e reversíveis em produção."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

*Mais ferramentas para criar modelos facilitam a experimentação. Também tornam mais difícil ignorar os contratos sobre dados, avaliação, deploy e responsabilidade.*

Uma equipe pode treinar um modelo no PyTorch, compará-lo com um modelo pré-treinado do Transformers e experimentar outra abordagem numérica no JAX. Essas escolhas ficaram mais fáceis de fazer. A equipe ainda precisa explicar quais dados produziram o modelo escolhido, se o serviço calculará suas entradas da mesma forma, quais evidências justificaram seu lançamento e como se recuperar se as previsões em produção piorarem. Nenhuma dessas perguntas é respondida por uma execução de treinamento bem-sucedida.

Essa é a consequência de engenharia da expansão dos frameworks de IA. Os frameworks ampliaram o que pesquisadores e desenvolvedores podem tentar sem criar por conta própria cada algoritmo de aprendizado ou interface com aceleradores. Também tornaram tentador tratar o artefato do modelo como produto final. **O fundamento útil de MLOps é a capacidade de rastrear e testar um sistema de previsões por seus dados, código, modelo e ambiente de execução em constante mudança.** Uma plataforma pode ajudar a fornecer essa base, mas comprar ou reunir mais ferramentas não a estabelece automaticamente.

## Mais frameworks, mais escolhas úteis

As ferramentas frequentemente agrupadas como “frameworks de IA” resolvem problemas diferentes. O TensorFlow original representava cálculos como grafos de fluxo de dados e os distribuía por hardware heterogêneo. O PyTorch privilegiava a execução imperativa, permitindo usar o fluxo de controle comum do Python durante a construção e depuração de modelos. O JAX buscava transformações combináveis de programas numéricos, incluindo diferenciação e compilação. A biblioteca Transformers disponibilizou modelos de linguagem pré-treinados e suas arquiteturas por uma interface comum. São diferenças de design substanciais, não marcas intercambiáveis. [1] [2] [3] [4]

A especialização é valiosa. Um grupo de pesquisa pode escolher um modelo de programação adequado a experimentos rápidos; uma equipe de aplicação pode partir de um modelo pré-treinado quando treiná-lo do zero desperdiçaria recursos. A disponibilidade de várias abordagens também reduz a necessidade de fazer uma única biblioteca servir a toda carga de trabalho. Mas cada novo caminho pode trazer outra representação dos dados, outro conjunto de dependências e outra forma de empacotar ou executar um modelo. O custo de engenharia aparece quando um experimento precisa virar um serviço mantido por pessoas que não o executaram.

Esse custo não torna, por si só, um framework a escolha certa para todo experimento. Uma única biblioteca de treinamento não consegue garantir que os rótulos estão corretos, que determinada característica existia no momento da previsão ou que um modelo terá comportamento aceitável após o deploy. O estudo de 2015 do Google sobre dívida técnica oculta em sistemas de ML identificou dependências de dados, configuração, ciclos de realimentação e consumidores não declarados como passivos do sistema. Esses passivos podem persistir mesmo quando o código do modelo é elegante. [5]

## A unidade de produção é uma cadeia de decisões

Considere um serviço *ilustrativo* de pontuação de fraude. Um job de treinamento lê transações históricas, junta atributos das contas, calcula características e produz um modelo com resultado promissor fora de produção. Em produção, a mesma pontuação deve ser calculada com informações disponíveis quando chega um pagamento. Se o treinamento usou o estado da conta atualizado após uma investigação de fraude, o modelo pode aprender com uma informação que uma requisição ao vivo não teria. Se o serviço de previsão calcula o total de transações em sete dias de modo diferente do job de treinamento, os dois sistemas podem discordar mesmo executando corretamente o modelo.

Por isso, a base de MLOps começa antes do deploy. A equipe precisa de um snapshot ou consulta de dados definidos, definições de características com significado em cada instante, registro do código e dos parâmetros usados no treinamento e um conjunto de avaliação identificado. O registro não precisa garantir resultados numéricos idênticos em toda versão de hardware ou biblioteca. Precisa ser suficiente para investigar o que mudou e repetir as etapas relevantes em condições conhecidas. Um arquivo de modelo, sozinho, não oferece esse histórico.

O trabalho do TensorFlow Extended (TFX), do Google, tornou concreta a distinção. Seu artigo de 2017 descreve um pipeline de produção com validação de dados e modelos, orquestração, treinamento e disponibilização, criado em resposta a código de integração frágil e duplicado. Os autores relatam ciclos de produção mais rápidos em suas implantações, incluindo um estudo de caso do Google Play. A evidência sustenta o valor de pipelines integrados naquele contexto; não prova que toda organização precise do TFX ou de uma plataforma de tamanho parecido. [6]

## Uma execução reproduzível não basta para aprovar um lançamento

Rastrear experimentos resolve parte do problema. A demonstração do sistema MLflow de 2019 defendia o registro de entradas e artefatos entre diferentes bibliotecas de ML, justamente porque organizações podem usar vários ambientes de treinamento e deploy. O histórico das execuções pode responder o que foi tentado e qual artefato surgiu. Não decide se era seguro colocá-lo em produção. Essa decisão exige testes ligados à tarefa e aos custos de falha. [7]

No exemplo de fraude, uma medida agregada de acurácia pode esconder recusas indevidas demais para um grupo de clientes legítimos. Uma pontuação boa em dados de validação separados também pode enganar se a avaliação contém informações futuras ou não representa transações recentes. Antes do lançamento, os engenheiros devem testar os esquemas de dados e a disponibilidade das características, comparar o candidato ao modelo atual em um conjunto de avaliação documentado e examinar erros em segmentos de tráfego com consequências importantes. Também devem testar a compatibilidade das entradas e a latência no caminho de execução. Os limites exatos são decisões de produto; um framework não os fornece por um padrão genérico.

Não se trata apenas de uma preocupação teórica com métricas do modelo. O ML Test Score, de Breck e colegas, descreve 28 testes e necessidades de monitoramento para ML em produção. Um estudo de entrevistas de 2021 com 53 profissionais de IA em contextos de alto risco documentou como negligenciar a qualidade dos dados pode criar “cascatas de dados” nos sistemas seguintes. Os estudos diferem em método e escopo, mas ambos mostram por que a qualidade do modelo depende de práticas fora do ciclo de treinamento. [8] [9]

## O deploy precisa de um caminho de volta

Um registro de modelos ou armazenamento de artefatos é útil quando conecta uma versão lançada às evidências de treinamento, ao código de execução compatível e à decisão de avaliação. Versionar apenas os pesos deixa perguntas importantes sem resposta: o esquema de entrada mudou? O pipeline de características foi atualizado? Qual limite transformou a pontuação em ação? Se essas partes não puderem ser identificadas juntas, voltar apenas o arquivo do modelo talvez não restaure o comportamento anterior.

O sistema em produção precisa então de monitoramento que distinga falhas diferentes. Taxas de erro do serviço e latência revelam problemas operacionais. Verificações do esquema de entrada podem detectar características ausentes ou malformadas. Mudanças na distribuição podem indicar que o tráfego novo difere dos dados de treinamento, mas são um alerta, não prova de que as previsões estão erradas. Medir a qualidade das previsões pode exigir rótulos corretos que chegam com atraso e um método para associá-los a previsões anteriores. Na detecção de fraude, os resultados podem chegar bem depois da transação; assim, um painel das previsões de hoje não estabelece imediatamente a taxa de erro de hoje.

Um estudo publicado em setembro de 2022 com entrevistas de 18 engenheiros de ML encontrou uma pressão recorrente para equilibrar iteração rápida, validação antecipada e versionamento. Os participantes descreveram a preservação de versões anteriores dos modelos e dos dados para depurar falhas e restaurar o serviço. A amostra não estabelece a frequência dessas práticas em todo o setor, mas identifica um teste operacional para qualquer stack de MLOps: os engenheiros conseguem explicar um lançamento ruim e voltar a um caminho conhecido sem reconstruir o experimento de memória? [10]

## Construa de acordo com o risco real do sistema

A expansão dos frameworks também produziu um mercado de plataformas, registros de modelos, feature stores e orquestradores de pipelines. Eles podem eliminar trabalho de engenharia repetido quando equipes compartilham conjuntos de dados, lançam modelos com frequência ou enfrentam exigências rigorosas de confiabilidade. Também podem impor custos de integração e manutenção a uma organização que tem um único modelo estável em lote e uma equipe pequena. Uma feature store não é pré-requisito para toda aplicação de ML; definições consistentes e testáveis de características são. Um orquestrador é útil quando etapas e dependências repetidas o justificam; o desenho de um pipeline sofisticado não demonstra que ele melhora determinado serviço.

O ponto de partida prático é acompanhar um modelo desde os dados brutos até uma previsão com consequências. Identifique as fronteiras onde a resposta poderia mudar sem revisão de código: coleta de dados, cálculo de características, avaliação, promoção, execução e retorno dos resultados. Atribua um responsável claro e uma verificação a cada fronteira que importa para a aplicação. Acrescente infraestrutura compartilhada quando essas verificações se tornarem repetitivas ou difíceis de manter. Essa abordagem pode levar a uma plataforma integrada ou a alguns scripts e registros disciplinados. A escolha deve seguir o custo de uma falha e o ritmo das mudanças, não o número de frameworks disponíveis.

Os frameworks de IA tornaram a construção de modelos mais acessível e variada. Sua abundância deixa mais visível a engenharia ao redor. O fundamento de MLOps é uma cadeia defensável, dos dados e experimentos à decisão de lançamento e ao resultado em produção, com evidências suficientes para mudar de rumo quando essa cadeia se rompe. A pergunta para uma equipe que escolhe seu próximo framework é, portanto, também uma pergunta sobre seu sistema: ela consegue explicar o que o modelo aprendeu, por que foi implantado e o que fará quando o mundo já não corresponder ao experimento?

## Referências

1. Martín Abadi e colegas, [*TensorFlow: A System for Large-Scale Machine Learning*](https://research.google/pubs/tensorflow-a-system-for-large-scale-machine-learning/), USENIX OSDI, 2016.
2. Adam Paszke e colegas, [*PyTorch: An Imperative Style, High-Performance Deep Learning Library*](https://proceedings.neurips.cc/paper_files/paper/2019/hash/bdbca288fee7f92f2bfa9f7012727740-Abstract.html), NeurIPS, 2019.
3. Roy Frostig, Matthew James Johnson e Chris Leary, [*Compiling Machine Learning Programs via High-Level Tracing*](https://cs.stanford.edu/~rfrostig/pubs/jax-mlsys2018.pdf), SysML, 2018.
4. Thomas Wolf e colegas, [*Transformers: State-of-the-Art Natural Language Processing*](https://aclanthology.org/2020.emnlp-demos.6/), EMNLP System Demonstrations, 2020.
5. D. Sculley e colegas, [*Hidden Technical Debt in Machine Learning Systems*](https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html), NIPS, 2015.
6. Denis Baylor e colegas, [*TFX: A TensorFlow-Based Production-Scale Machine Learning Platform*](https://research.google/pubs/tfx-a-tensorflow-based-production-scale-machine-learning-platform/), KDD, 2017.
7. Corey Zumar e colegas, [*Demonstration of MLflow: A System to Accelerate the Machine Learning Lifecycle*](https://mlsys.org/Conferences/2019/doc/2019/demo_33.pdf), demonstração no SysML, 2019.
8. Eric Breck e colegas, [*The ML Test Score: A Rubric for ML Production Readiness and Technical Debt Reduction*](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/), IEEE Big Data, 2017.
9. Nithya Sambasivan e colegas, [*“Everyone Wants to Do the Model Work, Not the Data Work”: Data Cascades in High-Stakes AI*](https://research.google/pubs/everyone-wants-to-do-the-model-work-not-the-data-work-data-cascades-in-high-stakes-ai/), CHI, 2021.
10. Shreya Shankar e colegas, [*Operationalizing Machine Learning: An Interview Study*](https://arxiv.org/abs/2209.09125), preprint, setembro de 2022.

*Declaração editorial: houve assistência de IA na pesquisa e redação deste artigo.*
