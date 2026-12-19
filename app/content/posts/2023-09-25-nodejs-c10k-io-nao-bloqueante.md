---
title: "Node.js e C10k: a aposta de Ryan Dahl em I/O não bloqueante em 2009"
date: "2023-09-25"
excerpt: "Ryan Dahl criou o Node.js para que um servidor pudesse manter muitas conexões abertas sem reservar uma thread à espera para cada uma. Seu design de 2009 reuniu um event loop, o V8 e um pool de threads; a pergunta mais difícil era o que o código da aplicação faria depois que o I/O deixasse de bloquear."
category: "engineering"
type: "profile"
professional_name: "Ryan Dahl"
professional_headline: "Como o Node.js tornou o I/O orientado a eventos uma maneira prática de escrever servidores altamente concorrentes em 2009."
author: "Tech Chain Editorial"
draft: false
---

*A resposta de Dahl ao problema de milhares de clientes simultâneos foi um runtime capaz de esperar por I/O sem fazer cada conexão ocupar sua própria thread.*

Um servidor web pode passar a maior parte da vida de uma conexão sem realizar nenhum cálculo útil. Um cliente talvez esteja enviando dados lentamente, esperando a resposta de um banco de dados ou mantendo uma requisição aberta até haver uma atualização a enviar. Dan Kegel chamou o desafio de atender dez mil clientes assim ao mesmo tempo de problema C10k. O número descrevia *conexões simultâneas*, não dez mil requisições concluídas a cada segundo. Contar sockets abertos era uma forma de expor o custo de manter um servidor pronto para trabalho que ainda não havia chegado. [1]

A resposta de Ryan Dahl em 2009 foi o Node.js. Seu anúncio de maio descrevia um projeto de JavaScript no servidor com uma interface baseada em eventos para TCP, HTTP, timers e I/O de arquivos. Na JSConf EU daquele novembro, ele explicitou o argumento: um servidor deveria voltar a executar outras tarefas enquanto uma operação de I/O estivesse pendente. Sua principal decisão de design foi tornar esse comportamento o modo normal de uma aplicação usar o runtime. O Node não inventou o event loop nem eliminou todas as threads. Ele tornou uma abordagem existente acessível aos programadores JavaScript que construíam serviços de rede. [2] [3]

## O custo de uma conexão em espera

Em um servidor bloqueante simples, um handler lê uma requisição, solicita dados, espera a resposta e então a envia ao cliente. Manter esse estilo de código responsivo para muitos clientes costuma exigir a atribuição de várias threads ou processos a requisições simultâneas. Cada contexto de execução tem um custo, inclusive memória para sua pilha e trabalho de agendamento para o sistema operacional. O custo importa especialmente quando as requisições passam muito tempo esperando. Uma thread pode continuar reservada para um cliente sem ter nada a fazer por ele. [1] [3]

Esse não era o único modelo disponível. O NGINX já usava um event loop, e Dahl citava o EventMachine, do Ruby, e o Twisted, do Python, como plataformas orientadas a eventos existentes. A questão de engenharia era como levar a mesma disciplina do servidor de rede até a aplicação. Um event loop ganha pouco se uma biblioteca de banco de dados ou a leitura de um arquivo bloquear a thread que o executa. Os slides de Dahl de 2009 identificavam diretamente essa lacuna: bibliotecas comuns expunham operações bloqueantes, e algumas chamadas do sistema operacional podiam bloquear mesmo quando seus nomes não indicavam o risco. [3]

O contrato proposto pelo Node era especialmente firme. Dahl escreveu que uma chamada que obtivesse informações de um disco, da rede ou de outro processo deveria entregar o resultado por meio de um callback. A chamada iniciaria a operação e retornaria; o callback seria executado quando o resultado estivesse pronto. As funções e closures do JavaScript tornavam natural associar a continuação à operação. Isso mudou o que o programador do servidor precisava expressar: o código especificava *o que fazer quando o resultado chegasse* em vez de manter uma pilha de execução ocupada durante a espera. [3]

## Como o runtime de 2009 dividia o trabalho

Dahl combinou o mecanismo V8 do Google com o `libev`, uma biblioteca de event loop, e o `libeio`, um pool de threads para I/O de arquivos. O anúncio público inicial mencionava os três. Na apresentação de novembro, Dahl também descreveu um parser HTTP, uma camada para sockets de streaming construída sobre o `libev` e um resolvedor DNS não bloqueante. Os componentes tinham funções diferentes: o V8 executava o JavaScript; o event loop observava tarefas como sockets prontos; e operações que podiam bloquear eram tratadas fora da thread principal de JavaScript, com a conclusão enviada de volta a ela. [2] [3]

Imagine um servidor que mantém uma resposta HTTP aberta até ter uma atualização. Quando não há bytes prontos, seu handler pode devolver o controle ao loop. O runtime pode então atender a outro socket, timer ou operação concluída. Quando a atualização chega, um callback continua a primeira resposta. Dahl demonstrou uma resposta HTTP em streaming na qual um timer enviava mais dados depois do início da resposta. Na discussão de maio sobre o Node, ele também citou aplicações com long-polling, com muitas requisições abertas esperando um evento, como motivação para o projeto. [3] [2]

O termo *não bloqueante* exige cuidado aqui. A API JavaScript do Node podia evitar que a thread principal esperasse a leitura de um arquivo, mas o runtime original usava worker threads para realizar chamadas bloqueantes ou potencialmente bloqueantes. Não tornava discos nem chamadas do sistema intrinsecamente assíncronos. Essa divisão fazia parte do design: o slide da arquitetura de Dahl mostrava o pool de threads do `libeio` e descrevia como o trabalho concluído retornava à thread principal. Descrições posteriores do Node usam `libuv`; projetar esse componente mais recente sobre a implementação de 2009 esconderia o que Dahl realmente construiu. [2] [3] [4]

## O que o C10k ainda exigia da aplicação

Um event loop reduz a necessidade de uma thread por conexão ociosa, mas não torna toda carga de trabalho barata. Um socket ainda consome um descritor de arquivo e buffers; seu tráfego ainda consome largura de banda. Se produtores escrevem mais rápido do que os clientes conseguem ler, os dados podem se acumular na memória a menos que a aplicação respeite a contrapressão. A documentação de streams do Node orienta os produtores a esperar por um evento `drain` quando o buffer de um stream enche. A discussão de Kegel tratava limites do sistema operacional e estratégia de I/O como partes do problema C10k, ao lado do design da aplicação. Por isso, contar conexões abertas não basta para demonstrar que um serviço é rápido ou confiável sob carga. [1] [6]

O anúncio e a apresentação de Dahl de 2009 defendem servidores altamente concorrentes; nenhum dos dois demonstra que a primeira versão do Node passou em um teste de produção com dez mil clientes. O C10k descreve a pressão de engenharia que seu design enfrentava, não um resultado de desempenho comprovado por essas fontes. [2] [3]

O loop principal também executa callbacks JavaScript um por vez. Um callback que faz cálculos prolongados atrasa todos os demais clientes atribuídos a esse loop. Uma operação assíncrona de arquivo pode liberar o loop enquanto espera, mas um número suficiente dessas operações pode formar uma fila atrás de um pool limitado de workers. As orientações posteriores do próprio Node explicitaram a condição: o modelo funciona bem quando a participação de cada cliente no event loop é breve. Um driver de banco de dados bloqueante contrariaria o mesmo objetivo. Os slides de Dahl de 2009 incluíam a falta de suporte assíncrono em bibliotecas comuns de banco de dados entre as barreiras que ele ainda precisava enfrentar. [3] [5]

Havia também um custo no modelo de programação. Callbacks tornavam a espera visível e ajudavam a impor a arquitetura, mas coordenar muitas operações dependentes e seus erros podia ficar difícil. Em 2009, um participante da discussão sobre o anúncio de Dahl defendeu o uso de promises; Dahl preferiu uma interface mais simples de callbacks sobre a qual promises poderiam ser construídas. Em uma retrospectiva de 2018, ele lamentou ter removido o suporte inicial a promises. Essa avaliação posterior não invalida a percepção original sobre concorrência. Mostra que uma arquitetura de I/O pode resolver um problema de recursos do servidor e deixar outro problema na forma de organizar o trabalho assíncrono. [2] [4]

A contribuição do Node em 2009 foi, portanto, uma resposta prática a parte do C10k: manter um grande número de conexões prontas sem reservar uma thread do sistema operacional para cada uma que estivesse esperando. Dahl reuniu técnicas existentes em um runtime e em um contrato voltado à aplicação, demonstrando que JavaScript podia ser usado para escrever o próprio servidor. Se um serviço específico conseguiria sustentar dez mil conexões úteis ainda dependia de suas bibliotecas, callbacks, limites de recursos e carga de trabalho. [1] [2] [3] [5]



## Referências

1. Dan Kegel. [O problema C10K](https://kegel.com/c10k.html).
2. Ryan Dahl. 31 de maio de 2009. [New server-side js project: Node](https://groups.google.com/g/commonjs/c/tFO0rDFYAmg/m/0kDHteaMRB8J).
3. Ryan Dahl. 8 de novembro de 2009. [Apresentação do Node.js na JSConf EU](https://tinyclouds.org/jsconf.pdf).
4. Ryan Dahl. Junho de 2018. [Design Mistakes in Node](https://tinyclouds.org/jsconf2018.pdf).
5. Projeto Node.js. [Não bloqueie o event loop (nem o pool de workers)](https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop).
6. Projeto Node.js. [Documentação de streams do Node.js v16.20.2](https://nodejs.org/download/release/latest-v16.x/docs/api/stream.html).
