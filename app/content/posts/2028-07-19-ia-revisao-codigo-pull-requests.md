---
title: "Código gerado por IA mudou a revisão de pull requests"
date: "2028-07-19"
excerpt: "Um pull request convincente pode chegar mais rápido do que a equipe consegue verificar seus efeitos. Revisores experientes precisam avaliar intenção, riscos e testes com atenção proporcional à consequência de um erro."
category: "engineering"
author: "Tech Chain Editorial"
draft: true
---

Um pull request chega com descrição clara, testes aprovados e código no estilo do repositório. Ainda assim, pode alterar uma regra de autorização, quebrar um deploy gradual ou incluir testes que repetem a premissa errada da implementação. Assistentes de IA tornam mais fácil produzir um patch convincente. Para o revisor, a pergunta continua sendo se aquela mudança pertence ao sistema e preserva os comportamentos que importam.

Isso desloca a atenção do desenvolvedor experiente para três pontos: **o que o autor pretendia mudar, quais evidências sustentam o patch e quais consequências aparecem fora do diff**. São perguntas antigas da revisão de código, agora submetidas a uma fila que pode crescer mais depressa do que a capacidade de compreender cada alteração.

## Mais mudanças não significam mais compreensão

Um [estudo longitudinal de 2026](https://www.microsoft.com/en-us/research/publication/ai-writes-faster-than-humans-can-review-a-longitudinal-study-of-an-enterprise-2x-mandate/) acompanhou 196.212 pull requests de 802 desenvolvedores em uma empresa com exigência explícita de produção. O número de pull requests incorporados por desenvolvedor chegou a 2,09 vezes a base anterior; a carga por revisor aproximadamente dobrou. A revisão automatizada ultrapassou a humana, enquanto as taxas de merge e reversão permaneceram estáveis. Os autores alertam que adoção e intensidade de uso da IA não foram atribuídas aleatoriamente. Os números descrevem aquela organização; não medem, por si, a manutenção futura do código nem provam que todos os defeitos foram encontrados.

A revisão já tinha objetivos além de detectar bugs antes da IA generativa. Um [estudo do Google sobre revisão moderna](https://research.google/pubs/modern-code-review-a-case-study-at-google/) usou entrevistas, pesquisa e logs de nove milhões de mudanças para examinar também a construção de entendimento compartilhado. Uma aprovação que ninguém consegue explicar depois transfere pouco desse conhecimento, mesmo quando o patch passa nos testes.

## Peça uma intenção que possa ser contestada

Antes de examinar uma mudança relevante, o revisor precisa saber que comportamento ela pretende alterar, o que deve permanecer verdadeiro, quais interfaces ou dados serão afetados e como o autor conferiu essas afirmações. Se um assistente produziu código ou testes, vale identificar quais partes foram verificadas e que dúvidas restaram. Uma descrição que apenas enumera arquivos modificados não responde a essas perguntas.

Considere um **exemplo hipotético**: um endpoint para atualizar o endereço de entrega. O caminho de sucesso pode funcionar e ainda permitir que uma pessoa altere o endereço de outra. Clientes antigos talvez dependam do formato anterior da resposta; pedidos em andamento talvez precisem manter o endereço original. O autor deve dizer quais comportamentos o patch muda. Sem isso, uma revisão detalhada das linhas não resolve a dúvida de produto.

O esforço pedido deve acompanhar o risco. Uma correção de texto requer pouca explicação. Mudanças em permissões, dados persistidos, pagamentos ou APIs públicas pedem uma descrição testável e alguém que conheça essa área do sistema. Separar alterações sem relação também ajuda a verificar cada afirmação sem disputar a atenção do mesmo revisor.

## Procure as premissas fora do diff

Um assistente pode produzir código coerente com os arquivos que recebeu e ainda ignorar uma regra mantida em outro serviço, uma restrição aprendida em incidente ou a sequência de um deploy. No exemplo do endereço, o revisor pode examinar quem chama o endpoint, de onde vem a identidade, o que o banco permite e como uma versão antiga do serviço tratará o novo campo.

Há casos concretos de valores plausíveis que exigem conferência externa. Um [preprint de 2026 sobre problemas em código gerado por IA](https://arxiv.org/abs/2611.32676) descreve uma correção de checksum inválido inserido durante uma atualização de OpenSSL. O código parecia uma troca rotineira de versão, mas o checksum dependia do artefato publicado. Os casos foram selecionados e atribuídos pelos participantes; o estudo não estima a frequência desse erro. Ele ilustra por que a revisão do estilo do patch não substitui a verificação de seus dados.

Em diffs de alta consequência, uma pergunta útil é: quais premissas causariam dano se fossem falsas? A migração preserva leituras durante a coexistência de versões? Uma rota alternativa contorna a autorização? Uma nova tentativa repete uma operação que deveria ocorrer uma vez? A chave de cache inclui todas as entradas da resposta? As perguntas variam com o sistema; uma lista fixa para “código de IA” não escolhe as mais importantes.

## Testes precisam de uma origem independente

Testes aprovados são evidência, mas um teste gerado a partir do mesmo entendimento equivocado da implementação pode confirmar o erro. No endpoint hipotético, testar a atualização pelo dono da conta não diz se outra pessoa consegue fazer o mesmo. Uma regra de autorização existente, um bug reproduzido ou um contrato com clientes antigos oferece um resultado esperado independente do patch. O revisor pode então pedir um caso negativo, uma verificação de compatibilidade ou uma intercalação de concorrência que realmente poderia refutar a implementação.

Um [estudo de 2024 sobre geração interativa guiada por testes](https://www.microsoft.com/en-us/research/publication/llm-based-test-driven-interactive-code-generation-user-study-and-empirical-evaluation/) observou que os 15 participantes que usaram a abordagem proposta tiveram maior probabilidade de avaliar corretamente o código gerado do que o grupo de comparação. A amostra pequena e a ferramenta específica limitam a generalização. O mecanismo, contudo, é prático: explicitar o comportamento esperado antes de aceitar o código dá ao revisor algo verificável para julgar.

A IA também pode ajudar na revisão. Em um [benchmark de agentes com bugs conhecidos](https://www.microsoft.com/en-us/research/publication/when-should-a-software-factory-be-lights-off-benchmarking-code-review-agents-on-bug-detection/), a melhor configuração identificou 71,9% dos bugs entre seus cinco principais comentários. O resultado caiu em mudanças complexas, falhas que exigiam contexto além do patch e repositórios privados com menos contexto disponível. Esse teste não cobre todos os defeitos de produção. Um [estudo de campo com ferramentas de revisão por IA](https://arxiv.org/abs/2505.16339) também registrou valor na ajuda contextual, junto com falsos positivos e dúvidas de confiança. Um comentário automático é uma pista: alguém precisa conferir se ele se aplica ao sistema.

## A atenção do revisor é parte da capacidade da equipe

Se a produção de patches acelera, acompanhe também a fila de revisão: tempo de espera, carga por pessoa, tamanho das mudanças e devoluções por falta de contexto ou teste. Compare esses sinais com defeitos e incidentes ao longo do tempo. Uma queda no tempo até o merge é ambígua quando cada revisor dispõe de menos atenção por mudança.

O autor pode fazer a primeira revisão do próprio patch, explicar seu comportamento e separar alterações independentes. A equipe pode reservar especialistas para permissões, dinheiro, contratos públicos e deploys delicados, enquanto trata mudanças rotineiras com uma verificação mais curta. A decisão não depende apenas de haver IA no processo; depende da consequência de uma premissa errada e da qualidade das evidências disponíveis.

O critério de merge deve ser defensável depois que o pull request sair da fila. Quando intenção, efeitos no sistema e testes independentes estão claros, a equipe consegue explicar por que aceitou o patch e o que precisará observar em produção.

**Declaração editorial:** o OpenAI Codex auxiliou na pesquisa de fontes, na análise e na redação deste artigo. Um editor humano ainda não aprovou suas afirmações, sua argumentação nem a assinatura para publicação.
