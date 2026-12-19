---
title: "Tecnologia que faz diferença: Jefferson Gonçalves e o ecossistema Filakit"
date: "2028-01-25"
excerpt: "Um campo de CEP brasileiro e um kit inicial para Laravel mostram como o desenvolvedor PHP Jefferson Gonçalves transforma tarefas recorrentes em ferramentas de código aberto — e a quem cabe mantê-las."
category: "engineering"
type: "profile"
professional_name: "Jefferson Gonçalves"
professional_headline: "Como um desenvolvedor PHP brasileiro decide o que pertence a um pacote compartilhado e o que deve ficar em cada aplicação."
profile_format: "profile"
author: "Tech Chain Editorial"
draft: false
---

Um crawler aparecia como tráfego de busca no site de Jefferson Gonçalves. Ele enviava um referenciador falsificado que parecia o hostname de um mecanismo de busca, e o site contabilizava as visitas como se pessoas tivessem chegado pelos resultados de pesquisa. Gonçalves escreveu que corrigiu essa classificação no `laravel-page-visits`, pacote que seu site usa para registrar o tráfego. A versão seguinte do pacote passou a marcar essas requisições como visitas de bots por padrão. A atualização da dependência levou a correção ao site dele e a disponibilizou para outras aplicações que usam o pacote. [1] [2]

Gonçalves, desenvolvedor PHP de Assis, no estado de São Paulo, criou uma família de kits iniciais de código aberto chamada Filakit, baseada em Laravel e Filament. Em um relato sobre a construção de seu site, descreve como identificou códigos de que precisava em mais de um lugar e extraiu as partes capazes de funcionar de forma independente. Seu leitor de README do GitHub, por exemplo, está em um pacote, enquanto as regras para reescrever links e direcioná-los às páginas dele permanecem no site. Os kits iniciais do Filakit e seus componentes instaláveis levam essa distinção para os projetos de outras pessoas. A forma como ele distribui cada parte determina quem precisa trabalhar quando ela muda. [1] [3] [4]

## Uma aplicação que começa com dois tipos de conta

O Laravel oferece aos desenvolvedores PHP um framework para aplicações web. O Filament fornece componentes de interface, como formulários e tabelas, e permite organizá-los em painéis, cada um com suas páginas e recursos. O kit inicial Filakit v5, de Gonçalves, inclui um painel administrativo em `/admin`, um painel para usuários autenticados em `/app` e um painel público para visitantes. Os dois painéis que exigem autenticação usam guards diferentes do Laravel. Ambos usam sessões, mas um consulta contas `Admin` e o outro, contas `User`. Assim, a separação entre identidades de funcionários e clientes já vem como ponto de partida. [5] [6]

Para uma equipe que já sabe que precisa de contas separadas, o kit torna o design concreto. Os desenvolvedores podem abrir a configuração dos painéis e ver qual modelo de conta sustenta cada login. Uma equipe cujos funcionários são usuários comuns com permissões adicionais talvez prefira um único modelo de conta, para simplificar a criação e a recuperação de contas. Qualquer uma das opções ainda exige regras sobre o que as pessoas autenticadas podem fazer. Uma aplicação que permite aos clientes editar seus próprios registros, por exemplo, precisa impor a propriedade dos dados mesmo quando todos entraram pelo painel correto. [6] [7]

A ferramenta de linha de comando do Filakit delega a criação do projeto ao instalador do Laravel. O código da aplicação do kit passa a integrar o novo projeto, onde a equipe pode modificá-lo junto com seu próprio código. Essa liberdade tem uma consequência. Uma mudança posterior na configuração de um painel do projeto original só chega a uma aplicação existente se seus desenvolvedores a incorporarem. As bibliotecas instaladas ainda podem receber atualizações pelo Composer, gerenciador de dependências do PHP. O kit dá aos novos projetos uma base comum, enquanto a responsabilidade cotidiana por esses arquivos passa a cada equipe. [4] [8]

## Definindo o limite em um CEP brasileiro

O Filament CEP Field, de Gonçalves, ilustra uma unidade menor de reutilização. Ele formata o Código de Endereçamento Postal brasileiro, o CEP, e pode preencher rua, bairro, cidade e estado. O desenvolvedor escolhe quais campos do formulário receberão esses valores. Na versão 3.0.3, o componente delega a consulta ao pacote separado `laravel-cep`, também criado por Gonçalves. Esse pacote consulta primeiro um banco de dados local. Se não encontra correspondência, tenta serviços externos em sequência e armazena o resultado quando a busca dá certo. Assim, o componente de formulário pode se concentrar na entrada e nos nomes dos campos, enquanto outra aplicação Laravel pode reutilizar a consulta sem adotar a interface de formulários do Filament. [9] [10]

Essa divisão também expõe uma decisão que cabe à aplicação. Nas versões examinadas, quando todos os provedores estão inacessíveis e não há correspondência local, o componente mostra a mesma mensagem de validação exibida para um CEP que nenhum provedor encontra. Em um formulário de pedido, essas situações podem pedir respostas diferentes. Um CEP digitado errado precisa ser corrigido; uma indisponibilidade temporária talvez justifique permitir que o cliente informe o endereço manualmente. A equipe da aplicação ainda precisa decidir se a consulta automática é uma conveniência ou uma exigência para enviar o formulário. [9] [10]

## Quando a mesma correção exige três lançamentos

O Filakit oferece projetos iniciais para o Filament 3, 4 e 5. Gonçalves também mantém linhas de lançamento separadas para vários plugins, inclusive o campo de CEP. Isso dá às equipes que usam versões antigas uma linha de pacotes compatível. Também cria mais lugares em que o mantenedor precisa aplicar e testar uma correção. E a atualização de um projeto ainda depende do conjunto completo de seus pacotes. O guia de migração para a versão 5 do Filament destaca plugins de terceiros que talvez precisem ser atualizados, substituídos ou removidos temporariamente. [1] [4] [9] [11]

Em novembro de 2026, esse trabalho ficou visível no histórico de versões do plugin Plausible Analytics, de Gonçalves. Segundo seu relato, um cálculo de versão capturou tags antigas do Git com prefixo `v` e gerou três tags cujos números de versão já estavam em uso. O Composer ignora o prefixo ao interpretar versões. Gonçalves informou que o Packagist rejeitou as três. A página da versão `v3.2.0` no GitHub ainda direciona os leitores à substituta, `3.5.0`, nessa linha. O código estava pronto, mas os usuários só puderam receber a atualização depois que o número da versão foi resolvido. [12] [13] [14]

A correção para o crawler funcionou como código compartilhado porque a regra podia valer para mais de um site. Decisões como manter contas separadas para funcionários dependem do funcionamento de cada organização e podem mudar com seu crescimento. O Filakit pode oferecer à equipe uma implementação concreta dessa escolha logo no primeiro dia. O teste dessa base vem depois, quando a equipe conhece suas próprias necessidades o bastante para modificá-la.



## Referências

1. Jefferson Gonçalves. [Um site montado com 43 pacotes próprios](https://jeffersongoncalves.dev.br/en/blog/um-site-montado-com-43-pacotes-proprios). 1º de dezembro de 2026.
2. Jefferson Gonçalves. [Versão 1.9.0 do `laravel-page-visits`](https://github.com/jeffersongoncalves/laravel-page-visits/releases/tag/1.9.0). 21 de novembro de 2026.
3. Jefferson Gonçalves. [Site profissional](https://jeffersongoncalves.dev.br/en). Acessado em 2 de dezembro de 2026.
4. Diretório de plugins do Filament. [Filakit CLI, de Jefferson Gonçalves](https://filamentphp.com/plugins/jeffersongoncalves-filakit-cli). Acessado em 2 de dezembro de 2026.
5. Filament. [Configuração de painéis](https://filamentphp.com/docs/5.x/panel-configuration#introducing-panels). Documentação da versão 5.x, acessada em 2 de dezembro de 2026.
6. Filakit v5. Versão 5.11.2, 13 de novembro de 2026. [Notas de lançamento](https://github.com/jeffersongoncalves/filakitv5/releases/tag/5.11.2), [README](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/README.md), [painel administrativo](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/app/Providers/Filament/AdminPanelProvider.php), [painel do usuário](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/app/Providers/Filament/AppPanelProvider.php) e [configuração de autenticação](https://raw.githubusercontent.com/jeffersongoncalves/filakitv5/0d0c31d036cd3b039c24959d1b0767af72b4b284/config/auth.php).
7. Filament. [Autorização de recursos](https://filamentphp.com/docs/5.x/resources/overview#authorization). Documentação da versão 5.x, acessada em 2 de dezembro de 2026.
8. Laravel. [Kits iniciais](https://laravel.com/php/docs/13.x/starter-kits#how-do-i-upgrade). Documentação da versão 13.x, acessada em 2 de dezembro de 2026.
9. Jefferson Gonçalves. Filament CEP Field, versão 3.0.3, 28 de outubro de 2026. [Metadados do pacote e tabela de compatibilidade](https://packagist.org/packages/jeffersongoncalves/filament-cep-field#3.0.3) e [código-fonte do componente de entrada](https://raw.githubusercontent.com/jeffersongoncalves/filament-cep-field/16d6331c303ad0c0d4055267cf5d1173d147b976/src/Forms/Components/CepInput.php).
10. Jefferson Gonçalves. Laravel CEP, versão 2.0.1. [Consulta local](https://raw.githubusercontent.com/jeffersongoncalves/laravel-cep/c558f56c6a7f4aedce10a98e82e2c3a9fe144a24/src/Models/Cep.php) e [alternância entre provedores](https://raw.githubusercontent.com/jeffersongoncalves/laravel-cep/c558f56c6a7f4aedce10a98e82e2c3a9fe144a24/src/Services/CepService.php).
11. Filament. [Guia de migração](https://filamentphp.com/docs/5.x/upgrade-guide#running-the-automated-upgrade-script). Documentação da versão 5.x, acessada em 2 de dezembro de 2026.
12. Jefferson Gonçalves. [A tag que o Packagist recusou](https://jeffersongoncalves.dev.br/en/blog/a-tag-que-o-packagist-recusou). 26 de novembro de 2026.
13. Composer. [Versões e restrições](https://getcomposer.org/doc/articles/versions.md#tags). Acessado em 2 de dezembro de 2026.
14. Jefferson Gonçalves. Versões do Filament Plausible, 8 de novembro de 2026. [v3.2.0 invalidada](https://github.com/jeffersongoncalves/filament-plausible/releases/tag/v3.2.0) e [substituta 3.5.0](https://github.com/jeffersongoncalves/filament-plausible/releases/tag/3.5.0).
