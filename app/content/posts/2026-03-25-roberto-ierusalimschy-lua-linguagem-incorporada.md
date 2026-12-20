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

No início dos anos 1990, duas equipes que atendiam engenheiros da Petrobras esbarraram no mesmo limite. Uma ferramenta gráfica precisava preparar entradas rígidas para simuladores; outra configurava relatórios de perfis geológicos. As pequenas linguagens criadas para essas tarefas ganhavam pedidos de condicionais e layouts mais elaborados. Um arquivo de configuração estava se tornando programa. O [relato histórico dos criadores de Lua](https://www.lua.org/doc/hopl.pdf) explica como essas necessidades convergiram.

Roberto Ierusalimschy, Luiz Henrique de Figueiredo e Waldemar Celes começaram Lua em 1993. Queriam que uma aplicação pudesse carregar código e ser estendida por ele sem perder o controle do programa. Por isso, fizeram da linguagem uma biblioteca incorporada. Até o interpretador de linha de comando seria uma aplicação hospedeira.

## Uma linguagem que precisava caber nas aplicações existentes

A equipe do gerador de relatórios havia construído SOL, uma biblioteca em C que aceitava descrições de objetos e chamava funções registradas pela aplicação. A outra equipe trabalhava com DEL, voltada à entrada de dados, mas limitada quando usuários precisavam de estruturas de controle. Lua juntou programação procedural e descrição de dados sem abandonar a fronteira que funcionara em SOL: uma API pela qual um programa em C podia chamar a linguagem e receber chamadas dela.

A portabilidade era requisito concreto. Clientes usavam máquinas diferentes; uma linguagem dependente de uma plataforma dificultaria a distribuição das ferramentas. Os criadores consideraram Tcl, mas avaliaram que sua sintaxe e seus recursos para descrever dados não serviam bem às tarefas da época. Restrições brasileiras à importação de tecnologia também faziam parte do contexto em que o Tecgraf desenvolvia soluções próprias. Lua nasceu dessa combinação de problemas locais, não de um plano abstrato para substituir outras linguagens.

## A API em C moldou os conceitos de Lua

Uma aplicação hospedeira cria um estado Lua, carrega código, chama funções escritas em Lua e registra funções nativas para os scripts. Os criadores explicam em [*Passing a Language Through the Eye of a Needle*](https://www.lua.org/doc/cacm2011.pdf) como a API em C influenciou a linguagem. Tabelas podem representar listas, registros, módulos e objetos; funções são valores que podem ser guardados nelas. O programa em C pode construir esses valores sem precisar de uma interface nativa diferente para cada abstração.

Lua e C trocam valores por uma pilha virtual. A função em C lê argumentos por posição, empilha os resultados e informa quantos devolveu. Enquanto o código nativo manipula os valores, eles permanecem visíveis ao coletor de lixo. Ainda há cuidados com tempo de vida, mas os dois lados usam o mesmo protocolo. O [estudo posterior sobre o design de Lua](https://www.lua.org/doc/cacm2018.pdf) relaciona essa escolha à preferência por mecanismos simples que deixem políticas nas mãos da aplicação.

Erros também retornam ao programa ao redor. Uma chamada protegida permite tratar a falha de um script sem encerrar a aplicação. Carregar um trecho de código e executar a função resultante são etapas distintas, permitindo separar erro de compilação de falha durante a execução. Para um editor, simulador ou jogo, isso deixa à aplicação a decisão de continuar, informar o usuário ou descartar o script.

## Pequeno núcleo, responsabilidade maior para o hospedeiro

Implementação em C ISO, núcleo compacto e bibliotecas padrão limitadas facilitaram a inclusão em programas diferentes. A aplicação pode fornecer um alocador de memória e escolher quais bibliotecas carregar. Essa liberdade ajuda a controlar recursos e funcionalidades expostas. Também significa que integração com arquivos, objetos próprios, permissões e convenções de uso precisa ser projetada por quem incorpora Lua.

Esse ponto é importante para scripts não confiáveis. O [manual do Lua 5.5](https://www.lua.org/manual/5.5/manual.html) alerta para riscos do carregador de bibliotecas dinâmicas e de trechos binários preparados para derrubar o interpretador; oferece carregamento somente de texto para excluir estes últimos. Carregar Lua dentro de um processo não cria, por si, uma sandbox segura. A aplicação precisa decidir que funções nativas expor e como limitar o consumo de recursos.

A portabilidade tampouco elimina o custo de atualizar. O [histórico de versões](https://www.lua.org/versions.html) distingue correções dentro de uma versão, que preservam compatibilidade binária, de novas versões que podem alterar a API e exigir recompilação de aplicações e módulos C. Como diferentes hospedeiros definem suas próprias bibliotecas e convenções, scripts portáveis também precisam conhecer os limites oferecidos por cada aplicação.

Lua pedia relativamente pouco da aplicação e oferecia uma interface expressiva com C. Cada hospedeiro ainda decide se um script pode abrir arquivos, chamar a rede, modificar objetos ou falhar sem derrubar o serviço. A escolha de deixar esse controle com a aplicação nasceu de ferramentas específicas da Petrobras e continua definindo como Lua é incorporada.
