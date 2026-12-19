---
title: "Como Roberto Ierusalimschy projetou Lua para ser incorporada em qualquer lugar"
date: "2026-03-25"
excerpt: "Lua surgiu de duas ferramentas de engenharia da Petrobras que precisavam de mais do que arquivos de configuração. Ierusalimschy e seus colaboradores criaram uma linguagem cujos conceitos centrais funcionam por uma API em C, dando às aplicações liberdade para definir o que os scripts podem fazer — e deixando escolhas importantes para quem a incorpora."
category: "engineering"
type: "profile"
professional_name: "Roberto Ierusalimschy"
professional_headline: "Os criadores de Lua colocaram a aplicação hospedeira no centro do design e construíram uma linguagem pequena o suficiente — e uma interface completa o suficiente — para funcionar dentro dela."
author: "Tech Chain Editorial"
draft: false
---

No início dos anos 1990, engenheiros da Petrobras precisavam de ferramentas gráficas para duas tarefas pouco glamorosas: preparar entradas rigidamente formatadas para simuladores numéricos e configurar relatórios de perfis geológicos. No laboratório Tecgraf da PUC-Rio, as equipes responsáveis por essas ferramentas haviam criado pequenas linguagens separadas. Uma descrevia campos para entrada de dados; a outra, a disposição dos relatórios. À medida que os usuários pediam condicionais e layouts mais sofisticados, as duas linguagens se aproximavam do ponto em que um formato de configuração precisava se tornar uma linguagem de programação. [1]

Roberto Ierusalimschy, Luiz Henrique de Figueiredo e Waldemar Celes reuniram essas necessidades em 1993 para criar Lua. Eles não queriam substituir as aplicações de engenharia. Precisavam de código que essas aplicações pudessem carregar, chamar e estender em diferentes tipos de computador. Essa origem levanta uma pergunta ainda relevante para engenheiros que escolhem um sistema de scripts: do que uma linguagem precisa abrir mão, e o que sua aplicação hospedeira precisa assumir, para tornar a incorporação um objetivo central de design? A resposta de Lua foi disponibilizar alguns conceitos poderosos por uma interface em C e deixar a aplicação no comando do sistema ao redor. [1] [2]

## A aplicação veio primeiro

Ierusalimschy e Celes lideravam a equipe do gerador de relatórios, que criou o SOL para descrever objetos com atributos configuráveis. Seu interpretador já era uma biblioteca em C: a aplicação hospedeira o chamava e registrava callbacks para os tipos de objeto que entendia. A linguagem de entrada de dados, DEL, havia mostrado como uma aplicação gráfica podia servir a muitos fluxos de trabalho, mas seus usuários queriam estruturas de controle que ela não oferecia. Lua combinou programação procedural com a capacidade de descrever dados estruturados. Também preservou a importante ideia arquitetural do SOL: a linguagem seria uma biblioteca que uma aplicação em C poderia incorporar. [1]

A escolha foi moldada por restrições locais. Os clientes do Tecgraf usavam máquinas variadas, portanto a implementação precisava ser portátil. Os criadores consideraram Tcl, uma linguagem incorporável já consolidada, mas avaliaram que sua sintaxe, seus recursos para descrever dados e seu suporte a plataformas não atendiam às necessidades da época. O relato histórico deles também menciona restrições brasileiras à importação de tecnologia de computação como parte do contexto em que o Tecgraf construía suas próprias ferramentas. Lua nasceu desses requisitos práticos, e não de um plano para criar isoladamente uma linguagem universal. [1]

## Uma linguagem feita para atravessar a fronteira

Lua é, em si, uma biblioteca. Seu interpretador de linha de comando é um programa hospedeiro construído sobre essa biblioteca, e não um programa ao qual a biblioteca foi acrescentada depois. Uma aplicação em C cria um estado Lua, carrega código, invoca funções Lua e pode registrar suas próprias funções C para que os scripts as chamem. Essa ligação nos dois sentidos é a diferença essencial entre colocar um mecanismo de scripts em um processo e torná-lo útil para o processo. [2] [3]

A interface também moldou a linguagem. As tabelas de Lua podem representar registros, listas, módulos e objetos; funções são valores que podem ser armazenados nessas tabelas. A aplicação hospedeira não precisa de mecanismos separados na API em C para cada uma dessas abstrações. Ela pode criar uma tabela, inserir nela uma função C e entregar o valor resultante a um script. A equipe de Lua descreve sua preferência de design como fornecer mecanismos a partir dos quais os programadores constroem políticas. Nesse caso, menos formas especiais significavam menos funcionalidades da linguagem que a interface em C não conseguiria expressar. [2] [3]

Transferir valores por essa interface ainda exige cuidado. A API em C de Lua usa uma pilha virtual para argumentos, valores temporários e resultados. Uma função da aplicação hospedeira pode buscar um valor em uma posição, colocar um resultado na pilha e informar a Lua quantos resultados produziu. Manter um valor na pilha também o deixa visível para o coletor de lixo enquanto o código C trabalha com ele. Essa foi uma resposta deliberada ao problema de gerenciar o tempo de vida dos objetos da linguagem em código nativo; não elimina o trabalho na fronteira, mas dá a ambos os lados um protocolo comum. [2]

O tratamento de erros segue a mesma lógica centrada na aplicação hospedeira. Um script pode falhar sem obrigar a aplicação a terminar: uma chamada protegida devolve um erro para que ela o trate. Lua separa o carregamento de um trecho de código da execução da função resultante, permitindo à aplicação distinguir erros de compilação de falhas em tempo de execução. Para um gerador de relatórios, editor ou jogo, essa separação permite que o programa ao redor decida o que fazer quando um script do usuário falha. [2] [3]

## A portabilidade tem um custo

A implementação de Lua em C ISO, seu núcleo compacto e suas bibliotecas padrão limitadas facilitaram sua compilação para sistemas diferentes e sua inclusão em programas existentes. A aplicação hospedeira pode fornecer um alocador de memória ao criar um estado e decidir quais bibliotecas padrão carregar. Essas escolhas importam quando a aplicação tem um orçamento próprio de memória ou quer expor apenas serviços selecionados aos scripts. Elas também transferem trabalho a quem incorpora Lua: acesso a arquivos, integração com a plataforma, objetos da aplicação e convenções de uso precisam ser definidos para cada aplicação hospedeira. [3] [4]

Essa liberdade é especialmente importante quando os scripts não são confiáveis. Carregar Lua em um processo não cria, por si só, um limite de segurança. O manual de referência atual alerta que seu carregador de bibliotecas dinâmicas é inerentemente inseguro e que trechos binários construídos de propósito podem derrubar o interpretador; ele oferece um modo de carregamento somente de texto para excluir trechos binários. Uma aplicação que aceita código de outras pessoas precisa decidir quais bibliotecas e funções nativas expor e como limitar o uso de recursos. Lua fornece mecanismos para esse trabalho, não uma garantia pronta de que scripts arbitrários são seguros. [4]

“Incorporar em qualquer lugar” tampouco significa “atualizar sem trabalho”. O histórico de versões de Lua distingue lançamentos de correção dentro de uma versão, que preservam a compatibilidade binária, de novas versões, que podem mudar a API e exigir a recompilação das aplicações que a incorporam e dos módulos em C. Os criadores também reconhecem que a abordagem flexível de Lua para objetos pode produzir convenções incompatíveis entre aplicações, enquanto sua biblioteca enxuta torna menos cômoda a escrita de alguns programas independentes. Esses são custos de deixar cada aplicação hospedeira definir grande parte da experiência. [3] [5]

As ferramentas da Petrobras precisavam de uma linguagem capaz de servir a várias aplicações sem assumir o controle de nenhuma delas. Ierusalimschy e seus colaboradores responderam projetando tanto a linguagem quanto uma fronteira: tabelas e funções que o C podia manipular, uma pilha pela qual os valores podiam circular e um runtime que a aplicação hospedeira podia chamar nos próprios termos. Lua conseguiu se espalhar por sistemas muito diferentes porque seu núcleo exigia relativamente pouco deles. O que cada sistema permitia que Lua fizesse continuou sendo uma decisão de engenharia de quem a incorporava.



## Referências

1. Roberto Ierusalimschy, Luiz Henrique de Figueiredo e Waldemar Celes. 2007. [The Evolution of Lua](https://www.lua.org/doc/hopl.pdf). Anais da ACM HOPL III.
2. Roberto Ierusalimschy, Luiz Henrique de Figueiredo e Waldemar Celes. 2011. [Passing a Language Through the Eye of a Needle](https://www.lua.org/doc/cacm2011.pdf). *Communications of the ACM* 54(7).
3. Roberto Ierusalimschy, Luiz Henrique de Figueiredo e Waldemar Celes. 2018. [A Look at the Design of Lua](https://www.lua.org/doc/cacm2018.pdf). *Communications of the ACM* 61(11).
4. Lua.org. [Manual de referência do Lua 5.5](https://www.lua.org/manual/5.5/manual.html), seções 4 e 6.
5. Lua.org. [Histórico de versões](https://www.lua.org/versions.html).
