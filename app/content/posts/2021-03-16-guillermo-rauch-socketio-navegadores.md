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

*A primeira biblioteca de tempo real de Rauch deu aos desenvolvedores uma forma única de trocar eventos com navegadores que tinham capacidades de rede diferentes. Tornar essa interface confiável exigiu vários outros anos de trabalho de engenharia.*

Em novembro de 2010, Guillermo Rauch anunciou o Socket.IO 0.6 com uma lista de correções que parecia um mapa das desigualdades da infraestrutura da web: polling com JSONP para uso entre domínios no Internet Explorer 6 e 7, detecção de desconexão em ambos os lados e um timeout que permitia ao cliente tentar outro meio de transporte quando a primeira opção falhava. Ele deu um exemplo concreto: uma conexão WebSocket baseada em Flash bloqueada por um proxy corporativo. Não eram detalhes secundários de compatibilidade. Para um servidor que tentava enviar uma atualização ao navegador, uma conexão que só funcionasse em condições favoráveis não oferecia uma interface de aplicação confiável. [1]

Rauch escreveu mais tarde que criou a primeira versão do Socket.IO pouco depois do surgimento do Node.js porque queria uma maneira mais simples de enviar dados do servidor ao cliente. Em uma palestra de 2012, situou o lançamento no início de 2010. Seu modelo inicial se parecia com a API WebSocket que começava a surgir, mas o retorno recebido, inclusive do criador do Node, Ryan Dahl, levou o projeto além de um único meio de transporte. A contribuição de engenharia foi permitir que o código da aplicação cuidasse de mensagens e eventos enquanto a biblioteca lidava com as diferentes formas de transportá-los até os navegadores. [2] [3]

## Uma interface comum sobre caminhos incompatíveis

O WebSocket prometia uma conexão bidirecional pela qual navegador e servidor poderiam trocar mensagens sem abrir uma nova requisição HTTP para cada atualização. Em 2010, o protocolo ainda estava em processo de padronização; a IETF publicou a RFC 6455 em dezembro de 2011. O suporte do navegador à API WebSocket também não garantia que uma conexão específica sobreviveria à rede entre cliente e servidor. A versão 0.6 de Rauch tratou das duas incertezas ao oferecer outros meios de transporte e tentar outro quando uma conexão atingia o timeout. [1] [4]

Esse mecanismo de fallback tinha um custo prático. No HTTP long-polling, uma requisição fica aberta até o servidor ter dados ou até expirar; então o cliente inicia outra. Isso permite entregar uma atualização a um navegador incapaz de estabelecer uma conexão WebSocket, mas gera requisições HTTP repetidas e exige que o servidor acompanhe a sessão do cliente entre elas. O Socket.IO incorporou esses mecanismos à biblioteca, em vez de deixá-los a cargo de cada aplicação. Na versão de novembro, o servidor Node também passou a servir o cliente correspondente para o navegador, reduzindo mais uma possibilidade de divergência de protocolo entre as duas pontas. [1] [5]

A descrição de Rauch do Socket.IO como um *EventEmitter* para a web resume a outra metade do design. Um navegador e um servidor Node podiam trocar eventos nomeados da aplicação em vez de tratar cada frame recebido como uma mensagem indiferenciada. A codificação automática em JSON na versão 0.6 simplificou o envio de objetos JavaScript; a versão de 2014 ampliou o modelo para dados binários dentro dos payloads dos eventos. Essas funcionalidades fizeram do Socket.IO mais do que uma maneira de escolher um meio de transporte de rede. Elas deram aos desenvolvedores um vocabulário comum para o que suas aplicações enviavam. [1] [3]

## A falha que mudou a estratégia de conexão

A abordagem original tentava o meio de transporte preferido e recorria a outro depois de uma falha. Nessa ordem, o usuário podia esperar um timeout antes que a aplicação tivesse uma conexão funcional. No Socket.IO 1.0, lançado em maio de 2014, Rauch descreveu outra sequência: estabelecer primeiro uma conexão por HTTP polling e depois tentar migrar para WebSocket. Uma tentativa de migração malsucedida deixava de atrasar o primeiro caminho funcional. A mudança reflete uma lição de operar em navegadores e redes reais: detectar a existência de uma API é menos útil do que confirmar que a conexão de fato funciona. [3]

O trabalho na versão 1.0 também separou o gerenciamento dos meios de transporte no Engine.IO. O Socket.IO pôde se concentrar nos eventos da aplicação, enquanto o Engine.IO passou a cuidar do estabelecimento da conexão, das mudanças de transporte e da detecção de desconexões. Rauch apresentou essa separação como uma forma de reduzir o código que precisava conhecer comportamentos específicos dos navegadores e de testar esse comportamento isoladamente. Foi uma reformulação substancial, e não uma funcionalidade que já existia na versão de 2010. [3]

A abstração não eliminou o impacto do transporte para quem opera o sistema. Segundo o anúncio da versão 1.0, implantações com HTTP long-polling distribuídas entre vários servidores precisavam encaminhar as requisições de uma mesma sessão ao mesmo servidor; um adaptador podia distribuir as mensagens enviadas a vários clientes entre os servidores. Sem esse encaminhamento, um servidor poderia receber uma requisição de polling de um cliente conhecido apenas por outro. O mesmo fallback que ampliava a capacidade de conexão, portanto, impunha uma restrição à implantação. [3] [5]

## O que uma conexão pode garantir

A interface de aplicação do Socket.IO é diferente do protocolo WebSocket. Um cliente WebSocket puro não consegue se comunicar com um servidor Socket.IO só porque esse servidor usa WebSocket por baixo: o Socket.IO acrescenta seus próprios pacotes e regras de conexão. Essa diferença importa quando uma equipe precisa de interoperabilidade com clientes que implementam apenas o protocolo WebSocket padrão. [6]

A reconexão automática tampouco significa que todos os eventos sobrevivam a uma interrupção. A documentação atual do Socket.IO afirma que os eventos mantêm sua ordem quando entregues, inclusive durante uma migração de transporte, mas, por padrão, a entrega ocorre *no máximo uma vez*. O servidor não armazena automaticamente eventos para um cliente desconectado. Uma aplicação que não pode perder uma atualização precisa de seu próprio registro durável de eventos e de uma forma de retomar a partir do último evento recebido pelo cliente. A reconexão restabelece o canal; ela não reconstitui tudo o que aconteceu enquanto o canal esteve indisponível. [7]

Rauch começou com o problema de enviar dados do Node.js a um navegador. Sua decisão de design mais duradoura foi definir o que a aplicação deveria enxergar enquanto as capacidades dos navegadores e os caminhos de rede mudavam por baixo dela. A versão de 2010 mostra quanto trabalho de compatibilidade isso exigiu; a reformulação de 2014 mostra que até a ordem das tentativas de conexão pode determinar se a interface parece confiável. O limite desse trabalho também ensina algo: o Socket.IO pode gerenciar uma conexão e seus eventos, mas a aplicação ainda precisa decidir quais eventos perdidos importam e como recuperá-los.

## Referências

1. Guillermo Rauch. [Socket.IO and Socket.IO-node 0.6 released](https://groups.google.com/g/socket_io/c/eI81lLmxaJk). Socket.IO Google Group, 1º de novembro de 2010.
2. Guillermo Rauch. [The rise of server-side JavaScript](https://speakerdeck.com/rauchg/the-rise-of-server-side-javascript). Apresentação, 10 de junho de 2012.
3. Guillermo Rauch. [Introducing Socket.IO 1.0](https://socket.io/blog/introducing-socket-io-1-0). Socket.IO, 28 de maio de 2014.
4. Ian Fette e Alexey Melnikov. [RFC 6455: The WebSocket Protocol](https://www.rfc-editor.org/info/rfc6455/). Internet Engineering Task Force, dezembro de 2011.
5. Projeto Socket.IO. [Using multiple nodes](https://socket.io/docs/v3/using-multiple-nodes/). Documentação do Socket.IO.
6. Projeto Socket.IO. [Introduction: What Socket.IO is not](https://socket.io/docs/v4/). Documentação do Socket.IO.
7. Projeto Socket.IO. [Delivery guarantees](https://socket.io/docs/v4/delivery-guarantees/). Documentação do Socket.IO.
