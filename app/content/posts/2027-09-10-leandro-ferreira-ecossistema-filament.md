---
title: "A visão de engenharia de Leandro Ferreira: construir e fortalecer ecossistemas de código aberto"
date: "2027-09-10"
excerpt: "Uma correção de uma linha no Filament, um dashboard com dados desatualizados e um desafio de programação em português mostram como Leandro Ferreira ajuda usuários a participar da manutenção das ferramentas PHP das quais dependem."
category: "engineering"
type: "profile"
professional_name: "Leandro Ferreira"
professional_headline: "Do fórum de suporte do Filament a uma live brasileira, Ferreira oferece aos desenvolvedores caminhos para diagnosticar, corrigir e aprender com software compartilhado."
profile_format: "profile"
author: "Tech Chain Editorial"
draft: false
---

Em agosto de 2025, um desenvolvedor identificado como `Lapinskas` percebeu que os campos de alternância em tabelas do Filament ignoravam atributos HTML adicionais fornecidos pela aplicação. Uma coluna de texto próxima já recebia esses atributos, e o desenvolvedor encontrou a linha em que as duas implementações divergiam. Na discussão de suporte, Leandro Ferreira perguntou: “Você poderia enviar um PR?” Lapinskas abriu um pull request. Dan Harrin, desenvolvedor principal do Filament, aprovou e incorporou a mudança, e a versão 4.0.4 credita Lapinskas como colaborador estreante. [1] [2] [3]

Ferreira trabalha em Araraquara, no estado de São Paulo. O Filament, conjunto de ferramentas de código aberto para criar interfaces web com o framework PHP Laravel, o inclui em sua equipe de suporte à comunidade e desenvolvimento. Ele também mantém um plugin de gráficos e fundou o Filament Brasil. Essas funções permitem que atue em diferentes pontos do mesmo processo. Um usuário precisa explicar por que uma funcionalidade se comporta de modo inesperado, alguém precisa tornar a explicação testável e um mantenedor precisa incluir a correção em uma versão. O trabalho de Ferreira mostra onde uma pessoa pode facilitar essas etapas para as demais. [1] [4] [5]

## Descobrir onde está o problema

O patch do campo de alternância passou a usar a coleção de atributos configurada para a coluna onde o código antigo criava uma coleção vazia. Como o relato mostrava que a mesma configuração funcionava em outras colunas, um revisor podia avaliar o patch com base em uma convenção já existente no Filament. O mantenedor pôde assumir uma mudança específica e bem delimitada, enquanto a pessoa que melhor conhecia a divergência teve condições de propô-la. [1] [2]

Alguns relatos pedem uma explicação do comportamento que o software já tem. Em um artigo de 2024 para o Filament, Ferreira partiu de perguntas que havia visto no GitHub Discussions e no Discord. Um exemplo tratava de um conjunto de tags padrão que aparecia no formulário de criação de postagens. As mesmas tags não apareciam ao editar uma postagem existente sem tags. No exemplo com Filament 3, o formulário de edição preenche seus campos a partir do registro armazenado. Um conjunto vazio de tags, portanto, faz parte do estado daquele registro. Substituí-lo automaticamente pelos padrões usados na criação poderia fazer o formulário mostrar valores que o autor nunca escolheu. O artigo deu aos usuários futuros uma maneira de distinguir uma diferença esperada entre os formulários de um defeito do framework. [6]

## Quando o título muda e o gráfico fica parado

O Filament inclui widgets de gráficos baseados no Chart.js. O plugin Filament Apex Charts, de Ferreira, permite usar a biblioteca JavaScript ApexCharts em um dashboard. A aplicação fornece um array PHP com a configuração e as séries de dados, e o plugin os entrega ao gráfico no navegador. Os desenvolvedores podem criar gráficos na mesma aplicação PHP que fornece o restante do dashboard. Sempre que um filtro muda, o plugin precisa manter o gráfico exibido no navegador sincronizado com essas opções. [7] [8]

Em agosto de 2026, um colaborador identificado como `wit3` descreveu um dashboard no qual mudar o período do relatório atualizava o título do widget, mas deixava o gráfico mostrando o período anterior. O Livewire, camada que sincroniza o navegador com o componente PHP, havia sido configurado deliberadamente para não mexer na seção do gráfico na página. O plugin enviava atualizações a partir de alguns handlers, inclusive os de suas próprias ações de filtro. Uma mudança em um filtro geral do dashboard podia passar por fora desses handlers. Assim, título e gráfico podiam discordar sem que nenhum dos dois exibisse um erro. [9]

O patch do colaborador moveu a atualização para a operação executada antes de cada renderização, seguindo o próprio widget de gráficos do Filament. O plugin recalcula as opções nesse ponto e verifica se mudaram antes de enviar uma atualização ao navegador. A view reutiliza o resultado, e um teste de regressão cobre o caso das opções desatualizadas. Ferreira incorporou o patch e o lançou na versão 5.1.4. Uma equipe que usa o dashboard poderia ter conectado seu próprio filtro ao método antigo de atualização. Alterar o próprio plugin tratou da falha mais ampla, pois qualquer estado lido pelo widget pode mudar entre renderizações. [9] [10]

## Um ponto de partida para desenvolvedores brasileiros

O Filament incluiu Ferreira entre seus primeiros embaixadores em outubro de 2024, destacando os tutoriais e as orientações práticas do Filament Brasil. Um vídeo publicado pelo canal naquele mesmo ano combinava a instalação do Filament no Laravel 11 com a configuração das traduções para português brasileiro. Tanto o idioma da aula quanto o da interface resultante faziam parte dos primeiros passos. [11] [12]

Em uma live posterior organizada pela 3 Pontos, Ferreira demonstrou como construir um painel de administração de projetos e tarefas no Filament 5. Camila Rosa, ao escrever sobre o evento depois, descreveu como a demonstração deu origem a dois desafios práticos. O repositório público de Ferreira conduz os estudantes da configuração básica do painel à criação de um pequeno sistema de gerenciamento de conteúdo. Seu checklist pede que confirmem se uma postagem pode ser associada e desassociada de uma categoria pelo painel. Isso dá aos participantes um comportamento específico para comparar ao pedir ajuda a um colega, mesmo após o fim da transmissão. [13] [14]

Uma conversa em grupo pode ajudar alguém a destravar rapidamente. Um exemplo público ou uma discussão de suporte deixa algo que a próxima pessoa pode examinar e aproveitar. Ainda não se sabe quantos participantes passaram a contribuir para o projeto original. O que a discussão do campo de alternância preserva é um registro que alguém que nunca conheceu Ferreira pode acompanhar: do sintoma descrito por um usuário à linha alterada e à versão lançada. [1] [2] [3] [13]



## Referências

1. Discussões do Filament no GitHub. [Atributos extras não funcionam em ToggleColumn, discussão #17441](https://github.com/filamentphp/filament/discussions/17441). Agosto de 2025.
2. Lapinskas e Dan Harrin. [Correção de ToggleColumn, pull request #17460](https://github.com/filamentphp/filament/pull/17460) e [diferenças no código](https://github.com/filamentphp/filament/pull/17460/files). Agosto de 2025.
3. Filament. [Notas de lançamento da versão 4.0.4](https://github.com/filamentphp/filament/releases/tag/v4.0.4). 27 de agosto de 2025.
4. Leandro Ferreira. [Site profissional](https://leandroferreira.dev.br/en/) e [perfil no GitHub](https://github.com/leandrocfe). Acessados em 2 de dezembro de 2026.
5. Filament. [Equipe](https://filamentphp.com/team). Acessado em 2 de dezembro de 2026.
6. Leandro Ferreira. [Form Builder – Common Errors to Avoid](https://filamentphp.com/insights/leandrocfe-form-builder-common-errors-to-avoid). Filament, 23 de novembro de 2024.
7. Filament. [Widgets de gráficos](https://filamentphp.com/docs/5.x/widgets/charts). Documentação da versão 5.x, acessada em 2 de dezembro de 2026.
8. Leandro Ferreira. [Documentação do plugin Apex Charts](https://filamentphp.com/plugins/leandrocfe-apex-charts). Diretório de plugins do Filament, versão 5.x, acessado em 2 de dezembro de 2026.
9. `wit3` e Leandro Ferreira. [Atualização das opções do gráfico antes de cada renderização, pull request #172](https://github.com/leandrocfe/filament-apex-charts/pull/172) e [diferenças na implementação e no teste](https://github.com/leandrocfe/filament-apex-charts/pull/172/files). Agosto de 2026.
10. Leandro Ferreira. [Notas de lançamento do Filament Apex Charts 5.1.4](https://github.com/leandrocfe/filament-apex-charts/releases/tag/5.1.4) e [código-fonte do widget lançado](https://raw.githubusercontent.com/leandrocfe/filament-apex-charts/5.1.4/src/Widgets/ApexChartWidget.php). 30 de agosto de 2026.
11. Alex Six. [Introducing Filament Ambassadors](https://filamentphp.com/insights/alexandersix-introducing-filament-ambassadors). Filament, 5 de outubro de 2024.
12. Filament Brasil. [Laravel 11 com Filament (tradução pt-BR)](https://www.youtube.com/watch?v=bBoXqX7Zwt4). 12 de abril de 2024.
13. Leandro Ferreira. [Desafio Filament 5](https://github.com/leandrocfe/3p-filament-d1). Repositório do exercício, acessado em 2 de dezembro de 2026.
14. Camila Rosa. [Relato da live da 3 Pontos e dos desafios posteriores](https://pt.linkedin.com/posts/acamilarosa_github-leandrocfe3p-filament-d1-um-projeto-activity-7470482392575614976-90hb). Acessado em 2 de dezembro de 2026.
