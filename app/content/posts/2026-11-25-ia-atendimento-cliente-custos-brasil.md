---
title: "Como empresas brasileiras podem usar IA no atendimento sem aumentar custos"
date: "2026-11-25"
excerpt: "A IA pode ajudar equipes de atendimento a resolver mais solicitações dentro do orçamento atual, mas somente se as empresas medirem resultados concluídos, limitarem a automação pouco confiável e considerarem os custos de encaminhamento e supervisão."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

Uma pergunta sobre o andamento de um pedido pode depender apenas de localizar um registro atualizado e explicá-lo. Uma contestação de cobrança exige outras verificações, julgamento e talvez uma correção. Agrupar as duas como “chamados resolvidos por IA” esconde a diferença entre trabalho que pode ser encurtado e trabalho que ficará mais caro se a resposta automática estiver errada.

Para uma operação brasileira com orçamento limitado, a unidade de comparação é o **custo por solicitação resolvida corretamente**. A porcentagem de conversas encerradas por um bot não mostra quantos clientes voltaram, quantos atendentes tiveram de corrigir respostas nem se uma pessoa conseguiu assumir um caso quando necessário.

## Comece por uma tarefa em que o atendente possa verificar

Um [estudo de Brynjolfsson, Li e Raymond](https://academic.oup.com/qje/article/140/2/889/7990658) acompanhou a introdução de um assistente que sugeria respostas a 5.172 profissionais de atendimento de uma empresa de software empresarial. Os atendentes podiam aceitar ou ignorar as sugestões. Naquele contexto, o acesso à ferramenta elevou em média 15% o número de questões resolvidas por hora. O ganho se concentrou nos menos experientes e de menor desempenho; os mais habilidosos tiveram pouco ganho de velocidade e pequena queda na qualidade das conversas.

O resultado indica que assistência pode ajudar, não que uma operação brasileira reduzirá despesas em 15%. O estudo não mediu o preço de uma implantação local, um bot público ou os deveres brasileiros de atendimento. Um piloto precisa comparar tempo remunerado, preço da ferramenta, integração, supervisão e trabalho causado por erros. Se a ferramenta libera capacidade mas as horas pagas continuam iguais, ela pode acomodar demanda maior sem nova contratação; isso é diferente de reduzir gasto atual.

Uma primeira implantação delimitada pode ajudar o atendente a localizar uma política aprovada, mostrar sua data e origem, resumir o histórico e rascunhar uma resposta. A pessoa verifica se o trecho corresponde ao caso. Automatizar diretamente para o cliente exige uma tarefa ainda mais bem definida: explicar uma política publicada ou informar o estado retornado por um sistema autorizado. O modelo pode redigir; o serviço de pedidos continua sendo a fonte da verdade.

Uma resposta fluente não comprova correção. Para uma cobrança contestada, registros ausentes ou incerteza devem levar a uma pessoa, com contexto preservado. O [perfil de riscos de IA generativa do NIST](https://doi.org/10.6028/NIST.AI.600-1) inclui respostas falsas apresentadas com confiança, vazamento de informação privada e injeção de prompts. Dar documentos ao modelo pode reduzir respostas sem base, mas não torna um texto obsoleto correto nem autoriza ler os dados de outro cliente.

## Uma base de conhecimento desatualizada amplia o erro

A equipe precisa saber quem aprova cada política, quando ela vale e como retirar a versão substituída. Um mecanismo de busca encontra com facilidade tanto o texto vigente quanto o antigo. Testes devem incluir perguntas sem material aprovado, solicitações ambíguas, abreviações e formas de expressão usadas nos canais em português brasileiro. Revise se a resposta cita o registro correto, se se abstém quando necessário e se encaminha ao destino adequado. Acessibilidade e um caminho funcional sem chat automatizado também entram no serviço.

O atendimento humano não pode ser apenas uma promessa na interface. O [Decreto brasileiro nº 13.135, de 2026](https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13135.htm) permite automação, inclusive IA, aos fornecedores em seu escopo e exige opção de atendimento humano em tempo real nas condições previstas. Trata também da continuidade da demanda e de não obrigar o consumidor a repetir uma solicitação já registrada, salvo motivo técnico fundamentado. Seu alcance inclui categorias definidas de produtos e serviços regulados pela União e serviços financeiros digitais sujeitos à supervisão do Banco Central; não se aplica indistintamente a toda empresa brasileira. As equipes abrangidas precisam conferir as condições exatas do decreto e regras setoriais.

Mesmo fora desse escopo, reiniciar um caso após a falha do bot transfere esforço ao cliente e normalmente cria outro contato. Um encaminhamento útil entrega ao atendente o pedido original, as evidências consultadas, as respostas já dadas e o motivo da transferência. Precisa fazê-lo sem expor dados além dos necessários.

A [LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) também entra no desenho: defina quais informações o fornecedor do modelo recebe, se conversas ficam armazenadas ou são usadas para treinamento, quem acessa logs e por quanto tempo. Autenticação e autorização pertencem à aplicação, não ao julgamento conversacional do modelo. A base legal e os deveres específicos dependem do tratamento efetivo; em certas circunstâncias a lei assegura revisão de decisões baseadas exclusivamente em tratamento automatizado.

## Meça a jornada, inclusive os retornos

Comece com poucos tipos frequentes de solicitação e uma base de comparação dos mesmos canais e períodos. Quando viável, mantenha um grupo comparável no fluxo anterior. Acompanhe solicitações resolvidas por hora remunerada, custo total por resolução, retorno de clientes, encaminhamentos, correções e tempo de espera. Revise amostras de conversas marcadas como resolvidas, inclusive para encontrar erros factuais e de privacidade. Separe perguntas simples de contestação de cobranças; uma média pode esconder piora nos casos difíceis.

Antes do piloto, defina o que o assistente pode responder, que evidência precisa encontrar e quando deve se abster. Compare o novo gasto com reduções reais, como menos horas extras ou menor terceirização. Uma empresa pequena pode obter mais valor corrigindo busca e respostas preparadas no help desk existente; uma operação com APIs confiáveis e políticas bem mantidas pode justificar mais automação. O preço por token, sozinho, não decide.

IA ajuda a manter o orçamento quando o custo do software e da revisão é compensado por menos esforço **para resolver bem** cada demanda. O caminho mais fácil de testar começa por assistência verificável aos atendentes e amplia a automação conforme os resultados locais. O sucesso é um problema encerrado para o cliente, não uma conversa encerrada pelo bot.
