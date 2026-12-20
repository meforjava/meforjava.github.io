---
title: "Evan You, Vue e Vite: simplificar o caminho até a próxima mudança"
date: "2027-03-05"
excerpt: "Evan You criou o Vue.js para que equipes pudessem adicionar interatividade sem reconstruir um site, e o Vite para que vissem uma edição sem antes empacotar toda a aplicação. A evolução dos dois mostra quando passa a valer a pena fazer o trabalho que essas ferramentas adiam."
category: "engineering"
type: "profile"
professional_name: "Evan You"
professional_headline: "Como o criador do Vue.js e do Vite facilitou o início de projetos e continuou revendo o trabalho que os desenvolvedores precisavam fazer de antemão."
author: "Tech Chain Editorial"
draft: false
---

O Vite começou encurtando o caminho entre editar um módulo e vê-lo no navegador: em desenvolvimento, não precisava empacotar toda a aplicação antes de servir a página. Em junho de 2026, a equipe [experimentou empacotar o código da página solicitada](https://vite.dev/blog/announcing-vite8-1#experimental-bundled-dev-mode). Em projetos grandes, buscar módulos separados demais podia atrasar o próprio feedback que o Vite havia simplificado. O [roteiro do modo experimental](https://github.com/vitejs/vite/discussions/22746) explica a tentativa de agrupar apenas o necessário e deixar o restante para depois.

A aparente inversão ajuda a entender o trabalho de Evan You. Tanto no Vue quanto no Vite, ele procurou reduzir o trabalho exigido **antes** de o desenvolvedor fazer a próxima observação útil. À medida que os projetos crescem, o melhor lugar para realizar esse trabalho pode mudar.

## Vue podia começar em um único elemento

You criava protótipos para navegador no Google Creative Lab quando começou a extrair do AngularJS o vínculo entre dados e interface que lhe interessava, sem carregar todas as convenções do framework. Uma [entrevista sobre o início do Vue](https://www.freecodecamp.org/news/between-the-wires-an-interview-with-vue-js-creator-evan-you-e383cbf57cc4/) e sua [apresentação de 2015](https://blog.evanyou.me/2015/10/25/vuejs-re-introduction/) descrevem essa busca. O Vue apareceu publicamente em fevereiro de 2014 como uma biblioteca que também podia crescer com ferramentas opcionais.

Imagine uma página de estoque **hipotética** renderizada por um servidor existente. A equipe pode montar Vue apenas no seletor de quantidade. O restante continua sob controle do servidor. As [formas de usar o Vue](https://vuejs.org/guide/extras/ways-of-using-vue) vão desse uso progressivo a aplicações maiores com build; a [introdução do Vue 3](https://vuejs.org/guide/introduction.html) explica os componentes `.vue` que reúnem template, lógica e estilos. O primeiro experimento de interatividade não exige escolher de antemão toda a arquitetura do site.

Essa flexibilidade cria uma fronteira: se um script antigo reescreve o mesmo markup que Vue controla, a próxima renderização pode apagar a mudança. Também é preciso entender [como a reatividade do Vue 3 acompanha leituras de propriedades](https://vuejs.org/guide/extras/reactivity-in-depth.html). Copiar um número reativo para uma variável JavaScript comum não mantém a cópia sincronizada. À medida que navegação e estado se espalham pela aplicação, adotar mais convenções do framework pode reduzir conflitos entre os dois mundos.

## Vite esperou o navegador pedir o módulo

O navegador executa módulos JavaScript, mas não lê diretamente um componente `.vue`. No primeiro Vite, o servidor de desenvolvimento transformava o arquivo quando o navegador o solicitava. Hot module replacement aplicava mudanças à página aberta sem reinicializar tudo, o que ajudava a preservar o estado necessário para reproduzir um problema.

No [Vite 2, anunciado em 2021](https://vite.dev/blog/announcing-vite2), suporte ao Vue passou a plugin. O núcleo pôde servir outros frameworks, enquanto plugins no estilo Rollup funcionavam no desenvolvimento e no build. O servidor ainda [pré-empacotava dependências quando isso compensava](https://vite.dev/guide/why), por exemplo para converter CommonJS e reduzir muitas requisições de uma biblioteca. O código da aplicação continuava sendo transformado conforme a demanda do navegador. “Sem build antecipado” nunca significou “nenhum trabalho antecipado”.

## O crescimento revelou diferenças entre desenvolvimento e produção

Durante anos, Vite usou esbuild para preparar dependências durante o desenvolvimento e Rollup para o build de produção. A combinação era rápida, mas os dois caminhos podiam interpretar um import padrão de CommonJS de formas diferentes. O [guia de migração do Vite 8](https://vite.dev/guide/migration#consistent-commonjs-interop) documenta casos em que um modo entregava o conjunto de exports e o outro, a propriedade `default`. Um teste local podia assim observar um valor diferente daquele recebido em produção.

O [Vite 8, de março de 2026](https://vite.dev/blog/announcing-vite8), moveu as duas tarefas para o Rolldown, empacotador em Rust desenvolvido pela equipe de You na VoidZero. Regras mais uniformes também podiam quebrar código dependente do comportamento antigo, por isso a migração exigia testes. O mesmo empacotador abriu a possibilidade de agrupar módulos de uma página durante o desenvolvimento, sem processar antecipadamente todas as rotas. Para plugins que esperavam caminhos de arquivos fonte, servir um bundle gerado criou novas questões de compatibilidade. O [Vite 8.4 ampliou o experimento a SSR](https://vite.dev/blog/announcing-vite8-4#highly-experimental-bundled-dev-mode-for-ssr).

Construir o empacotador trouxe outra responsabilidade de manutenção. Ao [anunciar a VoidZero em 2024](https://voidzero.dev/posts/announcing-voidzero-inc), You disse que esse trabalho exigia uma equipe dedicada. A [Cloudflare anunciou a aquisição da empresa em 2026](https://blog.cloudflare.com/voidzero-joins-cloudflare/) e afirmou que Vite continuaria aberto e neutro entre fornecedores enquanto buscava integração mais próxima com Workers. O alcance desse compromisso para equipes usuárias depende do suporte futuro a diferentes ambientes e plugins, não apenas do anúncio.

O desenvolvedor que edita um formulário pequeno quer preservar o estado da página enquanto testa uma mudança. Quem abre um dashboard com centenas de módulos precisa que a página carregue antes de começar a testar. Vue e Vite encurtaram esses percursos por escolhas diferentes. A volta experimental do bundle em desenvolvimento mostra que simplificar é deslocar trabalho para onde ele custa menos naquele momento — e revisar essa posição quando a escala muda.
