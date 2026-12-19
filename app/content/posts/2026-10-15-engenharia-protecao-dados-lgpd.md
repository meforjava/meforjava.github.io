---
title: "Os profissionais de engenharia que tornam real uma lei de proteção de dados"
date: "2026-10-15"
abstract: "Um registro corrigido pode continuar errado em uma exportação, um backup ou no sistema de um prestador de serviço. A LGPD brasileira estabelece obrigações relativas a dados pessoais; cabe aos profissionais de engenharia rastrear as cópias, impor decisões de acesso e comprovar que os sistemas protegidos podem ser recuperados."
excerpt: "Uma regra de privacidade falha na prática quando uma exportação esquecida, uma conta de serviço com acesso amplo ou um backup inutilizável a neutraliza. O trabalho de engenharia por trás da LGPD é concreto, testável e depende de decisões que o código não pode tomar sozinho."
category: "security"
type: "article"
author: "Tech Chain Editorial"
draft: false
---

Imagine um portal de benefícios hipotético. Uma pessoa corrige seu endereço na aplicação, mas uma exportação CSV feita durante a madrugada ainda leva o valor antigo a uma empresa contratada. O banco de dados parece correto. A carta seguinte vai para o endereço errado. A equipe não consegue dizer que outras cópias existem nem quando a contratada substituirá seu arquivo.

A Lei Geral de Proteção de Dados (LGPD) assegura às pessoas direitos relativos a seus dados e exige medidas de proteção contra acessos não autorizados e contra perda, alteração, divulgação e outros tratamentos inadequados, acidentais ou ilícitos. A maior parte de suas disposições entrou em vigor em 18 de setembro de 2020. Nada disso diz ao desenvolvedor onde o CSV está armazenado ou qual job o criou. Essas respostas precisam vir do sistema e das pessoas que o operam. [1]

## Encontre todas as cópias antes de prometer uma correção

A primeira tarefa de engenharia é rastrear um campo desde a coleta até o descarte. No portal de benefícios, isso significa identificar a requisição que coleta o endereço, a coluna do banco de dados, o job de exportação, o destino na empresa contratada, eventuais logs que contenham o endereço e o cronograma de backups. Um fluxo de correção que atualiza só a tabela principal dá à pessoa uma mensagem de sucesso enganosa. Um teste útil cria um registro, altera-o, executa a exportação e verifica o que o destinatário realmente recebe. O destinatário também precisa de um procedimento definido para aplicar correções e relatar falhas.

A coleta merece o mesmo cuidado. Se uma decisão de elegibilidade precisa confirmar um fato, talvez a aplicação não precise guardar uma cópia de cada documento usado para comprová-lo. Menos campos armazenados significam menos lugares para proteger, pesquisar, corrigir e, por fim, apagar. Sob a LGPD, as regras de finalidade, necessidade e armazenamento dependem do tratamento efetivo; alguns dados talvez precisem ser preservados por obrigação legal ou outra base aplicável. Gestores de produto e especialistas jurídicos devem decidir essas regras. Os profissionais de engenharia podem então associar cada campo e exportação a uma finalidade e a uma regra de retenção documentadas, tornando as exceções visíveis na implementação. [1]

Apagar é mais difícil do que remover uma linha. Um registro pode continuar em um backup até que ele expire, e uma exportação já enviada a outra organização segue seu próprio ciclo de vida. A equipe precisa saber quais repositórios podem ser pesquisados para atender a um pedido, quais destinatários devem receber instruções de correção ou exclusão e quais cópias retidas estão cobertas por uma exceção válida. A resposta pode variar conforme a categoria dos dados e a finalidade. As disposições da LGPD sobre direitos e retenção exigem essa distinção; não fornecem um prazo universal para exclusão. [1]

## Tome decisões de acesso no ponto de uso

Um usuário autenticado ainda pode ser a pessoa errada para ler um registro. O portal de benefícios pode permitir que um atendente consulte o caso que lhe foi atribuído, mas negar a um serviço de relatórios acesso aos documentos completos do requerente. Essa regra precisa estar no caminho da aplicação que fornece os dados, inclusive nos jobs em lote e nas APIs internas. Um limite de rede ou uma credencial de serviço compartilhada não consegue decidir se esta operação específica é permitida para este registro específico.

Uma solução prática dá a cada serviço uma identidade própria e verifica o agente, a operação e o recurso antes de devolver os dados. Os testes devem cobrir um caso reatribuído, uma conta desativada e um job de exportação que solicita um campo fora de sua finalidade aprovada. Logs podem registrar quem acessou um registro, quando e por qual serviço, sem copiar o conteúdo do registro para o log. Esses logs também precisam de controles de acesso e limites de retenção; caso contrário, a trilha de evidências vira mais um repositório não mapeado de dados pessoais. O Privacy Framework do NIST oferece práticas de inventário, controle de acesso e gestão de dados que podem ajudar a organizar esse trabalho. É uma orientação voluntária, não uma especificação de conformidade com a LGPD. [1] [2]

Essas verificações têm custos. Um modelo de permissões mais restrito exige responsáveis por acompanhar mudanças de função, e uma integração pode falhar quando seu acesso é reduzido. É preciso identificar a pessoa que aprova o acesso e ter uma forma de descobrir fluxos quebrados antes que os usuários dependam deles. O software só consegue impor uma política depois que alguém define quais usos são legítimos.

## Comprove que o sistema protegido pode se recuperar

Considere outro exemplo hipotético: um serviço de saúde durante uma falha de rede. Profissionais clínicos podem precisar do prontuário de um paciente enquanto o serviço central de autorização está indisponível. Dar acesso permanente a todos os funcionários também facilitaria consultas indevidas no dia a dia. Um caminho emergencial pode exigir uma justificativa declarada, limitar a duração e o escopo do acesso e enfileirar um evento de auditoria para revisão quando a conectividade voltar. Os profissionais clínicos e as autoridades de saúde precisam definir quando esse caminho é apropriado; os profissionais de engenharia podem testar se ele funciona nos modos de falha previstos para o serviço.

A criptografia cria outra dependência. Um backup só é útil se a organização conseguir restaurar os dados *e* as chaves necessárias para lê-los. Um exercício de recuperação deve usar um ambiente isolado, verificar se os registros restaurados são utilizáveis e medir a duração da operação. A rotação de chaves e a expiração de backups complicam esse exercício: uma chave desativada ainda pode ser necessária para um backup antigo retido. As orientações do NIST sobre gerenciamento de chaves tratam da proteção e recuperação de material criptográfico. O GDPR da União Europeia menciona expressamente a restauração em tempo hábil e testes regulares entre as medidas de segurança proporcionais ao risco; ele serve aqui como comparação, não como afirmação de que a lei europeia rege todos os serviços brasileiros. [3] [4]

A recuperação também expõe uma troca. Manter mais backups pode aumentar a chance de restaurar um estado antigo, mas prolonga a vida dos dados pessoais e aumenta o número de cópias a proteger. A decisão de retenção precisa de uma justificativa e de um responsável. Um job de backup bem-sucedido, por si só, não comprova que o serviço pode ser recuperado.

## Transforme um bom desenho em uma verificação repetível

Para repetir essas proteções, os profissionais de engenharia podem mapear os destinatários dos dados, testar acessos não autorizados e a propagação de correções, definir um caminho emergencial e demonstrar uma restauração. As organizações podem estender essas verificações a outros projetos, exigindo-as dos sistemas que constroem ou compram. Contratos de aquisição e compartilhamento de dados precisam definir quem cuida das correções nos sistemas seguintes e quem paga pelos testes recorrentes.

Essa manutenção é significativa. Exportações mudam, empresas contratadas são substituídas, contas de serviço acumulam permissões e planos de recuperação ficam desatualizados. Um lançamento que acrescenta um destinatário de dados deve provocar uma nova revisão do fluxo; uma alteração na política de backups ou chaves deve provocar outro teste de restauração. As equipes precisam de tempo para executar essas verificações e corrigir o que elas revelarem.

## Referências

1. Brasil. [Lei nº 13.709, de 14 de agosto de 2018 (LGPD), texto consolidado](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), especialmente os artigos 6º, 15 a 18, 37 e 46. Para a data de vigência, consulte a [explicação da Autoridade Nacional de Proteção de Dados](https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes).
2. National Institute of Standards and Technology. [*NIST Privacy Framework: A Tool for Improving Privacy through Enterprise Risk Management*, versão 1.0](https://csrc.nist.gov/pubs/cswp/10/nist-privacy-framework-version-10/final), janeiro de 2020.
3. Elaine Barker, National Institute of Standards and Technology. [*Recommendation for Key Management: Part 1 – General*](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final), SP 800-57 Parte 1 Rev. 5, maio de 2020.
4. Parlamento Europeu e Conselho. [Regulamento (UE) 2016/679 (GDPR)](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), especialmente o artigo 32.
