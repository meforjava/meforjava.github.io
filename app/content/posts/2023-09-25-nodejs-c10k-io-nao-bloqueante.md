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

Uma conexão aberta nem sempre está fazendo trabalho. Ela pode esperar dados de um cliente, uma resposta do banco ou um evento para enviar ao navegador. [Dan Kegel chamou de C10k](https://kegel.com/c10k.html) o desafio de manter dez mil clientes simultâneos nessas condições. O número dizia respeito a **conexões**, não a dez mil requisições concluídas por segundo.

Ryan Dahl apresentou o Node.js em 2009 como uma resposta prática a esse tipo de espera. Em seu [anúncio inicial](https://groups.google.com/g/commonjs/c/tFO0rDFYAmg/m/0kDHteaMRB8J), descreveu interfaces orientadas a eventos para TCP, HTTP, timers e I/O de arquivos. O objetivo era deixar um servidor tratar outros clientes enquanto uma operação ainda não tinha resultado. Node não inventou o event loop nem eliminou threads. Transformou a disciplina de não bloquear a execução principal em parte do modo normal de escrever serviços de rede em JavaScript.

## A espera era o problema de escala

Em um servidor bloqueante simples, uma requisição ocupa um contexto de execução enquanto aguarda disco ou rede. Muitas requisições esperando ao mesmo tempo podem exigir muitas threads ou processos, com pilhas de memória e custo de agendamento. Essa arquitetura pode ser adequada para certas cargas; torna-se cara quando há um grande número de conexões quase sempre ociosas.

Outros servidores e bibliotecas já usavam eventos. Na [apresentação de Dahl na JSConf EU de 2009](https://tinyclouds.org/jsconf.pdf), NGINX, EventMachine e Twisted apareciam como referências. A pergunta era como levar a abordagem até o código da aplicação. Se uma biblioteca de banco ou uma leitura de arquivo bloqueasse a thread do loop, o servidor inteiro deixaria de atender os outros sockets enquanto esperava.

Dahl propôs que uma chamada de disco, rede ou processo iniciasse a operação e retornasse imediatamente; um callback receberia o resultado depois. As funções de JavaScript permitiam descrever a continuação junto da operação. Em vez de manter uma pilha de execução parada, o programador precisava dizer o que fazer **quando** os dados chegassem.

## O runtime dividia o trabalho

O Node de 2009 combinava V8, a biblioteca de event loop `libev` e o pool de threads `libeio` para I/O de arquivos. V8 executava JavaScript; o loop observava sockets e tarefas prontas; operações potencialmente bloqueantes podiam ocorrer fora da thread principal e devolver a conclusão a ela. Dahl também descreveu um parser HTTP e resolução DNS não bloqueante. Essa arquitetura explica por que “I/O não bloqueante” na API não significava que discos ou chamadas do sistema tivessem se tornado intrinsecamente assíncronos.

Considere um servidor que mantém uma resposta HTTP aberta até surgir uma atualização. Depois de iniciar a resposta, ele devolve o controle ao loop. Outro socket ou timer pode avançar. Quando há novos dados, um callback continua a primeira resposta. Dahl demonstrou streaming HTTP com um timer e citou aplicações de long-polling entre as motivações do projeto. O exemplo ilustra a economia de contextos de execução em espera; não é um benchmark de dez mil clientes em produção.

A implementação mudou depois. A [retrospectiva de Dahl de 2018](https://tinyclouds.org/jsconf2018.pdf) discute decisões posteriores, e descrições atuais costumam mencionar `libuv`. Projetar esse componente sobre a primeira versão apagaria uma distinção histórica: o anúncio de 2009 citava `libev` e `libeio`.

## O trabalho que continuava difícil

Um event loop reduz a necessidade de uma thread por conexão ociosa, mas não torna sockets gratuitos. Cada conexão ainda usa descritores e buffers. Se o produtor escreve mais rápido do que o cliente lê, os dados podem se acumular; a [documentação de streams do Node v16](https://nodejs.org/download/release/latest-v16.x/docs/api/stream.html) orienta respeitar a contrapressão e aguardar `drain` quando necessário. Contar conexões abertas, sem medir vazão, memória e latência, não demonstra que um serviço está saudável.

O loop principal também executa callbacks JavaScript um por vez. Um cálculo longo bloqueia o progresso dos demais clientes nesse loop. Operações enviadas a um pool limitado de workers podem formar fila. As [orientações do Node sobre o event loop e o pool](https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop) deixam clara a condição: cada cliente precisa ocupar pouco tempo do loop. Dahl já apontava bibliotecas bloqueantes de banco de dados como obstáculo em 2009.

Callbacks tornavam a espera explícita, mas coordenar muitos passos dependentes e seus erros podia ser difícil. Em uma discussão do anúncio inicial, um participante sugeriu promises; Dahl preferiu callbacks simples sobre os quais promises poderiam ser construídas. Na retrospectiva de 2018, ele lamentou ter removido o suporte inicial a promises. A arquitetura de I/O resolvia uma pressão de recursos do servidor e deixava em aberto a ergonomia do trabalho assíncrono.

O mérito do Node em 2009 foi tornar viável escrever um servidor JavaScript que não reserva uma thread à espera para cada cliente. Se uma aplicação específica sustentaria dez mil conexões úteis continuava a depender de seus callbacks, bibliotecas, limites do sistema e padrão de tráfego. O C10k foi a pressão que orientou o design, não um resultado de desempenho demonstrado pelo anúncio.
