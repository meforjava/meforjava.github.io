---
title: "O arquiteto por trás da solução: Daniel Stenberg e o cURL"
date: "2027-05-07"
excerpt: "Daniel Stenberg transformou um utilitário para buscar taxas de câmbio em um software sobre o qual outros programas puderam ser construídos. Um experimento abandonado com Rust e sete patches adaptados para o Debian mostram quanto trabalho é necessário para manter esses programas funcionando enquanto a rede muda."
category: "engineering"
type: "profile"
professional_name: "Daniel Stenberg"
professional_headline: "Como o criador do curl decide o que mudar em uma ferramenta da qual outros softwares esperam funcionamento contínuo."
author: "Tech Chain Editorial"
draft: false
---

Em dezembro de 2024, Daniel Stenberg anunciou que retiraria do curl um mecanismo HTTP experimental depois de quatro anos de trabalho. Segundo ele, os dois mecanismos se comportavam da mesma forma em quase todos os testes do projeto. Stenberg e Sean McArthur, desenvolvedor principal do Hyper, haviam trabalhado para tornar essa biblioteca escrita em Rust uma alternativa à implementação própria do curl. Stenberg viu pouca demanda por ela e poucos desenvolvedores preparados para concluí-la e mantê-la. Em fevereiro de 2025, o curl 8.12.0 removeu a opção. [1] [2]

A decisão toca em uma pergunta que Stenberg enfrenta desde que o curl se tornou dependência de outros softwares. Como melhorar a transferência de dados pela rede sem obrigar todas as aplicações a acompanhar as mudanças que ocorrem por baixo? Sua abordagem tem sido manter a interface estável e escolher cuidadosamente quais implementações os mantenedores do curl se comprometem a sustentar. Mesmo assim, uma atualização pode deixar trabalho para quem empacota e implanta o software.

## Das taxas de câmbio a uma biblioteca

Em 1996, Stenberg, desenvolvedor de software de Huddinge, na Suécia, escrevia um bot para um canal de Amiga no Internet Relay Chat. Ele queria que as pessoas do canal pudessem converter moedas, e as taxas de câmbio já estavam na web. Adaptou o HttpGet, pequeno programa de código aberto do desenvolvedor brasileiro Rafael Sagula, para buscar os dados automaticamente e assumiu sua manutenção. A ferramenta ganhou suporte a mais protocolos e a uploads. Passou pelo nome urlget antes de Stenberg lançar o curl 4 em 20 de março de 1998, mantendo a numeração das versões. [3] [4]

A mudança decisiva veio em 2000, quando o projeto reorganizou o código de transferência como uma biblioteca em C. Um script podia executar o comando `curl` para obter uma URL. Agora, uma aplicação também podia chamar a libcurl dentro de seu próprio processo, fornecer uma URL e receber os dados por meio de um callback. O Git é um exemplo do que isso permitiu. Seus transportes HTTP e HTTPS usam a libcurl para buscar e enviar repositórios. Um desenvolvedor que trabalha com um remoto HTTPS pode usar o Git por anos sem jamais digitar um comando curl. [3] [5] [6]

Incorporar a biblioteca tornou as atualizações uma restrição de design. Quando uma aplicação se vincula dinamicamente à libcurl, uma atualização compatível permite que o executável existente continue chamando as mesmas funções segundo as mesmas convenções binárias. Stenberg percebeu o valor desse compromisso em 2006, quando o curl 7.16.0 removeu a possibilidade de organizar uma transferência entre dois servidores FTP. Segundo ele, poucas pessoas usavam a funcionalidade. Mas a mudança associada no nome do objeto compartilhado da libcurl teve um efeito mais amplo. Migrar uma aplicação para a nova biblioteca podia exigir recompilá-la e, em alguns casos, alterar seu código-fonte. Stenberg lembra das reclamações e afirma que elas tornaram a compatibilidade binária uma prioridade. O projeto registra a versão 7.16.0 como a última quebra desse tipo. [7] [8]

## Por que foi difícil manter o Hyper

A organização sem fins lucrativos Internet Security Research Group financiou o trabalho de Stenberg com o Hyper em 2020. A ideia era transferir parte do processamento exposto à rede para uma linguagem com segurança de memória, mantendo a interface existente do curl. O grupo esperava que o novo mecanismo pudesse um dia se tornar o padrão. Uma camada de integração em C ligava a libcurl à biblioteca em Rust. A equipe podia compilar o curl com qualquer uma das implementações HTTP e comparar seus comportamentos com os mesmos testes. Esse trabalho revelou pontos em que o próprio parser HTTP do curl poderia ser mais rigoroso, mudança que Stenberg considerou um ganho do experimento. [1] [9]

Um teste aprovado captura o comportamento que alguém teve tempo e visão para especificar. Com duas implementações, uma mudança futura ainda poderia obrigar a equipe a rastrear uma divergência pelo curl, pela camada C e pelo Hyper. O relato de Stenberg aponta falta de pessoas preparadas para esse trabalho e pouca demanda visível aos mantenedores. O projeto paralelo da ISRG para integrar o Rustls às conexões criptografadas continuou. Stenberg atribuiu parte da diferença ao ponto em que as bibliotecas se conectavam ao código existente. O Rustls usava uma interface interna mais clara para TLS, o que facilitava sua manutenção. Os dois projetos sugerem que o ponto de conexão de uma substituição ao código existente pode importar tanto para sua sobrevivência quanto a linguagem em que ela foi escrita. [1] [10]

## Quem mantém uma versão antiga funcionando?

Stenberg passou a trabalhar em tempo integral no curl na wolfSSL em 2019, prestando suporte e desenvolvendo software remunerado, além de atuar no projeto público. O projeto público lança versões a partir de uma única branch de desenvolvimento. Isso concentra as correções de origem em um lugar; aplicações capazes de adotar a versão mais recente recebem essas correções junto com as demais mudanças. Uma distribuição Linux pode manter a versão do curl que entregou e aplicar correções selecionadas a ela, prática conhecida como backport. Os usuários precisam testar uma mudança menor, e a distribuição assume o trabalho de adaptar correções novas ao código antigo. [11] [12]

Samuel Henrique documentou esse trabalho em uma proposta de atualização para o Debian 12, de maio de 2026. Todos os sete patches de segurança do projeto original exigiram adaptações à base curl 7.88.1 do Debian porque o código relevante havia sido movido ou reorganizado. Henrique registrou cada adaptação separadamente para que os revisores pudessem examiná-las uma a uma. O pacote revisado entrou na atualização pontual Debian 12.15. A quantidade de trabalho escondida atrás da versão de um pacote pode crescer sempre que as versões do projeto original e da distribuição se distanciam. [13]

Em 2024, Stenberg e a wolfSSL começaram a oferecer a clientes pagantes uma escolha semelhante por meio do Rock-solid curl. O serviço promete pelo menos cinco anos de atualizações para cada branch com suporte, incorporando correções de segurança e ajustes importantes de estabilidade. Stenberg disse que cuidaria dos lançamentos e de grande parte dos backports. Os clientes compram o trabalho de selecionar, adaptar e distribuir correções para uma versão que podem manter em produção. Se isso reduz regressões para determinado cliente depende de sua aplicação e das mudanças na versão pública que ele adotaria de outro modo. [14]

O bot de chat escrito por Stenberg em 1996 podia trocar de ferramenta de download segundo o cronograma dele. Depois que outras pessoas passaram a construir software em torno da libcurl, mudá-la exigiu considerar aplicações com cronogramas definidos por outros. Um simples `git fetch` por HTTPS pode ser o resultado visível desse trabalho. No projeto original, alguém manteve utilizável uma interface antiga. Em uma distribuição, alguém talvez tenha adaptado uma correção à versão usada pelo Git.



## Referências

1. Daniel Stenberg. 21 de dezembro de 2024. [dropping hyper](https://daniel.haxx.se/blog/2024/12/21/dropping-hyper/).
2. Projeto curl. 5 de fevereiro de 2025. [Mudanças na versão 8.12.0](https://curl.se/ch/8.12.0.html).
3. Projeto curl. Acessado em 2 de dezembro de 2026. [How curl Became Like This](https://curl.se/docs/history.html).
4. Academia Real Sueca de Ciências da Engenharia. 21 de outubro de 2025. [Perfil de Daniel Stenberg, medalhista de ouro](https://www.iva.se/en/published/ivas-gold-medal-2025-daniel-stenberg--the-architect-behind-a-global-communications-backbone/?epslanguage=en).
5. Projeto curl. Acessado em 2 de dezembro de 2026. [A API da libcurl](https://curl.se/libcurl/c/).
6. Projeto Git. Versão 2.50.0. [Requisitos de instalação e build do Git](https://raw.githubusercontent.com/git/git/v2.50.0/INSTALL).
7. Daniel Stenberg. 30 de outubro de 2024. [Eighteen years of ABI stability](https://daniel.haxx.se/blog/2024/10/30/eighteen-years-of-abi-stability/).
8. Projeto curl. Acessado em 2 de dezembro de 2026. [Interface binária da libcurl](https://curl.se/libcurl/abi.html).
9. Josh Aas, Internet Security Research Group. 9 de outubro de 2020. [Memory Safe ‘curl’ for a More Secure Internet](https://isrg.org/post/memory-safe-curl/).
10. Prossimo, Internet Security Research Group. Acessado em 2 de dezembro de 2026. [Iniciativa curl](https://www.memorysafety.org/initiative/curl/).
11. Daniel Stenberg. 2 de fevereiro de 2024. [Five year full time curl anniversary](https://daniel.haxx.se/blog/2024/02/02/five-year-full-time-curl-anniversary/).
12. Daniel Stenberg. 14 de maio de 2025. [Supported curl versions and end of life](https://daniel.haxx.se/blog/2025/05/14/supported-curl-versions-and-end-of-life/).
13. Samuel Henrique e a equipe de lançamentos do Debian. Maio a julho de 2026. [Registro de bug do Debian para curl 7.88.1-10+deb12u15](https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1136034).
14. Daniel Stenberg. 7 de novembro de 2024. [Rock-solid curl](https://daniel.haxx.se/blog/2024/11/07/rock-solid-curl/).
