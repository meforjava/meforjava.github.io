---
title: "Sebastián Ramírez e o FastAPI: como declarações em Python orientam validação e documentação"
date: "2025-03-17"
excerpt: "Sebastián Ramírez criou o FastAPI para que as declarações em Python escritas pelos desenvolvedores para seus editores também orientassem a validação de requisições e a documentação da API. O design reduziu trabalho repetitivo e tornou o comportamento dessas declarações uma preocupação para todos os clientes do serviço."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

*Nota do editor: esta versão cita os resultados da pesquisa Python Developers Survey de 2024, [publicados em 18 de agosto de 2025](https://discuss.python.org/t/the-2024-python-developers-survey-results-are-here/102771), após a data de publicação do artigo, 17 de março de 2025. A data de publicação foi mantida.*

Antes de implementar o FastAPI, Sebastián Ramírez testou como seria declarar endpoints no PyCharm, no Visual Studio Code e em editores que usavam Jedi. Ele queria que o código já escrito para orientar o editor também definisse o que uma requisição HTTP podia conter. Uma anotação de tipo que informa ao desenvolvedor que um parâmetro deve ser inteiro poderia alimentar validação e documentação, evitando três descrições independentes da mesma interface. Ramírez [descreveu esse percurso em uma entrevista](https://realpython.com/interview-sebastian-ramirez/); o [PyPI registra o FastAPI 0.1.0](https://pypi.org/project/fastapi/0.1.0/) em dezembro de 2018.

O ganho era reduzir divergências entre código, validação e documento de API. O custo dessa proximidade aparece quando uma pequena mudança na declaração Python altera o contrato visto por clientes que nunca leem Python.

## A integração que motivou o framework

Ramírez havia combinado Flask, Marshmallow e Webargs em projetos anteriores. Com Flask-apispec, essa stack também podia gerar uma descrição OpenAPI. Seus geradores de projeto poupavam configuração inicial, mas deixavam às equipes as convenções e integrações de várias bibliotecas. A [história do FastAPI](https://fastapi.tiangolo.com/history-design-future/) e sua [comparação com alternativas](https://fastapi.tiangolo.com/alternatives/) mostram que a ideia de gerar documentação não surgiu do nada: o desafio era fazer uma declaração oferecer bom suporte ao editor, validação e documentação ao mesmo tempo.

O API Star, de Tom Christie, aproximou-se desse objetivo ao usar dicas de tipo para parâmetros e gerar OpenAPI. Ramírez ainda buscava modelos para corpos de requisição e integração com segurança. Quando o [servidor API Star deixou de ser o foco do projeto](https://github.com/encode/apistar#where-did-the-server-go), ele adotou o Starlette como base web e o Pydantic para processar e validar dados. O trabalho específico do FastAPI foi combinar essas peças de forma que a assinatura de uma rota tivesse um significado coerente em cada camada.

## Uma declaração lida por pessoas e por software

As [dicas de tipo da PEP 484](https://peps.python.org/pep-0484/) não são impostas pelo Python em tempo de execução. O FastAPI lê a assinatura da função HTTP, extrai parâmetros da requisição e usa modelos Pydantic para processar e validar dados. O [JSON Schema gerado](https://fastapi.tiangolo.com/tutorial/body-fields/) alimenta a descrição [OpenAPI 3.1](https://spec.openapis.org/oas/v3.1.0), que pode ser exibida na [interface interativa integrada](https://fastapi.tiangolo.com/). Outros times podem usar a descrição para entender o contrato ou gerar clientes em outra linguagem.

Considere uma API **hipotética** de reservas de estoque. Um modelo declara `quantity: int = Field(gt=0)`. O editor conhece o tipo; o Pydantic exige um inteiro maior que zero; o esquema publicado descreve a restrição. Um [modelo de resposta](https://fastapi.tiangolo.com/tutorial/response-model/) pode limitar os campos devolvidos a ID e estado, sem expor detalhes internos. Isso não resolve autorização nem concorrência: a aplicação ainda precisa decidir quem pode reservar e impedir que duas requisições válidas vendam a última unidade.

O suporte assíncrono segue a mesma ideia de preservar uma interface simples sem esconder a diferença operacional. Uma rota `async def` pode ceder o controle enquanto aguarda um driver assíncrono. Uma rota `def` comum é executada pelo FastAPI em um pool de threads. Como explica a [documentação sobre concorrência](https://fastapi.tiangolo.com/async/), uma chamada bloqueante feita diretamente em um handler assíncrono pode parar o event loop para outras requisições. A assinatura facilita declarar a rota; não dispensa conhecer o comportamento das bibliotecas chamadas dentro dela.

## Quando a dependência muda o contrato público

O FastAPI 0.100.0 [passou a aceitar Pydantic 2](https://github.com/fastapi/fastapi/releases/tag/0.100.0) ao lado da versão 1 em 2023. A [migração documentada pelo Pydantic](https://pydantic.dev/docs/validation/2.0/get-started/migration/#required-optional-and-nullable-fields) mostra uma diferença com impacto para clientes: um campo declarado `note: Optional[str]` sem valor padrão podia ser omitido na versão 1; na versão 2, sua presença é exigida, embora o valor possa ser `null`. Uma atualização de dependência podia rejeitar requisições antigas sem que a equipe alterasse a linha do modelo.

O OpenAPI gerado pode descrever corretamente o novo comportamento. Isso não atualiza os clientes existentes. Em uma API com consumidores lançados em ritmos diferentes, compare o esquema gerado com o anterior e teste requisições reais, inclusive a ausência de campos opcionais. Uma abordagem que parte do contrato OpenAPI pode estabilizar a revisão entre linguagens antes da implementação; uma que parte dos modelos Python mantém documentação e código próximos. Em ambas, o artefato público precisa de revisão quando uma dependência muda sua interpretação.

A adoção do FastAPI aparece na [Python Developers Survey de 2024](https://lp.jetbrains.com/python-developers-survey-2024/): 38% das respostas à pergunta sobre frameworks web o selecionaram, ante 21% em 2021; 42% dos participantes que o selecionaram em 2024 também selecionaram Django. A pesquisa recrutou participantes por canais da comunidade Python. Não mede participação de mercado nem explica por que alguém usou os dois frameworks. Indica que a ferramenta passou a conviver com alternativas estabelecidas entre os respondentes.

Ramírez começou perguntando o que um desenvolvedor teria de escrever para declarar um endpoint. A consequência mais importante dessa escolha pode ser vista fora do editor: um campo Python, um esquema publicado e a requisição de um cliente precisam continuar concordando ao longo das atualizações do serviço.
