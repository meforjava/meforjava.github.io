---
title: "Como José Valim construiu o Elixir sobre as bases do Erlang"
date: "2027-01-26"
excerpt: "A manutenção do Ruby on Rails levou José Valim a estudar como o Erlang lidava com concorrência e falhas. Uma reformulação inicial do Elixir mostra como ele tornou esse modelo acessível por meio de uma nova linguagem sem abrir mão do runtime e de suas bibliotecas."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

*Um protótipo inicial obrigou Valim a decidir quais partes de uma plataforma de programação uma nova linguagem deveria mudar.*

Em abril de 2011, José Valim já tinha uma versão do Elixir que podia usar em seus próprios projetos. Ao utilizá-la, encontrou um problema. Cada módulo Erlang que queria chamar exigia uma camada de adaptação em Elixir. Erlang e Elixir já rodavam na mesma máquina virtual, mas o acesso às bibliotecas Erlang dependia de alguém escrever e manter adaptadores. Como Valim resumiu nas notas de lançamento de maio de 2012, “estaríamos sempre tentando alcançar o Erlang”. Àquela altura, ele já havia reescrito a linguagem. [1]

A reformulação respondeu a uma pergunta que acompanhava Valim desde seu trabalho no Ruby on Rails. Quanto de uma plataforma de programação deveria mudar para facilitar a criação de software concorrente? Ele escolheu preservar as partes do Erlang que determinavam como o trabalho é executado e como as falhas se propagam. Concentrou as mudanças do Elixir na forma como os desenvolvedores expressam, estendem e distribuem esse trabalho. O resultado foi uma linguagem com espaço para desenvolver suas próprias bibliotecas e ferramentas, aproveitando décadas de trabalho em telecomunicações. [1] [2] [3]

## O que o Rails o levou a procurar

Valim lembra de trabalhar para tornar o Rails seguro entre threads e de receber relatos de bugs ligados a picos de requisições simultâneas. Esses problemas eram difíceis de reproduzir porque a falha podia depender de quais operações se sobrepunham. À medida que máquinas com vários núcleos se tornaram comuns, aproveitar esses núcleos passou a exigir que se enfrentassem tais problemas de tempo com mais frequência. A imutabilidade o atraiu porque eliminava uma das fontes dessas falhas. Duas threads não conseguem sobrescrever o mesmo valor imutável. [2]

O Erlang oferecia uma forma de estruturar aplicações inteiras em torno dessa ideia. Seus criadores na Ericsson haviam enfrentado outro problema nas telecomunicações: como um sistema poderia continuar atendendo usuários quando parte do software falhava? Sua resposta colocou processos leves no centro do design. A máquina virtual, conhecida como BEAM, agenda esses processos e pode executar os independentes em paralelo nos núcleos. Em geral, cada processo mantém seu estado consigo e troca mensagens com os demais. O OTP, conjunto de bibliotecas e convenções desenvolvido junto com o Erlang, acrescenta uma maneira de organizar esses processos em árvores de supervisão. Um supervisor pode reiniciar um worker com falha conforme uma política declarada. [3] [4]

Para um desenvolvedor web, a ligação entre concorrência e recuperação era prática. Um serviço hipotético poderia atribuir um processo a cada cliente conectado, permitindo que clientes diferentes avancem independentemente. Se uma sessão falhar, a aplicação pode optar por reiniciar apenas aquele worker. O que o substituto consegue recuperar depende de onde a aplicação manteve o estado da sessão. Tudo o que estava apenas no processo encerrado se perde. Um supervisor também pode encerrar a si próprio quando as falhas ultrapassam seu limite de reinícios, deixando a recuperação para um nível superior, se houver um configurado. O framework dá aos desenvolvedores um lugar para expressar essas decisões. A aplicação ainda precisa tomá-las. [3] [4]

## Criar uma linguagem nova dentro de um sistema existente

Escrever aplicações diretamente em Erlang teria oferecido o mesmo runtime e modelo de supervisão. Valim queria mais flexibilidade para escrever e estender bibliotecas, além de ferramentas que facilitassem o desenvolvimento cotidiano. O protótipo inicial mostrou o custo de buscar esses objetivos colocando uma interface Elixir à frente de cada biblioteca Erlang. Depois de deixar o projeto de lado para estudar outras linguagens, ele definiu a base da reformulação com a ajuda de Yehuda Katz durante uma visita a San Francisco em outubro de 2011. A Plataformatec, consultoria de software da qual Valim foi cofundador, patrocinou o trabalho em 2012. Os primeiros usuários ajudaram a rever decisões de design e sintaxe antes do lançamento de maio. [1] [5] [6]

No design resultante, um desenvolvedor Elixir podia chamar diretamente um módulo Erlang. Por exemplo, `:queue.in(item, queue)` chama a função de inserção em fila da biblioteca padrão do Erlang. Os projetos ganharam acesso às bibliotecas existentes sem esperar por APIs equivalentes em Elixir. Essa escolha também expôs os programadores Elixir às convenções e à documentação do Erlang ao usar essas bibliotecas. [7]

Valim buscou em outros lugares as funcionalidades que queria acrescentar. O Clojure ajudou a inspirar os protocolos do Elixir, que permitem a uma biblioteca especificar uma operação e a outro desenvolvedor implementá-la para um novo tipo de dado. Uma coleção personalizada que implementa `Enumerable`, por exemplo, pode ser percorrida por funções padrão que já funcionam com listas e intervalos. Macros no estilo Lisp atendiam a outra necessidade. Elas permitem que bibliotecas trabalhem com uma representação estruturada do código Elixir durante a compilação, tornando possível uma sintaxe especializada e acrescentando uma camada que os leitores talvez precisem percorrer. A influência do Ruby continuou visível na sintaxe e na atenção de Valim à forma como os programadores usam uma linguagem no dia a dia. [5] [8] [9]

Quando o Elixir 1.0 chegou, em setembro de 2014, trazia Mix para construir projetos e gerenciar dependências, ExUnit para testes e IEx para trabalho interativo. A versão creditava 189 colaboradores. A justificativa para adotar o Elixir se apoiava, em parte, nessas rotinas de engenharia. As equipes podiam adotar outra forma de construir e testar programas sem perder o acesso ao código Erlang existente. [10]

## O que o runtime deixa a cargo dos engenheiros

O uso inicial do Elixir pelo Discord mostra onde essa escolha compensou e onde exigiu mais trabalho. O Discord usava processos separados para as sessões dos usuários conectados e para suas comunidades, chamadas de guilds. Quando ocorria um evento em uma guild, seu processo encaminhava a atualização às sessões conectadas. Em um relato de engenharia de 2017, o cofundador do Discord, Stanislav Vishnevskiy, descreveu como guilds grandes começaram a ficar para trás porque o mesmo processo precisava enviar uma atualização a milhares de destinatários. O runtime podia agendar muitas guilds em paralelo. Uma única guild muito ativa ainda podia acumular trabalho pendente. [11]

Dar a cada atualização seu próprio remetente poderia alterar a ordem em que o cliente via os eventos. O Discord agrupou os destinatários por nó Erlang e delegou a entrega a workers nesses nós, encaminhando cada destinatário sempre ao mesmo worker. Isso retirou do processo da guild o trabalho de distribuição a muitos clientes e preservou a ordem da qual eles dependiam. Um processo por guild forneceu ao Discord um limite útil para estado e execução. Escalar dentro desse limite exigiu outra decisão de design sobre quais tarefas poderiam rodar independentemente. [11]

A escolha de Valim também permitiu que ideias voltassem ao Erlang. Em 2018, ele foi coautor de uma proposta de formato comum para armazenar documentação de APIs entre linguagens da BEAM. O Erlang/OTP a adotou na versão 24, dando às ferramentas uma maneira comum de recuperar a documentação de código escrito em diferentes linguagens. Foi outro exemplo do julgamento de design por trás da reformulação. Colocar uma capacidade na camada compartilhada pode dar à nova linguagem espaço para desenvolver suas próprias ferramentas e torná-las úteis além da linguagem que as motivou. [12]



## Referências

1. José Valim. [Lançamento do Elixir v0.5.0](https://elixir-lang.org/blog/2012/05/25/elixir-v0-5-0-released/). Projeto Elixir, 25 de maio de 2012.
2. Semaphore Uncut. [Elixir’s Creator José Valim on the Development of a New Language](https://semaphore.io/blog/elixir-creator-jose-valim). Episódio 25, transcrição editada de entrevista, acessada em 2 de dezembro de 2026.
3. Joe Armstrong. [Making Reliable Distributed Systems in the Presence of Software Errors](https://erlang.org/download/armstrong_thesis_2003.pdf). Tese de doutorado, Royal Institute of Technology, 2003.
4. Projeto Elixir. [Supervisor](https://elixir.hexdocs.pm/1.18.4/Supervisor.html). Documentação do Elixir 1.18.4.
5. Evrone. [Entrevista com José Valim, criador do Elixir](https://evrone.com/blog/jose-valim-interview). Agosto de 2020.
6. Hugo Baraúna. [Introducing Elixir Radar](https://blog.plataformatec.com.br/2015/01/introducing-elixir-radar-the-weekly-email-newsletter-about-elixir/). Plataformatec, 28 de janeiro de 2015.
7. Projeto Elixir. [Bibliotecas Erlang](https://elixir.hexdocs.pm/1.18.4/erlang-libraries.html). Documentação do Elixir 1.18.4.
8. Projeto Elixir. [Protocolos](https://elixir.hexdocs.pm/1.18.4/protocols.html). Documentação do Elixir 1.18.4.
9. Projeto Elixir. [Macros](https://elixir.hexdocs.pm/1.18.4/macros.html). Documentação do Elixir 1.18.4.
10. José Valim. [Lançamento do Elixir v1.0](https://elixir-lang.org/blog/2014/09/18/elixir-v1-0-0-released/). Projeto Elixir, 18 de setembro de 2014.
11. Stanislav Vishnevskiy. [How Discord Scaled Elixir to 5,000,000 Concurrent Users](https://discord.com/blog/how-discord-scaled-elixir-to-5-000-000-concurrent-users). Discord Engineering, 6 de julho de 2017.
12. José Valim, Eric Bailey e Radek Szymczyszyn. [EEP 48: Documentation storage and format](https://www.erlang.org/eeps/eep-0048). Proposta de aprimoramento do Erlang, 2018. Implementada no OTP 24.
