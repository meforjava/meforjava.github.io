---
title: "Inovação além da engenharia convencional: a história por trás do Poku"
date: "2028-09-16"
excerpt: "Weslley Araújo criou o Poku para que uma biblioteca pudesse fazer as mesmas verificações no Node.js, Bun e Deno. Um teste travado no driver MySQL2 mostra onde termina essa simplicidade e começa o trabalho de testar."
category: "engineering"
type: "profile"
professional_name: "Weslley Araújo"
professional_headline: "Como um desenvolvedor brasileiro tornou uma única suíte de testes utilizável em três runtimes JavaScript."
author: "Tech Chain Editorial"
draft: false
---

Em outubro de 2025, um colaborador do MySQL2 relatou que um teste do driver de banco de dados para JavaScript falhava e continuava em execução. O teste esperava um banco chamado `test`. O colaborador havia dado a ele o nome `nodetest` e, quando a asserção falhava, o código podia deixar de executar a etapa que fechava a conexão. Um socket aberto podia manter o processo de teste ativo. O colaborador perguntou a Weslley Araújo, um dos mantenedores do MySQL2 e criador de seu executor de testes, se o executor poderia forçar o encerramento. Araújo argumentou que isso poderia esconder o mesmo tipo de vazamento em um teste cujas asserções fossem bem-sucedidas. [1] [2]

Araújo criou o Poku em torno da ideia de que um teste poderia rodar quase como um script comum. Essa escolha permitiu executar os mesmos arquivos no Node.js, Bun e Deno. Também fez da duração do script uma informação que a execução do teste podia revelar. Para uma biblioteca que promete funcionar em vários runtimes, uma suíte compartilhada é mais útil quando faz as mesmas verificações em cada um deles e deixa visíveis as diferenças de execução.

## Um arquivo de teste que roda sozinho

O changelog do projeto situa o Poku 1.0.0 em 13 de fevereiro de 2024. A primeira versão documentava o suporte ao Node.js e executava os arquivos de teste em processos separados. Dois dias depois, a versão 1.1.0 acrescentou suporte a Bun e Deno. No início de março, o projeto já contava com documentação em português brasileiro. Araújo, desenvolvedor de código aberto radicado em São Paulo, descreveu mais tarde uma questão didática por trás desse design. No Node Congress de 2026, usou o exemplo de duas operações assíncronas que precisam rodar em sequência. Um desenvolvedor que já entende `await` deveria poder usá-lo para expressar essa sequência também em um teste. [2] [3] [4] [5]

No Poku, um arquivo pode importar uma asserção do pacote e chamá-la no nível superior. A asserção pode gerar um resultado no relatório sem estar envolvida por um teste nomeado. Arquivos maiores podem optar por auxiliares como `describe` e `it`. Quem está começando pode partir de uma comparação, enquanto um mantenedor pode executar um arquivo de teste isoladamente pelo runtime ao investigar uma falha. No modo isolado padrão documentado para o Poku 4, o executor inicia um processo filho para cada arquivo de teste e apresenta os resultados. Cada arquivo tem suas próprias variáveis globais, seu cache de módulos e seu código de saída. Assim, um teste que altera uma variável de ambiente do processo não afeta o ambiente dos demais arquivos de teste. [5] [6] [7]

Essa divisão atribui tarefas diferentes ao executor e ao runtime. O Poku coordena quais arquivos serão executados e como seus resultados serão apresentados. O runtime continua responsável por carregar os módulos e executar o JavaScript. Na configuração documentada do Poku, testes TypeScript no Node.js usam `tsx`, enquanto Bun e Deno podem executá-los diretamente. Manter jobs separados na integração contínua permite atribuir uma falha a uma execução específica. Um job ainda pode falhar antes de uma asserção por diferenças no carregamento, nas permissões ou na configuração. [7] [8]

## Onde termina o isolamento entre processos

Há motivos para usar o executor de testes nativo de um runtime. O Node.js já consegue executar cada arquivo de teste em seu próprio processo filho. O executor nativo do Deno pode verificar, quando configurado para isso, se um teste deixou recursos de entrada e saída abertos. Essa verificação pode revelar um vazamento mesmo quando as asserções passaram. O atrativo do Poku para uma biblioteca como o MySQL2 é poder usar um conjunto de arquivos e um executor comuns aos três runtimes. A escolha depende de a equipe precisar de uma maneira uniforme de verificar o comportamento da biblioteca, de um diagnóstico específico de determinado runtime ou de ambos. [7] [9] [10]

O desdobramento do travamento no MySQL2 ilustra outro limite. O pull request de Araújo, de fevereiro de 2026, separou a preparação e o encerramento das conexões das asserções nos testes afetados e trouxe mudanças para preparar a suíte para execuções simultâneas. Processos JavaScript separados ainda podem usar o mesmo servidor de banco de dados. Se dois arquivos atualizam o estado compartilhado do servidor ao mesmo tempo, cada um pode alterar o que o outro enxerga. A configuração de testes da versão 3.24.6 do driver executa arquivos de testes unitários e de integração simultaneamente e coloca os testes globais em um grupo sequencial, executado apenas quando o usuário do banco tem os privilégios necessários. Seu arquivo Docker Compose define serviços separados para Node.js, Bun e Deno, cada um configurado para esperar por um servidor MySQL antes de executar os testes. [1] [11] [12] [13]

Mesmo com os mesmos arquivos, uma execução bem-sucedida cobre apenas as condições escolhidas pelo projeto. A configuração de testes do MySQL2 para Deno concede todas as permissões do Deno. Uma aplicação que concede apenas acessos específicos tem outras condições a testar. O teste de inspeção de colunas que motivou o relato original agora obtém da configuração o nome esperado para o banco de dados. Quando essa asserção é executada, verifica se o driver informou o banco para o qual o teste foi configurado. O Poku permite obter essa evidência nos três runtimes com a mesma asserção. Para o mantenedor que lê os resultados, o valor da comparação ainda depende de saber quais testes de fato rodaram e em quais condições. [13] [14] [15]



## Referências

1. Colaboradores do MySQL2. Outubro de 2025 a fevereiro de 2026. [Testes podem ficar travados indefinidamente quando os recursos de conexão não são liberados após falhas de asserção](https://github.com/sidorares/node-mysql2/issues/3859).
2. Weslley Araújo. Acessado em 2 de dezembro de 2026. [Perfil no GitHub](https://github.com/wellwelwel).
3. Colaboradores do Poku. Versão 2.7.1, 27 de outubro de 2024. [Changelog do Poku](https://raw.githubusercontent.com/wellwelwel/poku/v2.7.1/CHANGELOG.md).
4. Colaboradores do Poku. 13 de fevereiro de 2024. [Notas de lançamento do Poku v1.0.0](https://github.com/wellwelwel/poku/releases/tag/v1.0.0).
5. Weslley Araújo. Node Congress, 26 de março de 2026. [Creating a Test Runner: What Happens Behind the Tests?](https://gitnation.com/contents/creating-a-test-runner-what-happens-behind-the-tests).
6. Colaboradores do Poku. Documentação da versão 4, acessada em 2 de dezembro de 2026. [Filosofia](https://poku.io/docs/philosophy).
7. Colaboradores do Poku. Documentação da versão 4, acessada em 2 de dezembro de 2026. [Isolamento de processos](https://poku.io/docs/documentation/poku/options/isolation).
8. Colaboradores do Poku. Documentação da versão 4, acessada em 2 de dezembro de 2026. [Testes em diferentes plataformas](https://poku.io/docs/tutorials/cross-platform).
9. Projeto Node.js. Documentação da versão 24, acessada em 2 de dezembro de 2026. [Modelo de execução do executor de testes](https://nodejs.org/docs/latest-v24.x/api/test.html#test-runner-execution-model).
10. Projeto Deno. Acessado em 2 de dezembro de 2026. [Verificações de recursos nos testes](https://docs.deno.com/runtime/test/sanitizers/).
11. Weslley Araújo. Pull request 4094 do MySQL2, incorporado em 19 de fevereiro de 2026. [Suporte da CI a execuções paralelas](https://github.com/sidorares/node-mysql2/pull/4094/files).
12. Colaboradores do MySQL2. Versão 3.24.6. [Configuração do Docker Compose para testes](https://raw.githubusercontent.com/sidorares/node-mysql2/v3.24.6/test/docker-compose.yml).
13. Colaboradores do MySQL2. Versão 3.24.6. [Configuração de testes do Poku](https://raw.githubusercontent.com/sidorares/node-mysql2/v3.24.6/poku.config.js).
14. Projeto Deno. Acessado em 2 de dezembro de 2026. [Segurança e permissões](https://docs.deno.com/runtime/fundamentals/security/).
15. Colaboradores do MySQL2. Versão 3.24.6. [Teste de integração de inspeção de colunas](https://raw.githubusercontent.com/sidorares/node-mysql2/v3.24.6/test/integration/connection/test-column-inspect.test.mts).
