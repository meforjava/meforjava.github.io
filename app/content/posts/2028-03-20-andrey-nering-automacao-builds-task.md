---
title: "Repensando a automação de builds: como Andrey Nering criou o Task"
date: "2028-03-20"
excerpt: "A dificuldade de fazer o Make funcionar no Windows levou o engenheiro brasileiro Andrey Nering a criar um executor de tarefas em Go. A história do Task mostra o que é necessário para compartilhar comandos de build entre sistemas operacionais e onde as equipes ainda precisam considerar arquivos, ferramentas e diferenças entre plataformas."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

*Uma configuração frustrante no Windows levou Nering a repensar quais partes de um fluxo de build deveriam acompanhar um executor de tarefas.*

Quando Andrey Nering começou a desenvolver o Task em 2017, o Windows era seu sistema operacional principal. Conseguir uma cópia funcional do Make dava tanto trabalho que ele passou a enxergar ali um problema de design. As primeiras versões do Task procuravam o Bash. Um desenvolvedor que iniciasse a ferramenta pelo Git Bash podia obter uma interpretação da receita, enquanto um colega que tivesse apenas o Prompt de Comando do Windows podia obter outra. Uma ferramenta de automação criada para permitir que a equipe compartilhasse comandos já exigia que seus usuários concordassem quanto ao shell. [1] [2] [3]

Nering, engenheiro de software de Joinville, no sul do Brasil, escreveu o Task em Go e colocou as tarefas nomeadas no centro da interface. Um projeto podia registrar seus comandos de build, teste e lançamento em um arquivo YAML e permitir que os desenvolvedores os chamassem pelo nome. Isso dava ao projeto um lugar para descrever como o trabalho deveria ser executado. A pergunta mais difícil era quanto do ambiente o Task precisava carregar consigo para que a mesma tarefa rodasse em máquinas diferentes. [1] [2] [3]

O changelog do projeto data o Task 1.0.0 de 28 de fevereiro de 2017. Em abril, a versão 1.3.0 passou a usar o `mvdan/sh`, um interpretador de shell escrito em Go. O Task passou a interpretar sintaxe no estilo Bash no Windows sem depender de uma instalação do Bash. Projetos que usavam a sintaxe do Prompt de Comando precisaram adaptar suas receitas. Hoje, o Task distribui executáveis prontos para vários sistemas operacionais e arquiteturas. Assim, os desenvolvedores podem instalar o executor separadamente das ferramentas chamadas por suas receitas. [1] [3] [4] [5]

## O que significa uma tarefa

A escolha do que automatizar foi igualmente importante. No GNU Make, uma regra comum descreve um arquivo de destino, os arquivos dos quais ele depende e a receita que o atualiza. Se um cabeçalho muda, os pré-requisitos declarados corretamente permitem ao Make recompilar os arquivos objeto afetados e refazer o link do programa. O Make também pode executar ações nomeadas por meio de alvos `.PHONY`, que fazem nomes como `clean` serem tratados como ações mesmo quando existe um arquivo com esse nome. No Task, a ação nomeada é a unidade padrão. Uma tarefa pode rodar testes ou iniciar um servidor de desenvolvimento sem precisar explicar que arquivo cada operação produz. Esse ponto de partida combina com projetos em que o compilador ou o gerenciador de pacotes já cuida dos detalhes do build. [6] [7]

O Task também declara separadamente a ordem de execução e a necessidade de atualizar resultados. Imagine um repositório hipotético que gera um cliente de API antes de executar testes com ele. Se geração e testes forem listados como entradas irmãs em `deps`, poderão rodar ao mesmo tempo. Se os testes exigirem o cliente novo, o projeto pode chamar a geração e depois os testes, em ordem, sob `cmds`, ou tornar a geração uma dependência da tarefa de teste. O YAML torna essas relações visíveis, mas os mantenedores ainda precisam saber quais operações podem se sobrepor. [8]

Para tarefas que produzem arquivos, o método padrão de checksum do Task compara o conteúdo dos `sources` declarados com uma impressão digital salva e verifica se as saídas declaradas em `generates` existem. Uma tarefa de geração pode pular o trabalho quando o esquema e a configuração do gerador são iguais aos da execução anterior. Se a versão do gerador mudar sem constar entre as entradas, a verificação ainda pode aceitar a saída antiga. Também pode aceitar uma saída editada manualmente se as entradas continuarem iguais. Um arquivo de versão pode contemplar uma atualização do gerador se a tarefa acompanhar esse arquivo e usá-lo para selecionar o gerador. [8] [9]

## O shell era apenas a primeira dependência

Um interpretador comum dava à receita uma maneira consistente de expressar a operação. Mas o programa que a executaria ainda podia não estar disponível. O shell podia entender `cp source output`, por exemplo, enquanto uma máquina Windows sem `cp` no path ainda falharia ao copiar o arquivo. Em uma discussão no GitHub em abril de 2019, Nering apontou um obstáculo prático. As implementações em Go de utilitários básicos existentes até então costumavam ser executáveis independentes. O Task precisava de versões que pudesse chamar dentro de seu próprio processo. [1] [10]

O Task 3.45.3 trouxe um primeiro conjunto de utilitários básicos integrados para Windows em setembro de 2025. Nering adaptou utilitários do projeto u-root e trabalhou com o mantenedor do interpretador de shell em uma forma de encaminhar comandos a eles. A colaboração disponibilizou operações rotineiras, como a cópia de arquivos, dentro do binário do Task. Nering escreveu depois que o u-root reverteu as mudanças que permitiam importar os utilitários, deixando o Task preso a uma revisão antiga. Em 1º de dezembro de 2026, o Task 3.55.0 trouxe um substituto da biblioteca Turtle, da Charm. Essa versão passou a priorizar o Turtle no Windows e a usá-lo como alternativa para utilitários de sistema ausentes em outras plataformas. [1] [3] [11] [12]

Os projetos da Arduino ilustram os dois lados desse arranjo. O guia de contribuição do Arduino CLI usa o Task para disponibilizar comandos de build e teste. O build ainda exige Go, e a suíte completa de integração precisa de uma placa conectada a uma porta serial. Outro projeto, o Arduino App CLI, usa uma tarefa nomeada para atualizar a versão do executor em um arquivo Go. Seu Taskfile define uma forma do comando `sed` para Linux e Windows e outra para macOS. Um colaborador pode pedir a mesma operação nos três sistemas, e o projeto pode revisar a diferença entre plataformas junto com o restante do fluxo. [13] [14]

O primeiro build que falha em uma máquina nova ainda testa a transferência de trabalho que Nering queria melhorar. A falha pode estar em um utilitário fornecido pelo Task, em um compilador esperado pelo projeto ou em uma receita que pressupunha determinado sistema operacional. Descobrir qual componente precisa mudar faz parte de tornar um build portátil. O Taskfile dá à equipe um lugar para registrar essa decisão para a próxima pessoa que tentar executá-lo.



## Referências

1. Andrey Nering. [Announcing Built-in Core Utilities for Windows](https://taskfile.dev/blog/windows-core-utils). Task, 15 de setembro de 2025.
2. Andrey Nering. [Perfil no GitHub](https://github.com/andreynering).
3. Projeto Task. [Changelog](https://github.com/go-task/task/blob/main/CHANGELOG.md), especialmente as versões 1.0.0, 1.3.0 e 3.45.3.
4. Projeto Task. [Instalação](https://taskfile.dev/docs/installation#download-a-binary).
5. Daniel Martí e colaboradores. [Interpretador de shell em Go](https://github.com/mvdan/sh#shell-interpreter).
6. Free Software Foundation. [Manual do GNU Make](https://www.gnu.org/software/make/manual/make.html), seções sobre regras, pré-requisitos e alvos phony.
7. Projeto Task. [Visão geral do Task](https://taskfile.dev/).
8. Projeto Task. [Dependências e chamadas de tarefas](https://taskfile.dev/docs/guide/dependencies).
9. Projeto Task. [Verificações de atualização](https://taskfile.dev/docs/guide/up-to-date).
10. Projeto Task. [Support built-in shell commands for an improved Windows support](https://github.com/go-task/task/issues/197). Issue aberta no GitHub em 12 de abril de 2019.
11. Andrey Nering. [An Update On The Core Utilities For Windows](https://taskfile.dev/blog/an-update-on-the-coreutils). Task, 2026.
12. Projeto Task. [Notas de lançamento do Task v3.55.0](https://github.com/go-task/task/releases/tag/v3.55.0). 1º de dezembro de 2026.
13. Arduino. [Como contribuir para o Arduino CLI](https://arduino.github.io/arduino-cli/1.6/CONTRIBUTING/). Documentação do Arduino CLI 1.6.
14. Arduino. [Taskfile do Arduino App CLI](https://github.com/arduino/arduino-app-cli/blob/main/Taskfile.yml), tarefa `bump:runner-version`.
