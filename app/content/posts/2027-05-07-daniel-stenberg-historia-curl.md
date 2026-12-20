---
title: "Daniel Stenberg e o curl: o custo de manter uma interface estável"
date: "2027-05-07"
excerpt: "Daniel Stenberg transformou um utilitário para buscar taxas de câmbio em um software sobre o qual outros programas puderam ser construídos. Um experimento abandonado com Rust e sete patches adaptados para o Debian mostram quanto trabalho é necessário para manter esses programas funcionando enquanto a rede muda."
category: "engineering"
type: "profile"
professional_name: "Daniel Stenberg"
professional_headline: "Como o criador do curl decide o que mudar em uma ferramenta da qual outros softwares esperam funcionamento contínuo."
author: "Tech Chain Editorial"
draft: false
---

Em 2024, Daniel Stenberg [anunciou o abandono do mecanismo HTTP experimental baseado em Hyper](https://daniel.haxx.se/blog/2024/12/21/dropping-hyper/) depois de quatro anos de integração ao curl. Segundo ele, os dois mecanismos se comportavam da mesma forma em quase todos os testes. Faltavam demanda e pessoas para concluir e manter a alternativa em Rust. O [curl 8.12.0 a removeu](https://curl.se/ch/8.12.0.html) em fevereiro de 2025.

A decisão pode parecer estranha em um projeto que precisa melhorar continuamente a segurança da rede. Mostra, porém, a restrição de Stenberg: uma implementação nova só melhora o curl se os mantenedores conseguirem sustentá-la sem desestabilizar aplicações que dependem de suas interfaces.

## Um programa para câmbio virou dependência de outros programas

A [história oficial do curl](https://curl.se/docs/history.html) começa em 1996. Stenberg escrevia um bot de IRC para um canal de Amiga e precisava obter taxas de câmbio da web. Adaptou o HttpGet, criado pelo brasileiro Rafael Sagula, assumiu sua manutenção e acrescentou protocolos e uploads. O programa passou por urlget antes do lançamento do curl 4 em março de 1998. Um [perfil da Academia Real Sueca de Ciências da Engenharia](https://www.iva.se/en/published/ivas-gold-medal-2025-daniel-stenberg--the-architect-behind-a-global-communications-backbone/?epslanguage=en) situa Stenberg e o projeto nessa trajetória.

Em 2000, o código de transferência passou a ser oferecido também como biblioteca em C. Pela [API da libcurl](https://curl.se/libcurl/c/), uma aplicação pode iniciar transferências e receber dados por callbacks em seu próprio processo. O Git ilustra o alcance da mudança: seus [requisitos de build](https://raw.githubusercontent.com/git/git/v2.50.0/INSTALL) incluem libcurl para transporte HTTP e HTTPS. Um usuário pode fazer `git fetch` por anos sem executar o comando `curl`, mas depender da mesma biblioteca.

Essa incorporação tornou compatibilidade uma obrigação. Se uma aplicação foi vinculada dinamicamente à libcurl, uma atualização compatível deve preservar funções e convenções binárias que o executável já usa. Stenberg recordou uma [quebra de ABI em 2006](https://daniel.haxx.se/blog/2024/10/30/eighteen-years-of-abi-stability/) associada à versão 7.16.0. A funcionalidade removida, uma transferência entre servidores FTP, era pouco usada; a mudança no nome do objeto compartilhado afetou muito mais gente e podia exigir recompilação ou alterações de código. O projeto registra na [política de ABI](https://curl.se/libcurl/abi.html) aquela versão como sua última quebra desse tipo. O custo das reclamações virou uma regra para mudanças futuras.

## O experimento com Rust encontrou um limite de manutenção

A Internet Security Research Group [financiou a integração do Hyper em 2020](https://isrg.org/post/memory-safe-curl/) para mover parte do processamento exposto à rede a uma linguagem com segurança de memória. Uma camada em C ligava a libcurl ao mecanismo Rust. A equipe podia compilar o curl com o parser antigo ou com Hyper e compará-los sob os mesmos testes. O exercício também revelou oportunidades de tornar o parser existente mais rigoroso.

Passar nos testes não encerrava o trabalho. Mudanças futuras podiam exigir investigar divergências no curl, na fronteira C e no Hyper. Stenberg disse que faltavam contribuidores capazes de manter esse percurso e demanda para justificá-lo. O projeto paralelo com Rustls continuou; a [iniciativa da ISRG para curl](https://www.memorysafety.org/initiative/curl/) descreve ambos. Stenberg apontou que a interface interna de TLS era mais clara, tornando aquela integração mais fácil de sustentar. A linguagem de implementação importa; o ponto de conexão e o compromisso de manutenção também.

## Correções antigas não chegam sozinhas aos usuários

Stenberg [passou a trabalhar em tempo integral no curl em 2019](https://daniel.haxx.se/blog/2024/02/02/five-year-full-time-curl-anniversary/), na wolfSSL. O projeto público desenvolve em uma branch principal e [documenta seu ciclo de suporte](https://daniel.haxx.se/blog/2025/05/14/supported-curl-versions-and-end-of-life/). Quem adota a versão atual recebe correções com outras mudanças. Distribuições Linux podem manter uma versão antiga e aplicar somente patches selecionados, assumindo o trabalho de adaptar essas correções ao código entregue aos usuários.

Em 2026, Samuel Henrique [documentou sete patches de segurança adaptados ao curl 7.88.1 do Debian 12](https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1136034). Todos exigiram mudanças porque o código original já havia sido movido ou reorganizado. Cada adaptação foi registrada para revisão; o pacote entrou na atualização Debian 12.15. O número da versão instalada esconde esse trabalho de manutenção.

O [Rock-solid curl](https://daniel.haxx.se/blog/2024/11/07/rock-solid-curl/), anunciado por Stenberg e wolfSSL em 2024, oferece a clientes pagantes pelo menos cinco anos de atualizações para cada branch atendida. O serviço vende seleção, adaptação e entrega de correções de segurança e estabilidade. Não prova que essa opção reduza regressões para todo cliente; o resultado depende da aplicação e da alternativa que ela conseguiria operar.

O bot de câmbio de 1996 podia trocar sua ferramenta de download conforme a vontade de Stenberg. Depois que outras aplicações passaram a usar libcurl, cada mudança começou a afetar cronogramas de terceiros. O Hyper abandonado, a ABI preservada e os backports do Debian mostram faces da mesma engenharia: manter uma interface confiável exige escolher o que mudar, quem sustentará a mudança e como uma correção alcançará quem não pode atualizar tudo de uma vez.
