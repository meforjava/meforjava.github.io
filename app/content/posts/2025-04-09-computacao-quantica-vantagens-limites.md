---
title: "A promessa da computação quântica depende do problema"
date: "2025-04-09"
excerpt: "Processadores quânticos podem abordar certos cálculos de novas maneiras, mas uma vantagem útil depende de algoritmos, correção de erros e comparações honestas com a computação clássica."
category: "engineering"
author: "Tech Chain Editorial"
image: "https://cdn.pixabay.com/photo/2023/07/08/07/24/ai-generated-8113881_1280.jpg"
---

Em 2019, pesquisadores do Google usaram um processador de 53 qubits para amostrar a saída de um circuito quântico aleatório criado especialmente para isso. O [experimento publicado](https://www.nature.com/articles/s41586-019-1666-5) foi um teste importante da capacidade de controlar um sistema quântico difícil. Não demonstrou que um computador quântico pudesse projetar um medicamento ou otimizar uma rede de entregas. Depois, pesquisadores da IBM [propuseram outro método de simulação clássica](https://arxiv.org/abs/1910.09534) para circuitos desse tipo, ilustrando como alegações de velocidade dependem da tarefa e da melhor comparação clássica disponível.

Essa distinção está no centro da computação quântica. Quais problemas uma máquina quântica pode resolver de modo útil, com uma vantagem que resista ao custo de preparar as entradas, controlar os erros e extrair uma resposta?

## De onde vem a diferença computacional

Um bit clássico assume o valor 0 ou 1. Um qubit pode ser preparado em uma superposição cujos dois resultados possíveis de medição têm amplitudes diferentes. Vários qubits também podem ficar emaranhados, de modo que seu estado conjunto não pode ser descrito como estados independentes de cada qubit. Portas quânticas alteram essas amplitudes; um algoritmo organiza a interferência para suprimir resultados indesejados e aumentar a probabilidade dos úteis.

O espaço de estados cresce rapidamente com a quantidade de qubits, mas uma medição não revela todas as suas amplitudes. Ler um registrador produz uma sequência comum de bits. Um algoritmo útil precisa explorar a estrutura de um problema específico para que essa saída limitada informe algo, muitas vezes repetindo o circuito e verificando os resultados de forma clássica. Portanto, a superposição, por si só, não garante uma resposta mais rápida.

As aplicações propostas merecem graus diferentes de confiança. Alguns algoritmos quânticos têm uma vantagem matemática clara sob premissas definidas. Outras propostas são linhas de pesquisa cujo desempenho em instâncias práticas ainda não está resolvido. Demonstrações de hardware, por sua vez, podem mostrar excelente controle sem resolver um problema industrial.

## A química é um alvo plausível, mas o teste é exigente

Moléculas são sistemas quânticos. Calcular seu comportamento eletrônico com precisão pode exigir recursos que crescem acentuadamente com o tamanho do sistema, o que torna química e ciência dos materiais candidatas naturais à simulação quântica. Um processador quântico poderia codificar uma aproximação do hamiltoniano de uma molécula, preparar um estado e estimar uma propriedade como sua energia. Esse resultado ainda precisaria ser transformado em uma previsão quimicamente relevante e comparado com métodos clássicos consolidados.

A distância entre um cálculo de laboratório e uma ferramenta útil de descoberta é grande. Pesquisadores já [calcularam energias moleculares em hardware quântico](https://www.nature.com/articles/s41534-020-0259-3), mas pequenas demonstrações costumam usar modelos reduzidos ou conjuntos de funções de base restritos para caber em dispositivos sujeitos a ruído. Um [estudo sobre nitrogênio molecular](https://www.nature.com/articles/s41534-024-00952-4) alerta que um erro pequeno em relação a uma resposta exata *dentro de uma base pequena escolhida* não comprova precisão em relação ao experimento. Para um catalisador ou candidato a medicamento, o teste relevante é saber se um cálculo com auxílio quântico prevê uma propriedade com precisão, escala e custo total úteis onde métodos clássicos sólidos não conseguem fazê-lo.

Mesmo um cálculo bem-sucedido seria apenas um componente de um processo científico mais longo. A modelagem molecular não substitui síntese, medição, testes de segurança nem as muitas outras etapas do desenvolvimento de um medicamento ou material. A contribuição possível é mais restrita e concreta: respostas melhores para problemas de simulação selecionados que são difíceis para computadores clássicos.

## Otimização é outra proposta, ainda menos definida

Traçar rotas para veículos ou programar a produção parecem usos óbvios de um computador poderoso, mas esses são problemas clássicos de otimização. Um algoritmo quântico precisa de uma maneira eficiente de codificar as restrições, executar operações confiáveis em quantidade suficiente e devolver uma solução superior à de um solver clássico bem ajustado nas mesmas instâncias. O tempo gasto na preparação do problema e na repetição das medições faz parte dessa comparação.

O algoritmo quântico de otimização aproximada, ou QAOA, combina um circuito quântico com um loop clássico que ajusta seus parâmetros. É uma área ativa de pesquisa, mas uma [revisão do QAOA e suas variantes](https://arxiv.org/abs/2306.09198) considera em aberto se ele pode superar métodos clássicos e em quais condições. Uma demonstração em um grafo pequeno e simplificado não comprova vantagem para uma rede logística com limites de capacidade, demanda variável e prazos operacionais. Para uma equipe de engenharia, a pergunta útil não é se um problema pode ser *expresso* para um processador quântico, mas se o sistema resultante melhora um resultado medido em comparação com a melhor alternativa prática.

## O gargalo entre qubits e computação útil

Qubits físicos perdem informação nas interações com o ambiente e por imperfeições em portas e medições. Os erros se acumulam conforme os circuitos ficam mais profundos. A [análise de John Preskill sobre a computação quântica de escala intermediária e ruidosa](https://arxiv.org/abs/1801.00862) deixou clara a distinção: dispositivos com dezenas de qubits podem viabilizar experimentos valiosos, mas seu ruído limita os algoritmos que conseguem executar de forma confiável.

A correção de erros enfrenta isso codificando um qubit *lógico* em vários qubits físicos e medindo repetidamente padrões que revelam erros prováveis sem ler diretamente a informação protegida. O método tem um custo: qubits, portas e medições extras, eletrônica de controle e decodificação clássica. Em um [experimento com códigos de superfície de 2023](https://www.nature.com/articles/s41586-022-05434-1), um qubit codificado maior reduziu modestamente a taxa de erro lógico em comparação com versões menores. Isso forneceu evidências de um princípio importante de escalabilidade, não uma máquina tolerante a falhas pronta para grandes aplicações.

Uma alegação confiável de vantagem prática, portanto, exige mais do que a contagem de qubits físicos. Exige conhecer a taxa de erro lógico, a profundidade do circuito, o tempo de execução, a precisão da resposta e uma base de comparação clássica adequada à aplicação. À medida que algoritmos e hardware clássicos melhoram, essa base pode mudar. O acesso por um serviço de nuvem pode facilitar a experimentação, mas não elimina os custos de hardware e correção de erros por trás de um cálculo útil.

## A segurança segue outro cronograma

O [algoritmo quântico de Peter Shor](https://arxiv.org/abs/quant-ph/9508027) mostra como um computador quântico suficientemente capaz poderia fatorar números inteiros grandes e calcular logaritmos discretos com eficiência. Isso ameaça sistemas de chave pública baseados nesses problemas, incluindo o RSA e a criptografia de curva elíptica amplamente usada. Não significa que os dispositivos quânticos atuais consigam quebrar as chaves em uso, nem que toda primitiva criptográfica seja afetada da mesma forma.

A resposta defensiva não exige um computador quântico. Em 2024, o NIST [finalizou três padrões de criptografia pós-quântica](https://csrc.nist.gov/news/2024/postquantum-cryptography-fips-approved): o FIPS 203 para estabelecimento de chaves e os FIPS 204 e 205 para assinaturas digitais. São algoritmos destinados a rodar em computadores clássicos. A migração é uma tarefa de engenharia que envolve suporte nos protocolos, inventários de software, interoperabilidade e dados que precisam permanecer confidenciais por anos. Ela não deve ser confundida com distribuição quântica de chaves, uma tecnologia diferente com outros requisitos de infraestrutura.

A computação quântica pode um dia ser valiosa para cargas de trabalho científicas ou comerciais específicas, mas seu impacto será desigual. Química, otimização e criptografia levantam perguntas diferentes e exigem evidências diferentes. A medida de progresso mais útil é saber se uma máquina consegue entregar um resultado confiável para um problema real a um custo total competitivo. Até lá, experimentos criteriosos e benchmarks clássicos sólidos dizem mais do que uma lista de setores que ela talvez transforme no futuro.
