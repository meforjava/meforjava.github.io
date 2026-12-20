---
title: "Privacidade em primeiro lugar após os escândalos de dados: o que realmente mudou no software"
date: "2025-07-20"
excerpt: "Os escândalos expuseram até onde os dados pessoais podiam chegar. Com o amadurecimento da aplicação do GDPR, a resposta mais importante passou dos avisos de privacidade às escolhas sobre coleta, rastreamento, retenção e aos sistemas necessários para comprovar que elas funcionam."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

O caso Cambridge Analytica expôs um problema que um aviso de privacidade não resolveria: dados coletados por um aplicativo alcançaram pessoas que nunca o instalaram. A [Comissão Federal de Comércio dos Estados Unidos (FTC)](https://www.ftc.gov/news-events/news/press-releases/2019/12/ftc-issues-opinion-order-against-cambridge-analytica-deceiving-consumers-about-collection-facebook) concluiu em 2019 que a empresa havia usado práticas enganosas para coletar dados de usuários do Facebook e criar perfis eleitorais. Em [acordo separado com o Facebook](https://www.ftc.gov/news-events/news/press-releases/2019/07/ftc-imposes-5-billion-penalty-sweeping-new-privacy-restrictions-facebook), a agência impôs multa de US$ 5 bilhões e exigências adicionais de supervisão. Eram medidas dos Estados Unidos, não decisões sob o GDPR. Mas a falha de engenharia atravessava fronteiras: uma plataforma perdera controle sobre dados em uma interface construída para terceiros.

O [GDPR europeu](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/) havia sido aprovado em 2016 e começou a valer em maio de 2018; não nasceu como resposta ao escândalo. Com fiscalização mais concreta, a pergunta para equipes de produto passou da redação de um aviso para o funcionamento do sistema: por que cada dado é coletado, para onde vai, quando deixa de ser necessário e como demonstrar que a escolha da pessoa foi respeitada?

## A fiscalização alcançou o desenho do produto

O GDPR estabelece limitação da finalidade, minimização e limitação do armazenamento. O artigo 25 trata de proteção desde a concepção e por padrão; outros dispositivos disciplinam registros de tratamento e avaliações de impacto em situações de risco. As [orientações do Comitê Europeu para a Proteção de Dados (EDPB)](https://www.edpb.europa.eu/documents/guideline/guidelines-42019-on-article-25-data-protection-by-design-and-by-default_en) reforçam a necessidade de medidas efetivas. Esses deveres têm alcances e exceções distintos. Em conjunto, exigem que uma equipe consiga localizar destinatários, definir retenção e avaliar uma nova finalidade antes de reutilizar informações pessoais.

A questão pode atingir o modelo de receita. Em 2023, a [autoridade irlandesa de proteção de dados](https://dataprotection.ie/en/news-media/data-protection-commission-announces-conclusion-two-inquiries-meta-ireland) concluiu que a Meta não podia usar a necessidade contratual como base legal para aquele tratamento de publicidade comportamental no Facebook e no Instagram, aplicando multas que somavam € 390 milhões. A decisão tratou de uma base legal e de serviços específicos; não proibiu toda publicidade personalizada. Para o produto, mostrou que a base legal não pode ser um rótulo escolhido apenas depois de desenhado o fluxo de anúncios.

Em 2024, o [parecer do EDPB sobre modelos “consentir ou pagar”](https://www.edpb.europa.eu/documents/opinion-of-the-board-art-64/opinion-082024-on-valid-consent-in-the-context-of-consent-or_en) afirmou que, na maioria dos casos analisados, a escolha entre publicidade comportamental e tarifa não produziria consentimento válido para grandes plataformas. Recomendou considerar uma alternativa gratuita sem essa publicidade. Um parecer orienta a aplicação das regras; não torna todo modelo de assinatura ilegal. Ele obriga a perguntar se o produto continua funcionando quando determinado uso de dados é recusado.

A interface de cookies é outra camada. A [CNIL francesa descreveu ações](https://www.cnil.fr/en/evolution-practices-web-regarding-cookies-cnil-evaluates-impact-its-action-plan-0) contra práticas que tornavam mais fácil aceitar rastreamento do que recusá-lo. Essas ações aplicavam regras francesas de ePrivacy, não eram multas do GDPR. A escolha sobre ler ou armazenar dados no dispositivo e a base legal para tratar depois dados pessoais são questões relacionadas, mas diferentes.

A CNIL também mediu uma mudança limitada: entre os mil sites mais visitados na França, a proporção que colocava mais de seis cookies de terceiros antes de qualquer ação do usuário caiu de 24% em janeiro de 2021 para 12% em agosto de 2022. A medida observa cookies naquele conjunto de sites. Não comprova conformidade geral, a ausência de outras formas de rastreamento nem uma causa única para a queda.

## O trabalho real ocorre nos caminhos dos dados

Imagine uma equipe **hipotética** que quer enviar eventos detalhados de uso a um fornecedor de analytics para melhorar a experiência inicial. Antes de criar um banner, precisa definir quais eventos respondem à pergunta de produto, se um identificador persistente é necessário, quais países e subcontratados receberão dados, quanto tempo os registros ficarão guardados e o que acontece quando uma pessoa muda sua escolha.

Coletar menos eventos, separar telemetria operacional de publicidade e usar dados agregados quando suficientes pode reduzir exposição. Há custos: menos detalhe pode limitar experimentos ou análise de fraude; retenção curta pode dificultar investigações. Pseudonimização reduz vínculo direto com uma pessoa, mas não necessariamente tira os dados do alcance do GDPR. A medida adequada depende da finalidade e do risco, não de maximizar uma única métrica de coleta.

O caminho completo costuma ser maior do que a aplicação principal: navegador, endpoint, fila, warehouse, SDK de fornecedor e exportações. Excluir a conta não apaga automaticamente todas essas cópias. Um desenho defensável identifica responsáveis por cada destino e testa como pedidos válidos de correção ou exclusão se propagam quando exigidos. Backups e obrigações de retenção pedem tratamento explícito; prometer que todo byte desaparece de imediato pode ser falso.

Plataformas de consentimento, catálogos de dados e sistemas de solicitações ajudam a coordenar esse trabalho. Não garantem que um SDK obedeça à preferência, que o catálogo conheça uma exportação informal ou que uma exclusão funcione em todos os processadores. A evidência está no comportamento testado do software.

“Privacidade em primeiro lugar” faz sentido quando altera o caminho dos dados antes que eles se espalhem: um evento que deixa de ser coletado, um destino reduzido, retenção imposta ou uma funcionalidade que permanece utilizável após a recusa. Uma tela mostra a escolha ao usuário. A arquitetura determina se a escolha é efetiva, dentro das regras aplicáveis à finalidade e à jurisdição.
