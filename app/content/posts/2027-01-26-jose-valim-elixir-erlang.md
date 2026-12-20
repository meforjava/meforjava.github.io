---
title: "Como José Valim construiu o Elixir sobre as bases do Erlang"
date: "2027-01-26"
excerpt: "A manutenção do Ruby on Rails levou José Valim a estudar como o Erlang lidava com concorrência e falhas. Uma reformulação inicial do Elixir mostra como ele tornou esse modelo acessível por meio de uma nova linguagem sem abrir mão do runtime e de suas bibliotecas."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

O primeiro Elixir já rodava sobre a máquina virtual do Erlang, mas José Valim encontrou um problema ao usá-lo em 2011: precisava escrever uma camada de adaptação para cada módulo Erlang que quisesse chamar. A nova linguagem herdava o runtime sem aproveitar facilmente suas bibliotecas. Nas [notas do Elixir 0.5.0](https://elixir-lang.org/blog/2012/05/25/elixir-v0-5-0-released/), Valim explicou por que reescreveu o protótipo. Se cada biblioteca exigisse uma tradução, o Elixir estaria sempre tentando alcançar o Erlang.

Essa escolha define o projeto melhor do que uma simples comparação de sintaxe. Valim queria facilitar a construção de software concorrente sem recriar a máquina virtual, a recuperação de falhas e o ecossistema que já funcionavam no Erlang.

## O problema que ele conhecia no Rails

Em [entrevista sobre a criação do Elixir](https://semaphore.io/blog/elixir-creator-jose-valim), Valim recordou bugs de concorrência enquanto trabalhava para tornar o Rails seguro entre threads. Picos de requisições revelavam falhas difíceis de reproduzir porque dependiam de quais operações ocorriam ao mesmo tempo. Imutabilidade era atraente: duas partes do programa não podem sobrescrever o mesmo valor imutável.

O Erlang oferecia uma resposta para além de um tipo de dado. Sua máquina virtual, BEAM, agenda processos leves que trocam mensagens. O [trabalho de Joe Armstrong sobre sistemas confiáveis](https://erlang.org/download/armstrong_thesis_2003.pdf) descreve a motivação nas telecomunicações: continuar prestando serviço mesmo quando parte do software falha. O OTP organiza processos em árvores de supervisão; um [Supervisor](https://elixir.hexdocs.pm/1.18.4/Supervisor.html) pode reiniciar um worker conforme uma política definida.

Isso não restaura automaticamente todo estado. Em um serviço **hipotético** com um processo por cliente conectado, um supervisor pode substituir a sessão que falhou. Dados mantidos apenas no processo encerrado se perdem; reinícios demais podem fazer o supervisor escalar a falha a outro nível. O framework fornece o mecanismo e o lugar da decisão, não uma política universal de recuperação.

## Uma linguagem nova, uma plataforma existente

Programar diretamente em Erlang teria oferecido a mesma BEAM. Valim buscava outra experiência para construir e estender bibliotecas e ferramentas do dia a dia. Após deixar o protótipo inicial de lado, reformulou a linguagem, com ajuda de Yehuda Katz em 2011. A Plataformatec, da qual era cofundador, [apoiou o projeto em 2012](https://blog.plataformatec.com.br/2015/01/introducing-elixir-radar-the-weekly-email-newsletter-about-elixir/). Ele [descreveu essas influências](https://evrone.com/blog/jose-valim-interview) ao falar sobre o design do Elixir.

A reformulação permitiu [chamar bibliotecas Erlang diretamente](https://elixir.hexdocs.pm/1.18.4/erlang-libraries.html). `:queue.in(item, queue)`, por exemplo, usa uma função de fila da biblioteca padrão Erlang. O ganho é imediato: projetos Elixir não precisam esperar por uma reimplementação de cada módulo. O custo é que desenvolvedores também precisam conhecer convenções e documentação de Erlang em algumas fronteiras.

O Elixir acrescentou mecanismos próprios onde havia espaço para isso. [Protocolos](https://elixir.hexdocs.pm/1.18.4/protocols.html) permitem que uma biblioteca defina uma operação implementável por novos tipos; uma coleção que implementa `Enumerable` pode usar funções já aplicadas a listas. [Macros](https://elixir.hexdocs.pm/1.18.4/macros.html) permitem transformar uma representação estruturada do código durante a compilação. A primeira escolha amplia a extensão de bibliotecas; a segunda permite sintaxes especializadas, mas pode exigir que o leitor entenda a transformação por trás delas.

Quando o [Elixir 1.0 chegou em setembro de 2014](https://elixir-lang.org/blog/2014/09/18/elixir-v1-0-0-released/), incluía Mix para projetos e dependências, ExUnit para testes e IEx para trabalho interativo. O anúncio creditou 189 colaboradores. A adoção da linguagem dependia também dessas rotinas, não apenas da promessa da BEAM.

## O runtime não resolve sozinho o desenho do trabalho

O Discord oferece um exemplo de como o modelo ajuda e onde sua fronteira aparece. Em um [relato de 2017](https://discord.com/blog/how-discord-scaled-elixir-to-5-000-000-concurrent-users), a empresa descreveu processos separados para sessões de usuários e para comunidades, chamadas guilds. O processo da guild encaminhava eventos aos clientes conectados. Com guilds grandes, um único processo passou a acumular o trabalho de entregar a atualização a milhares de destinatários. A BEAM podia executar muitas guilds em paralelo; não dividia automaticamente o trabalho dentro de uma guild.

Criar um remetente independente para cada mensagem podia alterar a ordem vista por um cliente. O Discord agrupou destinatários por nó e distribuiu a entrega entre workers, mantendo cada destinatário no mesmo worker. O limite “uma guild, um processo” continuou útil para o estado; a entrega exigiu outra política de paralelismo e ordenação.

Algumas melhorias retornaram à camada compartilhada. Valim foi coautor da [EEP 48](https://www.erlang.org/eeps/eep-0048), proposta para armazenar documentação de APIs em um formato comum a linguagens da BEAM, adotado pelo Erlang/OTP 24. Ferramentas de Elixir e Erlang puderam se beneficiar de uma capacidade colocada onde ambas se encontravam.

Valim mudou a experiência de programar sem reconstruir o mecanismo que agenda processos e organiza falhas. O protótipo abandonado mostrou o preço de esconder o Erlang atrás de adaptadores; o Elixir que chegou a 1.0 deu acesso direto a esse legado e espaço a novas ferramentas. O runtime oferece boas unidades de isolamento. As aplicações ainda decidem que estado conservar, que trabalho paralelizar e que ordem preservar.
