---
title: "Leandro Ferreira e o trabalho de manter uma comunidade de software"
date: "2027-09-10"
excerpt: "Uma correção no Filament, um gráfico desatualizado e exercícios em português mostram como suporte, manutenção e ensino se conectam em um projeto aberto."
category: "engineering"
type: "profile"
professional_name: "Leandro Ferreira"
professional_headline: "Do fórum de suporte do Filament a uma live brasileira, Ferreira oferece aos desenvolvedores caminhos para diagnosticar, corrigir e aprender com software compartilhado."
profile_format: "profile"
author: "Tech Chain Editorial"
draft: false
---

Um campo de alternância do Filament ignorava atributos HTML que a aplicação passava a outras colunas da mesma tabela. Em agosto de 2025, um usuário [descreveu a diferença](https://github.com/filamentphp/filament/discussions/17441) e apontou onde o código se desviava. Leandro Ferreira, integrante da equipe de suporte à comunidade, perguntou se ele poderia enviar a correção. O usuário abriu um [pull request com a alteração](https://github.com/filamentphp/filament/pull/17460); as [diferenças no código](https://github.com/filamentphp/filament/pull/17460/files) mostram a substituição de uma coleção vazia pelos atributos configurados para a coluna. Dan Harrin aprovou a mudança, e as [notas da versão 4.0.4](https://github.com/filamentphp/filament/releases/tag/v4.0.4) registram o novo colaborador.

O episódio é pequeno, mas mostra uma parte decisiva do trabalho em código aberto: transformar um relato de uso em uma mudança que outra pessoa consiga revisar e lançar. Ferreira atua em vários pontos desse caminho. Desenvolvedor de Araraquara, ele integra a [equipe do Filament](https://filamentphp.com/team), mantém um plugin de gráficos e fundou o Filament Brasil. Seu [site profissional](https://leandroferreira.dev.br/en/) e [perfil no GitHub](https://github.com/leandrocfe) reúnem parte desse trabalho.

## Quando a resposta é explicar o comportamento

Nem todo relato pede um patch. Em um [artigo sobre erros comuns em formulários](https://filamentphp.com/insights/leandrocfe-form-builder-common-errors-to-avoid), Ferreira tratou de uma dúvida recorrente no GitHub Discussions e no Discord: por que tags padrão aparecem ao criar uma postagem, mas não ao editar uma postagem existente sem tags?

No exemplo com Filament 3, o formulário de edição recebe o estado do registro armazenado. A lista vazia de tags pertence a esse registro. Substituí-la automaticamente pelos valores usados na criação mostraria escolhas que o autor da postagem nunca fez. A explicação ajuda o próximo usuário a distinguir uma regra de preenchimento do formulário de um defeito. Também evita uma correção que alteraria dados por interpretar incorretamente o estado da edição.

## O gráfico que não acompanhava o filtro

O Filament fornece [widgets de gráficos](https://filamentphp.com/docs/5.x/widgets/charts) baseados no Chart.js. O [plugin Apex Charts de Ferreira](https://filamentphp.com/plugins/leandrocfe-apex-charts) permite configurar gráficos da biblioteca ApexCharts a partir de uma aplicação PHP. O plugin precisa manter sincronizadas as opções calculadas no servidor e o gráfico exibido no navegador.

Em 2026, um colaborador relatou um dashboard no qual a troca do período atualizava o título do widget, mas deixava o gráfico com os dados anteriores. O Livewire havia sido instruído a não modificar diretamente a área do gráfico. O plugin enviava atualizações em alguns handlers, inclusive os de seus próprios filtros; um filtro geral do dashboard podia mudar o estado sem passar por eles. O [pull request de correção](https://github.com/leandrocfe/filament-apex-charts/pull/172) mostra o diagnóstico, e as [diferenças de implementação e teste](https://github.com/leandrocfe/filament-apex-charts/pull/172/files) mostram a solução.

A atualização passou a ocorrer antes de cada renderização do widget. O plugin recalcula as opções, compara com as anteriores e envia uma atualização ao navegador quando há mudança; a view reutiliza o cálculo. Um teste de regressão cobre o estado desatualizado. Ferreira lançou o patch na [versão 5.1.4](https://github.com/leandrocfe/filament-apex-charts/releases/tag/5.1.4), cujo [código do widget](https://raw.githubusercontent.com/leandrocfe/filament-apex-charts/5.1.4/src/Widgets/ApexChartWidget.php) permite examinar o comportamento. Conectar manualmente cada novo filtro a um handler teria resolvido casos isolados. Colocar a sincronização no ciclo de renderização atende qualquer estado que o widget leia nesse momento.

## Tornar a participação possível em português

Ferreira também reduz a distância entre usar uma ferramenta e contribuir com ela. Ao apresentá-lo entre seus [primeiros embaixadores](https://filamentphp.com/insights/alexandersix-introducing-filament-ambassadors), o Filament destacou os tutoriais e orientações do Filament Brasil. Um [vídeo sobre Laravel 11 e Filament](https://www.youtube.com/watch?v=bBoXqX7Zwt4) combina instalação com tradução da interface para português brasileiro: o idioma faz parte tanto da aula quanto do resultado.

Em uma live organizada pela 3 Pontos, Ferreira construiu um painel de projetos e tarefas no Filament 5. O [repositório do desafio](https://github.com/leandrocfe/3p-filament-d1) leva participantes da configuração inicial a um pequeno gerenciador de conteúdo e inclui verificações concretas, como associar e desassociar uma postagem de uma categoria. [Camila Rosa relatou](https://pt.linkedin.com/posts/acamilarosa_github-leandrocfe3p-filament-d1-um-projeto-activity-7470482392575614976-90hb) os desafios criados depois da transmissão. Esse material dá a alguém que aprende sozinho um comportamento observável para reproduzir e discutir.

Não há dados para afirmar quantos participantes se tornaram colaboradores do Filament. Há, porém, um caminho público que pode ser acompanhado: uma dúvida explicada, uma falha reproduzida, um patch revisado e uma versão lançada. O caso da coluna de alternância mostra como suporte e manutenção podem abrir esse caminho para quem usa a ferramenta todos os dias.
