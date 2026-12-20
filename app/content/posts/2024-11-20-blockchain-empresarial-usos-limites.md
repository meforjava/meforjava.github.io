---
title: "Onde o blockchain empresarial encontrou utilidade — e onde os pilotos perderam força"
date: "2024-11-20"
abstract: "Rastreabilidade de alimentos, credenciais digitais e liquidação financeira levaram o blockchain além das demonstrações. A pergunta mais difícil é se um registro compartilhado resolve um problema de coordenação a ponto de justificar seus custos de governança e integração."
excerpt: "Pilotos reais mostram um papel útil para registros compartilhados entre empresas e instituições. Também mostram por que entradas confiáveis, emissores reconhecidos, direitos legais e incentivos importam mais do que um registro imutável por si só."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

Em 2018, o Walmart pediu que fornecedores de verduras folhosas registrassem a rastreabilidade da fazenda à loja. Em 2022, bancos de quatro jurisdições fizeram pagamentos internacionais com valor real em uma plataforma compartilhada. Universidades europeias testavam credenciais acadêmicas verificáveis entre países. Os três casos avançaram além de uma demonstração, mas enfrentaram o mesmo limite: um registro compartilhado só ajuda quando as organizações concordam sobre **quem escreve, quem verifica e o que cada entrada significa**.

Um registro comum pode facilitar a coordenação. Ele não confirma sozinho se uma remessa foi rotulada corretamente, se uma universidade pode emitir um diploma ou se a transferência de um token tem validade jurídica. Em cada piloto, esses fatos ainda dependiam das instituições participantes.

## Rastreabilidade precisa de participantes e de dados confiáveis

A [solicitação do Walmart aos fornecedores em 2018](https://corporate.walmart.com/content/dam/corporate/documents/press-center/in-wake-of-romaine-e-coli-scare-walmart-deploys-blockchain-to-track-leafy-greens/press-release-leafy-greens-on-blockchain.pdf) buscava reconstruir rapidamente o caminho de produtos em uma resposta de segurança alimentar. O [relatório de 2020 da empresa](https://corporate.walmart.com/content/dam/corporate/documents/purpose/environmental-social-and-governance-report-archive/2020-environmental-social-and-governance-report.pdf) afirmou que a maioria dos fornecedores de verduras folhosas havia aderido. Isso é adoção em uma cadeia delimitada, não prova de que todos os produtos se tornaram rastreáveis. O poder de um varejista de exigir participação também distingue esse caso de redes setoriais voluntárias.

O TradeLens oferece um contraste. Maersk e IBM construíram uma plataforma de compartilhamento de informações de transporte marítimo, mas a [Maersk anunciou seu encerramento em 2022](https://www.maersk.com/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens/). Segundo a empresa, a tecnologia era viável; a colaboração necessária para uma rede comercialmente sustentável não se concretizou. Um registro pode funcionar e ainda não atrair participantes suficientes para fornecer dados sob regras comuns.

Mesmo com participantes, a qualidade das entradas permanece um problema. O [NIST explica](https://doi.org/10.6028/NIST.IR.8202) que uma blockchain pode não determinar se um dado fornecido por pessoa ou sensor corresponde ao evento real. Lote, localização e passagem entre empresas exigem identificação e captura corretas. Uma entrada imutável sobre o lote errado preserva o erro.

## Credenciais exigem reconhecer o emissor

Um [relatório da Comissão Europeia](https://publications.jrc.ec.europa.eu/repository/handle/JRC131202) descreveu testes em que estudantes apresentavam credenciais acadêmicas emitidas em um país a instituições de outro. Cerca de 20 universidades participavam de um projeto multiuniversitário da EBSI em 2022; a Universidade de Lille emitia credenciais digitais desde 2021. São experiências de emissão e verificação, não evidência de que a Europa tenha adotado um padrão universal de diplomas em blockchain.

A credencial pertence ao titular e pode ser assinada pela universidade. O registro compartilhado pode ajudar o verificador a saber se o emissor é reconhecido para aquele tipo de documento. A [estrutura de revogação da EBSI](https://ec.europa.eu/digital-building-blocks/sites/download/attachments/659621351/%28EBSI%29.%28Revocation%20Whitepaper%29.%28V1.0%29.pdf) mantém com o emissor o estado das credenciais emitidas a pessoas físicas e especifica que dados pessoais não são armazenados na EBSI. O registro tem uma função delimitada; universidade e verificador ainda precisam manter e consultar as regras de confiança e revogação.

## Liquidação financeira depende do direito por trás do token

No [piloto mBridge de 2022](https://www.bis.org/media-releases/20221026-bis-and-four-central-banks-complete-successful-pilot-real-value-transactions-cross-border-cbdc), 20 bancos comerciais fizeram 164 transações de pagamento e câmbio, somando mais de US$ 22 milhões, com valores reais em uma plataforma de moedas digitais de bancos centrais. O resultado demonstra operação no escopo do teste, não migração do sistema financeiro internacional.

Em Singapura, a autoridade monetária [anunciou o Project Guardian](https://www.mas.gov.sg/news/media-releases/2022/mas-partners-the-industry-to-pilot-use-cases-in-digital-assets) para testar ativos e depósitos tokenizados com instituições financeiras. Um dos desenhos usava um pool de liquidez com acesso restrito sobre blockchain pública: permissões institucionais e acesso à rede subjacente eram decisões distintas. Em [novembro de 2024, o regulador](https://www.mas.gov.sg/news/speeches/2024/tokenisation-in-financial-services-pathways-to-scale) ainda apontava falta de escala em toda a indústria e a necessidade de liquidez, ativos de liquidação comuns, interoperabilidade e padrões.

Uma assinatura criptográfica mostra qual chave assinou dados e se esses dados foram alterados. Não responde quem pode resgatar um ativo, qual direito ele representa nem quando a liquidação é definitiva. Essas regras precisam existir fora do registro e ser aceitas pelas instituições.

## Um registro compartilhado não substitui a rede que o sustenta

Nos três setores, um histórico sincronizado pode reduzir conciliações entre participantes independentes. Pode registrar eventos de remessa, indicar emissores confiáveis ou condicionar partes de uma troca financeira. O benefício depende do fluxo específico, da qualidade da entrada e do contrato entre os participantes.

Integrações, chaves, permissões, governança e sistemas convencionais em paralelo também precisam ser operados. O [Conselho de Estabilidade Financeira observou em 2024](https://www.fsb.org/2024/10/the-financial-stability-implications-of-tokenisation/) que a adoção publicamente observável da tokenização financeira ainda era muito baixa, embora crescente. Algumas vantagens propostas podiam ser obtidas com sistemas existentes, e manter duas infraestruturas elevava os custos iniciais. O relatório trata de ativos tokenizados, não diretamente do piloto de CBDCs mBridge; por isso, qualifica alegações gerais sobre as finanças sem medir aquele piloto.

Os casos indicam uma condição para novos testes: organizações independentes precisam compartilhar um estado auditável, fornecer dados confiáveis e aceitar regras de participação e efeitos legais. O TradeLens mostra o risco quando a colaboração comercial não se sustenta. A plataforma pode funcionar tecnicamente durante um piloto e ainda não encontrar uma rede disposta a mantê-la.
