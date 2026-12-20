---
title: "Jefferson Gonçalves: o que compartilhar e o que deixar na aplicação"
date: "2028-01-25"
excerpt: "Os kits Filakit, um campo de CEP e a correção de um contador de visitas mostram como Jefferson Gonçalves define os limites de seus pacotes Laravel."
category: "engineering"
type: "profile"
professional_name: "Jefferson Gonçalves"
professional_headline: "Como um desenvolvedor PHP brasileiro decide o que pertence a um pacote compartilhado e o que deve ficar em cada aplicação."
profile_format: "profile"
author: "Tech Chain Editorial"
draft: false
---

Um crawler visitava o site de Jefferson Gonçalves com um referenciador falsificado que parecia pertencer a um mecanismo de busca. O site contava essas requisições como visitas vindas da pesquisa. Gonçalves corrigiu a classificação no pacote `laravel-page-visits`, usado por sua própria aplicação, e a [versão 1.9.0](https://github.com/jeffersongoncalves/laravel-page-visits/releases/tag/1.9.0) passou a identificar esse tráfego como bot por padrão. Como ele [explica ao descrever a construção do site](https://jeffersongoncalves.dev.br/en/blog/um-site-montado-com-43-pacotes-proprios), atualizar a dependência levou a correção à sua aplicação e a deixou disponível para outros usuários do pacote.

Gonçalves, desenvolvedor PHP de Assis, faz essa escolha em vários projetos. Criou o Filakit, uma família de kits iniciais baseada em Laravel e Filament, e [publica outros pacotes](https://jeffersongoncalves.dev.br/en) que usa em suas aplicações. Seu leitor de README do GitHub funciona como biblioteca; as regras para reescrever links do próprio site ficam na aplicação. A divisão define o que chega por atualização de dependência e o que cada projeto precisa mudar por conta própria.

## Um ponto de partida com contas separadas

O [Filament organiza interfaces em painéis](https://filamentphp.com/docs/5.x/panel-configuration#introducing-panels). O [Filakit v5](https://github.com/jeffersongoncalves/filakitv5/releases/tag/5.11.2) inclui um painel administrativo em `/admin`, um painel de usuários autenticados em `/app` e um painel público. O [README do projeto](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/README.md) apresenta essa base. No código, os [painéis administrativo](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/app/Providers/Filament/AdminPanelProvider.php) e [do usuário](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/app/Providers/Filament/AppPanelProvider.php) usam guards diferentes do Laravel; a [configuração de autenticação](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/config/auth.php) associa um a `Admin` e outro a `User`.

Para uma equipe que precisa separar funcionários e clientes, essa escolha já vem implementada. Outra equipe talvez prefira um único modelo de conta com permissões diferentes, simplificando criação e recuperação de usuários. Em ambos os casos, entrar pelo painel certo não substitui as [regras de autorização sobre os recursos](https://filamentphp.com/docs/5.x/resources/overview#authorization): uma aplicação ainda precisa decidir, por exemplo, se um cliente pode editar um registro específico.

A [CLI do Filakit](https://filamentphp.com/plugins/jeffersongoncalves-filakit-cli) cria o projeto por meio do instalador do Laravel. Como acontece com [kits iniciais do framework](https://laravel.com/php/docs/13.x/starter-kits#how-do-i-upgrade), os arquivos de aplicação passam a pertencer ao novo projeto. A equipe pode alterá-los livremente, mas uma melhoria posterior no projeto de origem não será incorporada automaticamente a uma aplicação existente. Pacotes instalados pelo Composer têm outro ciclo: recebem versões próprias, que a aplicação pode atualizar.

## CEP: separar formulário de consulta

O campo de CEP mostra um limite menor e mais específico. O [Filament CEP Field 3.0.3](https://packagist.org/packages/jeffersongoncalves/filament-cep-field#3.0.3) formata o Código de Endereçamento Postal e pode preencher rua, bairro, cidade e estado nos campos escolhidos pela aplicação. Seu [componente de entrada](https://raw.githubusercontent.com/jeffersongoncalves/filament-cep-field/16d6331c303ad0c0d4055267cf5d1173d147b976/src/Forms/Components/CepInput.php) delega a busca ao pacote `laravel-cep`. Este [consulta o armazenamento local](https://raw.githubusercontent.com/jeffersongoncalves/laravel-cep/c558f56c6a7f4aedce10a98e82e2c3a9fe144a24/src/Models/Cep.php) antes de [tentar provedores externos](https://raw.githubusercontent.com/jeffersongoncalves/laravel-cep/c558f56c6a7f4aedce10a98e82e2c3a9fe144a24/src/Services/CepService.php), guardando o resultado quando encontra uma correspondência.

Outra aplicação pode usar a consulta de CEP sem instalar o Filament. Ainda precisa decidir o que fazer quando a busca falha. Nas versões examinadas, um CEP inexistente e a indisponibilidade de todos os provedores podem produzir a mesma mensagem se não houver resultado local. Em um pedido online, o primeiro caso pede correção do valor; o segundo pode pedir entrada manual do endereço. É a aplicação que decide se a consulta automática é uma ajuda ou uma condição para enviar o formulário.

## Compatibilidade também custa manutenção

O Filakit tem projetos iniciais para Filament 3, 4 e 5, e plugins como o campo de CEP mantêm linhas compatíveis com essas versões. Isso ajuda quem ainda não migrou, mas multiplica os lançamentos e testes necessários para uma correção. O [guia de migração do Filament 5](https://filamentphp.com/docs/5.x/upgrade-guide#running-the-automated-upgrade-script) alerta que plugins de terceiros podem precisar de atualização, substituição ou remoção temporária.

O cuidado com versões apareceu em outro pacote de Gonçalves. Ele [relatou um erro de tags](https://jeffersongoncalves.dev.br/en/blog/a-tag-que-o-packagist-recusou) no plugin Plausible Analytics: um cálculo reutilizou números já existentes em tags antigas com prefixo `v`. O [Composer interpreta versões de tags](https://getcomposer.org/doc/articles/versions.md#tags) sem tratar esse prefixo como uma versão distinta. Segundo Gonçalves, o Packagist rejeitou três tags; a [página de `v3.2.0`](https://github.com/jeffersongoncalves/filament-plausible/releases/tag/v3.2.0) aponta para a [substituta `3.5.0`](https://github.com/jeffersongoncalves/filament-plausible/releases/tag/3.5.0). Código pronto ainda precisava de uma versão publicável para chegar aos usuários.

A correção da classificação de bots pôde chegar a vários sites pelo mesmo pacote. Já o modelo de contas do Filakit serve como ponto de partida: cada equipe deve verificar se funcionários e clientes precisam mesmo de identidades separadas. Reutilizar código funciona melhor quando essa fronteira entre regra comum e decisão local fica clara.
