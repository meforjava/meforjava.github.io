---
title: "Guillermo Rauch e o problema dos navegadores por trás do Socket.IO"
date: "2021-03-16"
excerpt: "O Socket.IO nasceu da tentativa de Guillermo Rauch de permitir que um servidor Node.js enviasse atualizações a navegadores que não conseguiam usar o mesmo meio de transporte de forma confiável. Sua história mostra por que uma interface de aplicação consistente exigia mais do que uma conexão WebSocket — e por que reconectar é diferente de recuperar eventos perdidos."
category: "engineering"
type: "profile"
professional_name: "Guillermo Rauch"
professional_headline: "Como Rauch transformou falhas nos meios de transporte dos navegadores em um problema de design no nível da aplicação."
author: "Tech Chain Editorial"
draft: false
---

Em 2010, enviar uma atualização de um servidor Node.js ao navegador parecia uma tarefa simples até a conexão atravessar um proxy corporativo ou chegar a uma versão antiga do Internet Explorer. No [anúncio do Socket.IO 0.6](https://groups.google.com/g/socket_io/c/eI81lLmxaJk), Guillermo Rauch descreveu polling com JSONP, detecção de desconexões e uma tentativa de outro transporte quando o primeiro falhava. Chegou a citar uma conexão WebSocket baseada em Flash bloqueada por um proxy. A biblioteca nasceu desse trabalho de compatibilidade, não apenas do desejo de ter uma API de eventos agradável.

Rauch [contou em uma apresentação de 2012](https://speakerdeck.com/rauchg/the-rise-of-server-side-javascript) que havia lançado o projeto no início de 2010, pouco depois da chegada do Node.js. Queria que o servidor pudesse enviar dados ao cliente sem obrigar cada aplicação a resolver as diferenças entre navegadores. O retorno de outros desenvolvedores, inclusive Ryan Dahl, ajudou a ampliar a ideia inicial, próxima da API WebSocket. A contribuição foi colocar uma interface de mensagens relativamente estável sobre conexões que nem sempre eram estáveis.

## A conexão precisava funcionar fora do laboratório

WebSocket oferecia uma conexão bidirecional persistente, mas o protocolo só seria formalizado na [RFC 6455](https://www.rfc-editor.org/info/rfc6455/) em dezembro de 2011. Mesmo quando o navegador tinha a API, um intermediário na rede podia impedir a conexão. O Socket.IO 0.6 tentava outro caminho depois de um timeout. Essa escolha aumentava a chance de conexão, mas também podia fazer o usuário esperar pela falha do primeiro transporte.

Um desses caminhos era o HTTP long-polling: o cliente abre uma requisição, o servidor responde quando há dados ou quando o prazo expira, e o cliente abre outra. Funciona sem WebSocket, à custa de requisições repetidas e de um estado de sessão que precisa sobreviver entre elas. A versão 0.6 também passou a servir o cliente JavaScript a partir do servidor Node, diminuindo o risco de incompatibilidade entre as duas pontas. Eram soluções para um ecossistema fragmentado, não propriedades do protocolo WebSocket.

A abstração exposta à aplicação ia além da conexão. Rauch comparou o Socket.IO a um *EventEmitter* para a web: cliente e servidor trocavam eventos com nomes do domínio da aplicação, enquanto a biblioteca cuidava do transporte. A versão 0.6 já codificava objetos em JSON; o [lançamento do Socket.IO 1.0](https://socket.io/blog/introducing-socket-io-1-0) acrescentou suporte a dados binários nos payloads. A API escondia parte da variabilidade da rede, mas não eliminava seus custos.

## Primeiro conectar, depois melhorar o transporte

No Socket.IO 1.0, anunciado em maio de 2014, a ordem mudou. Em vez de começar pelo transporte preferido e aguardar sua falha, o cliente estabelecia uma conexão por HTTP polling e tentava migrar para WebSocket depois. Se a migração não funcionasse, o caminho inicial continuava disponível. A mudança evitava que uma tentativa malsucedida de WebSocket atrasasse a primeira conexão útil.

A reformulação também deu ao Engine.IO a responsabilidade por estabelecer conexões, trocar transportes e detectar desconexões. O Socket.IO passou a concentrar a interface de eventos. Rauch apresentou essa separação como uma maneira de isolar e testar o código que conhecia as diferenças entre navegadores. Ela não fazia parte da primeira versão; surgiu da experiência com suas falhas.

O fallback tem consequências para a operação. Quando há vários servidores e o transporte usa HTTP long-polling, as requisições de uma sessão precisam voltar ao mesmo servidor. A [documentação sobre múltiplos nós](https://socket.io/docs/v3/using-multiple-nodes/) descreve essa afinidade; um adaptador pode distribuir eventos entre servidores, mas não substitui o encaminhamento da sessão. Sem ele, a próxima requisição pode chegar a um processo que não conhece aquele cliente. A decisão que facilita a conexão no navegador também condiciona a configuração do balanceador.

## O que permanece responsabilidade da aplicação

Usar WebSocket como transporte não torna o Socket.IO interoperável com qualquer cliente WebSocket. A [documentação do projeto](https://socket.io/docs/v4/) explica que há pacotes e regras de conexão próprios. Quem precisa conversar com clientes que implementam somente a RFC 6455 deve considerar essa diferença antes de escolher a biblioteca.

Também há uma diferença entre **reconectar** e **recuperar eventos**. Segundo as [garantias de entrega do Socket.IO](https://socket.io/docs/v4/delivery-guarantees/), eventos entregues mantêm a ordem, inclusive durante uma migração de transporte, mas a entrega padrão é *no máximo uma vez*. O servidor não guarda automaticamente o que um cliente perdeu enquanto estava desconectado. Se uma atualização não pode desaparecer, a aplicação precisa de armazenamento durável e de um modo de retomar a partir do último evento recebido.

A trajetória de Rauch mostra duas camadas do mesmo problema. O Socket.IO tornou viável uma interface comum para navegadores e redes desiguais; a mudança de estratégia em 2014 reduziu o tempo para obter uma conexão funcional. A aplicação, porém, ainda precisa decidir o que fazer quando a conexão cai, qual evento deve sobreviver e como entregá-lo novamente.
