---
title: "Como o modelo de propriedade do Rust surgiu antes da versão 1.0"
date: "2025-05-06"
abstract: "O projeto pessoal iniciado por Graydon Hoare em 2006 se tornou uma linguagem de sistemas construída em equipe ao mudar de compilador e abandonar mecanismos de memória integrados. Propriedade e empréstimo se tornaram a regra comum que viabilizou o Rust 1.0."
excerpt: "Um elevador quebrado faz parte da história de origem do Rust, mas a linguagem lançada em 2015 nasceu de anos de experimentos com compiladores, modelos de ponteiros abandonados e uma escolha difícil sobre o que o verificador de tipos deveria comprovar."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

*Nota do editor (dezembro de 2026): esta versão usa dois relatos de Graydon Hoare publicados depois da data original do artigo, 6 de maio de 2025: [um ensaio sobre dez anos de Rust estável](https://rustfoundation.org/media/10-years-of-stable-rust-an-infrastructure-story/) e [um relato dos compiladores de bootstrap](https://gist.github.com/graydon/d86b6cbe55e45218fc58cd8aee03c31d). A data de publicação foi mantida.*

Graydon Hoare começou o projeto que se tornaria Rust em 2006 e admitiu que um elevador quebrado o havia frustrado. Ele também alertou contra transformar o episódio na explicação da linguagem. Seu primeiro compilador mal verificava tipos, gerava código lento e rodava em poucas máquinas. A linguagem lançada em 2015 resultou de mudanças de equipe, compilador e modelo de memória. A parte interessante da história é como **propriedade e empréstimo** se tornaram uma regra comum no lugar de vários mecanismos especiais.

## Um protótipo precisava virar ferramenta de equipe

De 2006 a 2009, Rust era um experimento pessoal. O [arquivo da pré-história do projeto](https://github.com/graydon/rust-prehistory) registra tentativas, revisões e pausas. A Mozilla começou a financiar o trabalho em 2009, depois de um protótipo promissor. Não faz sentido atribuir a esse compilador inicial todas as garantias de memória que o Rust adquiriria anos mais tarde.

O primeiro compilador de bootstrap era escrito em OCaml e gerava código x86. Depois, a equipe escreveu `rustc` em Rust, usando LLVM para gerar código. O compilador OCaml construiu o primeiro `rustc`; compilações posteriores permitiram que o novo compilador compilasse a si próprio. Essa troca trouxe um backend maduro e mais alvos, mas o bootstrap ficou trabalhoso: Hoare recorda execuções que levavam horas em 2011.

Em uma [entrevista de 2012](https://www.infoq.com/news/2012/08/interview-rust/), Hoare associou o apoio da Mozilla ao Servo, um mecanismo de navegador que precisava de uma base mais segura e concorrente. Servo forneceu código real para testar a linguagem; escrever o compilador em Rust exercitou suas próprias regras. Hoare deixou o projeto antes da versão 1.0. O resultado não foi obra de uma pessoa só: pesquisadores, colegas da Mozilla e voluntários transformaram o experimento em uma linguagem utilizável.

## O Rust inicial tinha vários caminhos para guardar dados

O modelo de memória não nasceu pronto nem excluía gerenciamento automático. Versões iniciais distinguiam `~T`, um valor de propriedade exclusiva que podia ser movido; `@T`, uma alocação compartilhável gerenciada; e `&T`, uma referência temporária. O plano para `@T` incluía coleta de lixo local à tarefa, mas a implementação usava contagem de referências. O compilador inseria atualizações dessa contagem quando valores eram copiados ou substituídos. A conveniência vinha acompanhada de regras e trabalho próprios.

O empréstimo ofereceu uma ponte entre esses caminhos. [Niko Matsakis explicou em 2012](https://smallcultfollowing.com/babysteps/blog/2012/04/25/references/) que uma referência podia apontar temporariamente para uma alocação exclusiva, gerenciada ou na pilha sem se tornar proprietária. O compilador precisava provar que o objeto viveria durante todo o empréstimo. Também não podia permitir que um valor exclusivo fosse movido enquanto alguém ainda o usava por referência. Tempos de vida simbólicos davam forma verificável a esse contrato.

Isso exigia mais do programador. O Rust de 2012 distinguia estaticamente categorias de memória e ponteiros, obtendo controle sobre segurança e desempenho ao preço de tornar essas diferenças explícitas. Também exigia mais do compilador, que precisava manter coerentes os diversos mecanismos especiais.

## Propriedade virou o princípio organizador

No [roteiro para Rust 1.0](https://blog.rust-lang.org/2014/09/15/Rust-1.0/), Matsakis descreveu propriedade e empréstimo como conceitos centrais. Se o compilador conseguia verificar quem possuía um valor e por quanto tempo referências podiam acessá-lo, políticas de armazenamento e concorrência podiam passar para bibliotecas. A mudança reduzia os casos especiais que a própria linguagem precisava conhecer.

As [notas das versões 0.9 e 0.11](https://github.com/rust-lang/rust-wiki-backup/blob/master/Doc-detailed-release-notes.md) mostram a transição: `@` tornou-se obsoleto, e `~` e `@` foram substituídos por tipos de biblioteca, como `Box`, além de um `Gc` experimental. Uma [RFC de 2014](https://rust-lang.github.io/rfcs/0256-remove-refcounting-gc-of-t.html) propôs remover esse `Gc` com contagem de referências e seu suporte no compilador. Isso não demonstrava que coleta de lixo jamais seria útil; retirava uma implementação integrada que complicava a linguagem e podia sugerir uma garantia que ela não oferecia. O [anúncio do Rust 1.0](https://blog.rust-lang.org/2015/05/15/Rust-1.0/) confirmou uma linguagem que não exigia coletor de lixo.

A regra resultante é compacta, embora exigente: um valor tem um proprietário; movê-lo transfere a responsabilidade; referências compartilhadas `&T` permitem leitura, enquanto `&mut T` exige acesso exclusivo durante o empréstimo. Ao fim do escopo, um valor ainda possuído é destruído. O compilador rejeita referências que poderiam durar mais que o valor e acessos conflitantes que poderiam invalidá-las. Em Rust seguro, isso impede classes conhecidas de uso após liberação de memória sem percorrer todos os objetos com um coletor.

O princípio alcança a concorrência. Um canal pode mover a propriedade de uma mensagem para outro worker; um lock pode entregar acesso por meio de um guard válido enquanto o lock está mantido. Canal e lock ainda fazem trabalho em tempo de execução. A [discussão do Rust sobre concorrência](https://blog.rust-lang.org/2015/04/10/Fearless-Concurrency/) mostra o que o sistema de tipos acrescenta: disciplina de acesso verificável. Ele não elimina deadlocks, erros lógicos nem as obrigações do código `unsafe`.

## A estabilidade fixou o contrato, não o verificador final

O Rust 1.0 oferecia uma garantia importante, mas o verificador de empréstimos precisava rejeitar programas cuja segurança não conseguia demonstrar, inclusive alguns que poderiam ser seguros. Hoare observou depois que aquela versão ainda não possuía a representação intermediária usada em melhorias posteriores, como tempos de vida não lexicais. A estabilidade de 2015 fez das regras um contrato sobre o qual terceiros podiam construir, sem encerrar a evolução das análises do compilador.

A história do elevador é memorável; a engenharia decisiva foi outra. Uma equipe trocou um conjunto de caminhos de memória integrados por uma disciplina de propriedade expressiva para referências temporárias, destruição determinística e bibliotecas de concorrência. Hoare iniciou a experiência. O projeto Rust tornou a regra suficientemente prática e estável para que outros engenheiros pudessem depender dela.
