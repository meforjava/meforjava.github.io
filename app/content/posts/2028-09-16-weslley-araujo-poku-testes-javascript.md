---
title: "Poku e o desafio de testar JavaScript em três runtimes"
date: "2028-09-16"
excerpt: "Weslley Araújo criou o Poku para executar a mesma suíte no Node.js, Bun e Deno. Um teste travado do MySQL2 mostra o que o executor pode revelar e o que depende do próprio teste."
category: "engineering"
type: "profile"
professional_name: "Weslley Araújo"
professional_headline: "Como um desenvolvedor brasileiro tornou uma única suíte de testes utilizável em três runtimes JavaScript."
author: "Tech Chain Editorial"
draft: false
---

Um teste do MySQL2 falhava e deixava o processo em execução. O banco usado pelo colaborador se chamava `nodetest`; a asserção esperava `test`. Quando ela falhava, o código podia deixar de fechar a conexão, e o socket aberto mantinha o teste vivo. O colaborador [relatou o problema](https://github.com/sidorares/node-mysql2/issues/3859) e perguntou a Weslley Araújo, mantenedor do driver e criador de seu executor de testes, se o runner poderia encerrar o processo à força. Araújo apontou um risco: a medida esconderia o mesmo vazamento em um teste cujas asserções passassem.

O [perfil de Araújo](https://github.com/wellwelwel) reúne seu trabalho em código aberto. No Poku, ele procurou permitir que um teste rodasse quase como um script JavaScript comum, inclusive no Node.js, Bun e Deno. Para uma biblioteca que atende os três runtimes, compartilhar arquivos de teste reduz divergências entre suítes. O episódio do MySQL2 lembra que executar o mesmo arquivo é apenas uma parte da verificação: recursos abertos, estado compartilhado e permissões ainda importam.

## Teste como script

O [changelog do Poku](https://raw.githubusercontent.com/wellwelwel/poku/v2.7.1/CHANGELOG.md) registra a versão 1.0.0 em fevereiro de 2024, inicialmente com suporte ao Node.js; as [notas do primeiro lançamento](https://github.com/wellwelwel/poku/releases/tag/v1.0.0) documentam a execução de arquivos em processos separados. Dois dias depois, a versão 1.1.0 acrescentou Bun e Deno. No início de março, o projeto já tinha documentação em português brasileiro. Em uma [apresentação no Node Congress](https://gitnation.com/contents/creating-a-test-runner-what-happens-behind-the-tests), Araújo usou operações assíncronas sequenciais para explicar o design: quem já usa `await` em JavaScript deve poder usá-lo também no teste.

Um arquivo pode importar uma asserção e chamá-la no nível superior. Os auxiliares `describe` e `it` estão disponíveis quando ajudam a organizar casos maiores. A [filosofia documentada do Poku](https://poku.io/docs/philosophy) permite começar por uma comparação simples; um mantenedor também pode executar o arquivo isoladamente pelo runtime para investigar uma falha.

No modo padrão de [isolamento documentado para o Poku 4](https://poku.io/docs/documentation/poku/options/isolation), o executor inicia um processo filho por arquivo. Cada processo tem suas variáveis globais, cache de módulos e código de saída. O Poku coordena execução e relatório; o runtime carrega e executa o JavaScript. O [guia de testes entre plataformas](https://poku.io/docs/tutorials/cross-platform) descreve `tsx` para TypeScript no Node.js, enquanto Bun e Deno podem executar esses arquivos diretamente. Jobs separados de integração contínua ajudam a localizar em qual runtime uma falha ocorreu, inclusive quando ela aparece antes de qualquer asserção.

## O que um processo isolado não isola

O Poku não é a única opção. O [runner nativo do Node.js](https://nodejs.org/docs/latest-v24.x/api/test.html#test-runner-execution-model) também pode executar arquivos em processos filhos. O [runner do Deno](https://docs.deno.com/runtime/test/sanitizers/) pode detectar recursos de entrada e saída deixados abertos quando essa verificação está configurada. A vantagem de um executor comum aparece quando a equipe quer rodar os mesmos arquivos nos três ambientes. Diagnósticos específicos de cada runtime ainda podem complementar esse fluxo.

No MySQL2, o [patch de Araújo](https://github.com/sidorares/node-mysql2/pull/4094/files) separou preparação e encerramento das conexões das asserções nos testes afetados e preparou a suíte para execuções simultâneas. Separar processos JavaScript não separa o servidor MySQL que eles acessam: dois arquivos podem alterar o mesmo estado do banco ao mesmo tempo. Na versão 3.24.6, a [configuração de testes do Poku](https://raw.githubusercontent.com/sidorares/node-mysql2/v3.24.6/poku.config.js) executa arquivos unitários e de integração simultaneamente e reserva um grupo sequencial para testes globais, que exigem privilégios adicionais. O [Docker Compose de testes](https://raw.githubusercontent.com/sidorares/node-mysql2/v3.24.6/test/docker-compose.yml) define serviços separados para Node.js, Bun e Deno, cada um aguardando o MySQL.

O mesmo teste ainda cobre somente as condições escolhidas. A configuração do MySQL2 para Deno concede todas as permissões, enquanto uma aplicação pode operar sob as [permissões restritas do runtime](https://docs.deno.com/runtime/fundamentals/security/). O [teste de inspeção de colunas](https://raw.githubusercontent.com/sidorares/node-mysql2/v3.24.6/test/integration/connection/test-column-inspect.test.mts) agora obtém da configuração o nome esperado do banco. Quando executado, verifica o banco informado pelo driver contra aquele que a suíte usa.

A mesma asserção pode, portanto, fornecer evidência em três runtimes. Para interpretar uma execução bem-sucedida, o mantenedor ainda precisa saber quais testes rodaram, que recursos foram liberados e quais condições de banco e permissões eles representaram. O travamento inicial não era apenas um incômodo do runner: ele expôs uma parte do comportamento que a suíte precisava tratar.
