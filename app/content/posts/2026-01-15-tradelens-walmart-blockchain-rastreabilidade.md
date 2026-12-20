---
title: "TradeLens e Walmart puseram o blockchain à prova nos registros das cadeias de suprimentos"
date: "2026-01-15"
abstract: "O TradeLens levou registros de transporte marítimo a uma plataforma compartilhada e depois foi encerrado. O Walmart acelerou o rastreamento da origem de alimentos. Os resultados diferentes mostram onde um registro distribuído ajuda e o que ele não consegue fornecer."
excerpt: "O TradeLens, da IBM, e o piloto de rastreabilidade de alimentos do Walmart testaram se um registro compartilhado poderia substituir documentos lentos e fragmentados. As questões decisivas foram captura de dados, identificadores, acesso e participação."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

Em 2022, Maersk e IBM [anunciaram o fim do TradeLens](https://www.maersk.com/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens/), uma plataforma de compartilhamento de eventos e documentos de transporte marítimo. Segundo a Maersk, ela era tecnicamente viável, mas não reuniu colaboração suficiente para se sustentar comercialmente. Em outro setor, o Walmart [relatou rastrear em 2,2 segundos](https://corporate.walmart.com/content/dam/corporate/documents/press-center/in-wake-of-romaine-e-coli-scare-walmart-deploys-blockchain-to-track-leafy-greens/press-release-leafy-greens-on-blockchain.pdf) a origem de um item que antes exigia sete dias de busca. O contraste é atraente, mas nenhum dos dois resultados explica, sozinho, o que o blockchain acrescentou.

Nos dois casos, o problema real era reunir registros criados por organizações diferentes. Um histórico distribuído pode facilitar a consulta e deixar alterações visíveis. Não consegue criar um evento que ninguém registrou, confirmar que uma caixa contém o lote declarado ou obrigar participantes a alimentar uma rede. Os projetos ajudam a separar o valor do registro do trabalho físico e institucional que o torna útil.

## No TradeLens, o desafio atravessava empresas concorrentes

Um contêiner pode passar por remetente, transportadora, porto, terminal, autoridade aduaneira e comprador. Cada parte guarda apenas um trecho do percurso. O [resumo técnico do TradeLens](https://www.maersk.com/~/media_sc9/maersk/local-information/files/west-central-asia/india/tradelens-solution-brief.pdf) descrevia marcos de transporte, documentos e permissões de acesso, com eventos enviados por diferentes participantes. A plataforma usava Hyperledger Fabric, uma rede permissionada, mas a visibilidade de cada documento ainda dependia das funções definidas pelos operadores.

Digitalizar um PDF e substituir o fluxo que o gerou são coisas diferentes. O TradeLens podia relacionar conhecimentos de embarque, faturas e eventos estruturados a um envio. Isso podia reduzir buscas manuais sem eliminar, por si, as etapas em papel ou os dados incompletos que chegaram à plataforma.

A rede chegou a operar em escala relevante. Em 2020, a [Maersk informou](https://www.maersk.com/news/articles/2020/10/15/tradelens-amid-surging-use-of-digital-solutions) que CMA CGM e MSC compartilhavam dados e que a plataforma continha informações relativas a quase metade da carga mundial transportada em contêineres marítimos. Essa é uma afirmação sobre cobertura de dados segundo a empresa, não sobre a eliminação de metade dos documentos em papel. O encerramento dois anos depois não prova incapacidade técnica de guardar eventos; expõe a dificuldade de manter uma colaboração comercial entre participantes com interesses diferentes.

## O Walmart podia definir uma cadeia mais estreita

O Walmart começava por uma pergunta operacional: durante uma investigação de segurança alimentar, quanto tempo leva para ligar um produto na loja à sua origem? Em um [relato da IBM sobre o piloto](https://developer.ibm.com/caas-storage/skillscollection/dna/live/explorer-blockchain/en/_attachments/Blockchain-Case-B-Walmarts-food-safety-solution-built-on-the-IBM-Blockchain-Platform.pdf), Frank Yiannas descreveu um exercício iniciado com uma embalagem de mangas. A redução de sete dias para 2,2 segundos era o tempo informado para consultar um caminho já registrado. Não mede o tempo para encontrar uma contaminação ou realizar um recolhimento.

Em 2018, Walmart e Sam's Club [pediram rastreabilidade até a fazenda](https://corporate.walmart.com/content/dam/corporate/documents/press-center/in-wake-of-romaine-e-coli-scare-walmart-deploys-blockchain-to-track-leafy-greens/press-release-leafy-greens-on-blockchain.pdf) aos fornecedores de verduras folhosas frescas. O [relatório de 2020](https://corporate.walmart.com/content/dam/corporate/documents/purpose/environmental-social-and-governance-report-archive/2020-environmental-social-and-governance-report.pdf) disse que a maioria havia aderido e que a exigência se estendia a pimentões verdes. Isso mostra avanço além do exercício inicial, mas não cobertura universal nem redução medida de doenças.

Um grande comprador pode impor requisitos aos fornecedores; um consórcio de transportadoras precisa negociar participação entre pares e concorrentes. É plausível que essa diferença tenha influenciado os resultados, mas os relatos públicos não a isolam como causa única. A exigência do comprador também transfere esforço de captura e integração aos fornecedores, ausente da medida de consulta rápida.

## O registro depende do vínculo com o produto físico

Para reconstruir uma rota, cada passagem precisa conservar identificador de produto ou lote, local, horário e relação entre o que foi recebido, transformado e enviado. O [padrão EPCIS da GS1](https://support.gs1.org/support/solutions/articles/43000755325-what-is-electronic-product-code-information-services-epcis-) descreve eventos de visibilidade em termos de o quê, quando, onde e por quê. Um vocabulário comum permite relacionar sistemas diferentes; blockchain não substitui a definição dos eventos.

Imagine um palete de verduras reembalado em caixas menores. Registrar apenas a chegada do palete não informa quais lotes entraram em cada caixa. A história pode ser criptograficamente íntegra e ainda não responder à pergunta do investigador. O [suporte do IBM Food Trust](https://www.ibm.com/support/pages/changing-data-already-ingested-ibm-food-trust) descreve corrigir um evento com uma nova versão sob o mesmo ID, preservando a anterior. Isso deixa a correção auditável; não comprova que a nova versão corresponde ao que aconteceu fisicamente.

O acesso também condiciona a participação. Uma transportadora pode precisar mostrar um documento à alfândega sem expor preços a uma concorrente. O TradeLens definia permissões por função; o [IBM Food Trust documenta integração com acesso controlado](https://www.ibm.com/docs/en/app-connect/13.0.x?topic=apps-food-trust). Quanto mais participantes contribuem, mais importante fica confiar na governança e na continuidade da plataforma. Se uma parte retém dados, o registro íntegro continua incompleto.

A [regra norte-americana de rastreabilidade de alimentos](https://www.fda.gov/food/food-safety-modernization-act-fsma/frequently-asked-questions-fsma-food-traceability-rule) aceita registros em papel ou eletrônicos e não exige blockchain. Seu foco está em códigos de lote e elementos de dados ligados a eventos definidos. Essa neutralidade ajuda a enquadrar a decisão: compare o fluxo completo, não apenas o mecanismo de consenso. Os sistemas capturam eventos sem redigitação? Preservam o mesmo identificador? Permitem exportar dados se a plataforma acabar?

O TradeLens mostrou que uma rede pode guardar eventos e ainda não alcançar colaboração duradoura. O Walmart mostrou o valor de ter um percurso registrado e pronto para consulta. Em ambos, a condição decisiva é a mesma: o evento correto precisa existir, estar ligado ao bem físico, ser acessível às partes autorizadas e continuar disponível quando alguém precisar agir.
