---
title: "Transformar complexidade em simplicidade: a visão de engenharia de Evan You"
date: "2027-03-05"
excerpt: "Evan You criou o Vue.js para que equipes pudessem adicionar interatividade sem reconstruir um site, e o Vite para que vissem uma edição sem antes empacotar toda a aplicação. A evolução dos dois mostra quando passa a valer a pena fazer o trabalho que essas ferramentas adiam."
category: "engineering"
type: "profile"
professional_name: "Evan You"
professional_headline: "Como o criador do Vue.js e do Vite facilitou o início de projetos e continuou revendo o trabalho que os desenvolvedores precisavam fazer de antemão."
author: "Tech Chain Editorial"
draft: false
---

Em junho de 2026, o Vite ofereceu aos desenvolvedores uma forma experimental de empacotar suas aplicações no servidor de desenvolvimento. Era uma mudança para uma ferramenta que Evan You havia criado para iniciar a página no navegador sem empacotar previamente a aplicação. Em uma base de código grande, o navegador podia gastar tanto tempo buscando módulos JavaScript separados que voltava a fazer sentido realizar parte do trabalho no servidor. O experimento do Vite empacotava o código necessário à página solicitada e adiava o restante. [1] [2]

Essa decisão ajuda a explicar o que You tenta simplificar desde a criação do Vue.js, seu projeto anterior. Quanto trabalho um desenvolvedor precisa assumir antes de ver uma mudança no navegador? O Vue permitiu que equipes colocassem uma parte da página sob o controle do framework sem comprometer o site inteiro. O Vite permitiu que vissem uma página em execução enquanto o código das demais páginas permanecia intocado. Ambos encurtaram o caminho até um retorno útil. Ambos também deixaram trabalho para os mantenedores e as equipes de aplicação quando os projetos cresceram.

## Um framework que podia começar por uma parte da página

You, que cresceu em Wuxi, na China, construía protótipos para navegador no Google Creative Lab quando começou a experimentar a abordagem que se tornaria o Vue. Ele gostava de como o AngularJS permitia descrever o que a página deveria exibir para determinado valor. O AngularJS também trazia convenções para estruturar o código que lhe pareciam excessivas para os protótipos que fazia. You decidiu reproduzir o vínculo entre dados e interface em uma biblioteca menor e lançou publicamente o Vue em fevereiro de 2014. Em outubro de 2015, descrevia-o como uma biblioteca que podia ser combinada com ferramentas opcionais para formar um framework. [3] [4]

Imagine uma página hipotética de estoque renderizada por um servidor existente. Uma equipe poderia carregar o Vue como script e montá-lo no seletor de quantidade. A equipe descreveria como o seletor e suas mensagens dependem da quantidade. O Vue cuidaria de atualizar essa parte do documento no navegador quando o valor mudasse. O servidor ainda poderia gerar o restante da página, e a equipe poderia experimentar a interação antes de adicionar uma etapa de build. Se mais tarde criasse uma aplicação maior, poderia manter a mesma abordagem de renderização e adotar arquivos `.vue`, que reúnem o template, a lógica e os estilos de um componente e são compilados por uma ferramenta de build. [5] [6]

O custo dessa flexibilidade aparece quando uma funcionalidade atravessa o limite entre o código antigo e o novo. Se um script legado reescreve o markup dentro do seletor, uma renderização posterior do Vue pode sobrescrever suas mudanças. A equipe precisa decidir qual código controla aquele markup e onde fica o estado compartilhado. Mesmo dentro do Vue, as regras importam. O Vue 3 usa um proxy JavaScript para registrar quais renderizações leem uma propriedade reativa e acionar atualizações quando ela muda. Copie a propriedade numérica `quantity` para uma variável local comum e essa variável continuará contendo o número antigo depois da mudança da propriedade. Equipes que já precisam de regras comuns para navegação, estado e deploy talvez considerem que adotar mais do framework desde o início reduz decisões a serem revisitadas. [6] [7]

## Um servidor de desenvolvimento que espera a requisição

O primeiro protótipo do Vite criado por You tratava de um problema que a equipe do Vue havia ajudado a criar. O navegador podia carregar módulos JavaScript padrão diretamente, mas não conseguia executar um arquivo `.vue` como módulo. You usou a requisição do navegador pelo arquivo para acionar sua conversão no servidor de desenvolvimento, que devolvia JavaScript. O Vite acrescentou hot module replacement, capaz de aplicar uma mudança à página em execução sem recarregá-la por completo. Manter a página aberta também pode preservar o estado de que o desenvolvedor precisa para ver o efeito de uma edição, como os valores já digitados em um formulário. [8] [9]

O Vite 2, sua primeira versão estável em fevereiro de 2021, transferiu o suporte ao Vue para um plugin. A equipe se inspirou na abordagem do WMR para executar plugins no estilo Rollup tanto durante o desenvolvimento quanto no build de produção. Isso abriu espaço para outros frameworks sem colocar seus compiladores no núcleo do Vite. A equipe também passou a empacotar antecipadamente as dependências quando havia ganho. Converter um pacote de CommonJS para módulos JavaScript padrão, por exemplo, permitia que o navegador o importasse, e agrupar os muitos módulos pequenos de uma biblioteca reduzia o número de requisições. O código-fonte da aplicação ainda podia ser transformado conforme o navegador o solicitava. [8] [9]

## Quando os atalhos deixaram de coincidir

Durante anos, o Vite usou o esbuild para preparar dependências no desenvolvimento e o Rollup para empacotar aplicações para produção. Assim, o projeto tinha uma ferramenta rápida para o primeiro trabalho e um ecossistema consolidado de plugins para o segundo. Os dois caminhos, porém, podiam discordar sobre o significado de um import. O guia de migração do Vite documenta casos em que o mesmo import padrão de um pacote CommonJS podia se referir ao objeto completo de exports do pacote em um modo e à propriedade `default` no outro. Um desenvolvedor podia passar uma tarde testando um valor localmente e distribuir um código que receberia outro. [10] [11]

Em março de 2026, o Vite 8 transferiu as duas tarefas para o Rolldown, um empacotador em Rust criado pela equipe de You na VoidZero. Isso uniformizou as regras de import padrão entre os dois modos, e código que dependia do comportamento antigo podia quebrar durante a atualização. Um empacotador compartilhado também deu aos mantenedores uma forma de experimentar o agrupamento de módulos da aplicação durante o desenvolvimento, enquanto continuavam compilando sob demanda o código de outras rotas. Esse experimento trouxe seu próprio trabalho de compatibilidade. Um plugin que espera que um arquivo servido mantenha o caminho do código-fonte talvez precise considerar um bundle gerado. Em novembro, o Vite 8.4 acrescentou um suporte experimental inicial a esse modo em aplicações renderizadas no servidor. [2] [10] [11] [12]

Criar e dar suporte a um empacotador é uma tarefa maior do que integrar dois existentes. Ao anunciar a VoidZero em 2024, You disse que o trabalho exigia uma equipe dedicada, além do que seus projetos financiados por patrocínio conseguiam sustentar. A Cloudflare anunciou a aquisição da VoidZero em junho de 2026 e afirmou que o Vite continuaria sendo de código aberto e neutro em relação a fornecedores enquanto a empresa buscava uma integração mais próxima com sua plataforma Workers. Para frameworks construídos sobre o Vite, o efeito desse compromisso dependerá dos ambientes de deploy que as ferramentas compartilhadas passarão a suportar e de onde será feito o trabalho de compatibilidade. [13] [14]

O engenheiro que edita um único formulário e o que carrega um dashboard com centenas de módulos têm motivos diferentes para valorizar um ciclo rápido de desenvolvimento. O primeiro precisa ver a mudança enquanto o formulário ainda está no estado que expôs o problema. O segundo precisa chegar a esse estado antes de tudo. A volta do Vite ao empacotamento faz sentido nos mesmos termos do ponto de partida do Vue com um único widget. As duas abordagens ajudam a chegar mais cedo à próxima observação útil. Se o atalho economiza tempo depende do que acontece quando o desenvolvedor precisa olhar por baixo dele.

## Referências

1. Colaboradores do Vite. 23 de junho de 2026. [Anúncio da versão 8.1 do Vite](https://vite.dev/blog/announcing-vite8-1#experimental-bundled-dev-mode).
2. Colaboradores do Vite. Discussão 22746 no GitHub, aberta em 23 de junho de 2026, acessada em 2 de dezembro de 2026. [Documento de design e roteiro do modo de desenvolvimento com bundle](https://github.com/vitejs/vite/discussions/22746).
3. Vivian Cromwell. 30 de maio de 2017. [Entrevista de Evan You para Between the Wires](https://www.freecodecamp.org/news/between-the-wires-an-interview-with-vue-js-creator-evan-you-e383cbf57cc4/).
4. Evan You. 25 de outubro de 2015. [Vue.js: a (re)introduction](https://blog.evanyou.me/2015/10/25/vuejs-re-introduction/).
5. Colaboradores do Vue. Documentação do Vue 3, acessada em 2 de dezembro de 2026. [Formas de usar o Vue](https://vuejs.org/guide/extras/ways-of-using-vue).
6. Colaboradores do Vue. Documentação do Vue 3, acessada em 2 de dezembro de 2026. [Introdução](https://vuejs.org/guide/introduction.html).
7. Colaboradores do Vue. Documentação do Vue 3, acessada em 2 de dezembro de 2026. [Reatividade em detalhes](https://vuejs.org/guide/extras/reactivity-in-depth.html).
8. Colaboradores do Vite. 16 de fevereiro de 2021. [Anúncio do Vite 2.0](https://vite.dev/blog/announcing-vite2).
9. Colaboradores do Vite. Documentação do Vite 8, acessada em 2 de dezembro de 2026. [Por que Vite](https://vite.dev/guide/why).
10. Colaboradores do Vite. 12 de março de 2026. [Anúncio do Vite 8.0](https://vite.dev/blog/announcing-vite8).
11. Colaboradores do Vite. Guia de migração do Vite 8, acessado em 2 de dezembro de 2026. [Interoperabilidade consistente com CommonJS](https://vite.dev/guide/migration#consistent-commonjs-interop).
12. Colaboradores do Vite. 26 de novembro de 2026. [Anúncio do Vite 8.4](https://vite.dev/blog/announcing-vite8-4#highly-experimental-bundled-dev-mode-for-ssr).
13. Evan You. 1º de outubro de 2024. [Anúncio da VoidZero](https://voidzero.dev/posts/announcing-voidzero-inc).
14. Evan You e Steve Faulkner. 4 de junho de 2026. [A VoidZero está se juntando à Cloudflare](https://blog.cloudflare.com/voidzero-joins-cloudflare/).
