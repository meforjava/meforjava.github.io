---
title: "Frameworks de IA se multiplicaram. O que sustenta um modelo em produção?"
date: "2023-03-19"
excerpt: "TensorFlow, PyTorch, JAX e bibliotecas de modelos ampliaram as opções para criar IA. A questão de engenharia mais difícil é tornar seus resultados reproduzíveis, testáveis e reversíveis em produção."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

Uma equipe pode treinar um modelo no PyTorch, testar outro disponível no Transformers e experimentar cálculos no JAX. Escolher uma ferramenta ficou mais fácil. Explicar **quais dados produziram o modelo implantado**, se as entradas serão calculadas da mesma forma em produção e como voltar atrás quando as previsões piorarem continua sendo trabalho da equipe.

A expansão dos frameworks ampliou as possibilidades de experimentação. Também tornou mais visível a distância entre treinar um modelo e operar um sistema de previsões. Essa distância é o problema central de MLOps: manter uma cadeia rastreável entre dados, código, avaliação, artefato e comportamento depois do lançamento.

## As ferramentas mudam a experiência de desenvolvimento

Não há uma única categoria técnica chamada “framework de IA”. O [TensorFlow original](https://research.google/pubs/tensorflow-a-system-for-large-scale-machine-learning/) organizava computações em grafos de fluxo de dados para executá-las em hardware heterogêneo. O [PyTorch descrito em 2019](https://proceedings.neurips.cc/paper_files/paper/2019/hash/bdbca288fee7f92f2bfa9f7012727740-Abstract.html) enfatizava execução imperativa e o fluxo de controle familiar do Python. O [JAX](https://cs.stanford.edu/~rfrostig/pubs/jax-mlsys2018.pdf) combinava transformações de programas numéricos, incluindo diferenciação e compilação. O trabalho sobre a [biblioteca Transformers](https://aclanthology.org/2020.emnlp-demos.6/) expunha modelos pré-treinados por uma interface comum. São escolhas de design diferentes, úteis para tarefas diferentes.

A variedade ajuda uma equipe a selecionar o modelo de programação e os artefatos adequados. Pode também multiplicar formatos de dados, dependências e caminhos de execução. O custo aparece quando um experimento de uma pessoa precisa se tornar um serviço que outras pessoas conseguem manter. O estudo sobre [dívida técnica oculta em sistemas de ML](https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html) já apontava dependências de dados, configuração, ciclos de realimentação e consumidores não declarados. Um código de treinamento elegante não elimina esses passivos.

## Um modelo treinado não é o sistema completo

Considere um serviço **ilustrativo** que pontua transações para detectar fraude. O treinamento usa transações históricas e atributos de contas; a previsão em produção precisa usar apenas informações disponíveis quando o pagamento chega. Se o conjunto de treino contém o estado da conta atualizado após uma investigação, o modelo aprende com dados futuros. Se o serviço calcula “transações nos últimos sete dias” de modo diferente do treinamento, as previsões podem divergir mesmo que o arquivo do modelo esteja correto.

A equipe precisa, portanto, identificar o snapshot ou a consulta de dados, o significado temporal das características, o código, os parâmetros e o conjunto de avaliação de cada execução. Isso não promete resultados numéricos idênticos em qualquer hardware ou versão de biblioteca. Permite investigar o que mudou e repetir as etapas relevantes em condições conhecidas.

O [trabalho sobre TensorFlow Extended (TFX)](https://research.google/pubs/tfx-a-tensorflow-based-production-scale-machine-learning-platform/) descreveu em 2017 um pipeline com validação de dados e modelos, treinamento, orquestração e disponibilização. Os autores relataram ciclos mais rápidos nas implantações examinadas, inclusive em um caso do Google Play. A evidência sustenta o valor daquela integração naquele contexto; não estabelece que toda organização precise do TFX ou de uma plataforma equivalente.

## Reproduzir uma execução não aprova o lançamento

Uma ferramenta de rastreamento ajuda a responder o que foi executado e qual artefato resultou. A [demonstração do MLflow de 2019](https://mlsys.org/Conferences/2019/doc/2019/demo_33.pdf) propôs registrar entradas e artefatos entre bibliotecas diferentes. Esse histórico é útil, mas não decide se um modelo deve atender usuários.

No exemplo de fraude, acurácia agregada pode esconder recusas indevidas para um grupo de clientes legítimos. Uma boa avaliação também engana quando usa informações futuras ou transações diferentes das que chegam ao serviço. Antes de promover o candidato, a equipe precisa verificar esquema e disponibilidade das entradas, comparar com o modelo atual em dados identificados, examinar erros onde suas consequências são maiores e medir a latência do caminho de execução. Os limites aceitáveis dependem do produto e do custo da falha.

O [ML Test Score](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/) descreve testes e monitoramento necessários para ML em produção. Um [estudo com 53 profissionais em contextos de alto risco](https://research.google/pubs/everyone-wants-to-do-the-model-work-not-the-data-work-data-cascades-in-high-stakes-ai/) documentou como problemas de qualidade de dados podem se propagar em “cascatas”. Os métodos e alcances dos trabalhos são diferentes, mas ambos mostram que melhorar somente o treinamento deixa riscos importantes de fora.

## Voltar atrás exige mais do que guardar pesos

Uma versão implantada precisa estar ligada às evidências de treinamento, ao código que calcula características, ao esquema de entrada e à regra que converte uma pontuação em ação. Se apenas o arquivo do modelo foi versionado, restaurá-lo talvez não restaure o comportamento anterior. A reversão depende também das peças que o alimentam e interpretam.

Depois do lançamento, métricas operacionais e métricas de qualidade respondem a perguntas distintas. Erros e latência revelam problemas do serviço. Mudanças no esquema ou na distribuição das entradas sugerem que algo mudou, mas não provam que as previsões estão erradas. Medir qualidade pode exigir rótulos corretos que chegam dias ou semanas depois, associados às previsões correspondentes. Um painel das transações de hoje não conhece imediatamente os resultados reais de hoje.

Em um [estudo de entrevistas com 18 engenheiros de ML](https://arxiv.org/abs/2209.09125), participantes descreveram a necessidade de equilibrar iteração rápida, validação antecipada e preservação de versões para depurar ou restaurar sistemas. A amostra não mede a frequência dessas práticas em todo o setor. Ela sugere um teste concreto para qualquer stack: a equipe consegue explicar um lançamento ruim e retornar a um caminho conhecido sem reconstruir o experimento de memória?

Plataformas, feature stores e orquestradores podem reduzir trabalho repetido quando há muitos modelos, equipes e lançamentos. Também introduzem integração e manutenção. Um único modelo estável em lote pode precisar apenas de registros e scripts disciplinados; uma operação de alto risco pode justificar controles compartilhados mais fortes. A infraestrutura deve acompanhar o custo de uma falha e o ritmo de mudança.

O ponto de partida é seguir uma previsão desde a coleta de dados até sua consequência. Em cada fronteira — características, avaliação, promoção, execução e retorno do resultado — pergunte o que pode mudar sem revisão e como a equipe descobrirá. A maturidade de MLOps aparece na capacidade de responder com evidências e de corrigir o curso, não na quantidade de frameworks instalados.

*Declaração editorial: houve assistência de IA na pesquisa e redação deste artigo.*
