---
title: "Sebastián Ramírez e o FastAPI: como declarações em Python orientam validação e documentação"
date: "2025-03-17"
excerpt: "Sebastián Ramírez criou o FastAPI para que as declarações em Python escritas pelos desenvolvedores para seus editores também orientassem a validação de requisições e a documentação da API. O design reduziu trabalho repetitivo e tornou o comportamento dessas declarações uma preocupação para todos os clientes do serviço."
category: "engineering"
author: "Tech Chain Editorial"
draft: false
---

*O framework nasceu do esforço de manter aquilo que um serviço Python aceita em sintonia com o que informa a seus clientes.*

*Nota do editor: esta versão cita os resultados da pesquisa Python Developers Survey de 2024, [publicados em 18 de agosto de 2025](https://discuss.python.org/t/the-2024-python-developers-survey-results-are-here/102771), após a data de publicação do artigo, 17 de março de 2025. A data de publicação foi mantida.*

Antes de escrever a implementação do FastAPI, Sebastián Ramírez testou diferentes formas de declarar uma API no PyCharm, no Visual Studio Code e em editores que usavam o mecanismo de autocompletar Jedi. Ele decidia o que os desenvolvedores teriam de escrever para cada endpoint. Se uma função Python esperava um inteiro, o editor já podia usar uma anotação de tipo para detectar alguns erros. Ramírez queria que o framework usasse a mesma informação para verificar as requisições recebidas e explicar o endpoint às pessoas que o chamavam. O PyPI registra o lançamento do FastAPI 0.1.0 em 8 de dezembro de 2018. [1] [2] [3]

O design enfrentava um problema que crescia a cada endpoint. Quando um serviço descreve o mesmo campo no código, nas regras de validação e na documentação, toda mudança cria vários pontos em que algo pode dar errado. Ramírez colocou as declarações compartilhadas por esses trabalhos no código que os desenvolvedores já precisavam escrever. Essa escolha facilitou manter serviço e documentação sincronizados. Também significou que uma edição comum em Python podia se tornar uma alteração na interface pública.

## O framework que ele tentou evitar escrever

Ramírez lembra de uma sequência de projetos em startups que o levavam repetidamente ao mesmo trabalho de integração. Uma de suas combinações preferidas usava Flask para a aplicação web, Marshmallow para os esquemas de dados e Webargs para processar entradas. A extensão Flask-apispec reunia essas partes e já conseguia gerar uma descrição OpenAPI a partir dos esquemas. Ele criou geradores de projetos sobre essa stack para oferecer às equipes um ponto de partida comum. O gerador reproduzia a configuração, mas cada equipe ainda precisava lidar com as convenções de várias bibliotecas. [1] [4]

O API Star, de Tom Christie, chegou mais perto do que Ramírez buscava. Seu servidor usava dicas de tipo do Python para parâmetros de API e podia gerar uma descrição OpenAPI. Ramírez ainda queria modelos do corpo da requisição que oferecessem ao editor as mesmas informações de tipo e lembra que precisava de integração com mecanismos de segurança antes de substituir sua configuração baseada em Flask. Quando Christie transformou o API Star em um conjunto de ferramentas para trabalhar com descrições de APIs e passou a se dedicar ao Starlette, Ramírez adotou o novo projeto como base. O Starlette forneceu as rotas e a camada web assíncrona. O Pydantic forneceu processamento, validação e esquemas de dados a partir de modelos anotados. O trabalho de Ramírez foi fazer essas partes concordarem sobre o significado da declaração de uma rota. [2] [4] [5]

## O que uma declaração pode fazer

O próprio Python não impõe anotações de tipo durante a execução. O FastAPI lê a assinatura de uma função registrada como endpoint HTTP para determinar quais valores extrair da requisição. Um parâmetro anotado com um modelo Pydantic pode representar o corpo JSON. O Pydantic processa e valida esses dados antes de entregá-los ao endpoint. O FastAPI usa o JSON Schema do modelo para descrever o corpo no OpenAPI, que, por sua vez, alimenta a interface Swagger UI integrada. Um desenvolvedor pode experimentar uma requisição no navegador, e outra equipe pode usar o mesmo documento OpenAPI para gerar código cliente em outra linguagem. [6] [7] [8] [9]

Considere uma API hipotética de estoque. Um modelo de requisição pode declarar o campo `quantity` como `quantity: int = Field(gt=0)`. O editor enxerga um inteiro. O Pydantic impõe o limite inferior, e o esquema gerado descreve um inteiro positivo. Um modelo de resposta declarado pode filtrar os dados de saída para expor o ID e o estado da reserva, mantendo campos internos fora do JSON. O serviço ainda precisa decidir quem pode reservar estoque e garantir que duas requisições válidas não reservem a última unidade ao mesmo tempo. Essa decisão depende de quem chamou e de estado compartilhado entre requisições. [7] [8] [10]

A mesma atenção ao código escrito pelos desenvolvedores moldou o uso do Starlette pelo FastAPI. Uma rota escrita com `async def` pode aguardar uma chamada ao banco feita por um driver assíncrono, dando ao event loop tempo para executar outras requisições. O FastAPI executa uma rota `def` comum em um pool de threads, permitindo usar um driver síncrono sem alterar a declaração de requisição e resposta. A distinção continua importante dentro da rota. Uma chamada bloqueante feita diretamente em um handler assíncrono pode travar o event loop para as outras requisições atendidas ali. [4] [11]

## Quando uma dependência muda o contrato

A relação entre o modelo Python e a API pública ficou especialmente visível em 2023, quando o FastAPI 0.100.0 passou a oferecer suporte ao Pydantic 2 ao lado da versão 1. Considere uma reserva de estoque com um campo declarado como `note: Optional[str]` e sem valor padrão explícito. O Pydantic 1 permitia omitir `note` da requisição. O Pydantic 2 exige a presença do campo e aceita `null` como valor. Atualizar o Pydantic poderia, portanto, fazer o serviço rejeitar requisições de clientes existentes mesmo que as declarações de rota e modelo permanecessem iguais. O esquema gerado poderia descrever corretamente a nova exigência. Os clientes existentes ainda enviariam as requisições antigas. [12] [13]

Esse acoplamento pesa mais quando os consumidores de uma API seguem cronogramas de lançamento diferentes. Uma equipe que começa pelo OpenAPI pode acordar um contrato independente de linguagem antes de implementar o serviço. Isso oferece às equipes clientes algo estável para revisar cedo e deixa à equipe do servidor o trabalho de verificar a conformidade. Uma equipe que começa pelos modelos Python do FastAPI pode manter as mudanças rotineiras na documentação ligadas à implementação. Ainda assim, pode revisar o documento OpenAPI gerado como artefato de lançamento e testar requisições representativas dos clientes existentes. Uma comparação entre esquemas sinalizaria que `note` passou a ser obrigatório. Um teste no nível HTTP mostraria o que acontece com o cliente que o omite. [9] [12] [13]

## Um framework que encontrou espaço ao lado dos demais

Na Python Developers Survey, realizada pela Python Software Foundation e pela JetBrains, o FastAPI apareceu em 21% das respostas à pergunta sobre frameworks web em 2021 e em 38% em 2024. A tabela de uso combinado de 2024 mostra que 42% dos participantes que selecionaram FastAPI também selecionaram Django. A pesquisa recrutou participantes por canais da comunidade Python e reflete as pessoas que escolheram responder. As respostas não explicam por que escolheram determinado framework nem se usaram ambos no mesmo projeto. Mostram, porém, que muitos participantes usavam FastAPI ao lado de uma alternativa já consolidada. [14]

Ramírez começou testando como uma declaração aparecia no editor. Quando o FastAPI transforma essa declaração em um contrato público, seus leitores mais importantes talvez sejam pessoas que nunca verão o código Python. Elas sentem o efeito do design nas requisições que seus softwares conseguem continuar fazendo à medida que o serviço evolui.



## Referências

1. Ricky White. [Entrevista da comunidade Python com Sebastián Ramírez](https://realpython.com/interview-sebastian-ramirez/). Real Python, 7 de junho de 2021.
2. Projeto FastAPI. [História, design e futuro](https://fastapi.tiangolo.com/history-design-future/).
3. Python Package Index. [FastAPI 0.1.0](https://pypi.org/project/fastapi/0.1.0/). 8 de dezembro de 2018.
4. Projeto FastAPI. [Alternativas, inspiração e comparações](https://fastapi.tiangolo.com/alternatives/).
5. Encode. [Projeto API Star e situação do servidor API Star](https://github.com/encode/apistar#where-did-the-server-go).
6. Guido van Rossum, Jukka Lehtosalo e Łukasz Langa. [PEP 484 – Type Hints](https://peps.python.org/pep-0484/). Propostas de aprimoramento do Python, 2014.
7. Projeto FastAPI. [Documentação do FastAPI e documentação interativa da API](https://fastapi.tiangolo.com/).
8. Projeto FastAPI. [Corpo da requisição: campos](https://fastapi.tiangolo.com/tutorial/body-fields/).
9. OpenAPI Initiative. [Especificação OpenAPI v3.1.0](https://spec.openapis.org/oas/v3.1.0). 15 de fevereiro de 2021.
10. Projeto FastAPI. [Modelo de resposta e tipo de retorno](https://fastapi.tiangolo.com/tutorial/response-model/).
11. Projeto FastAPI. [Concorrência e async/await](https://fastapi.tiangolo.com/async/).
12. Projeto FastAPI. [Notas de lançamento do FastAPI 0.100.0](https://github.com/fastapi/fastapi/releases/tag/0.100.0). Julho de 2023.
13. Projeto Pydantic. [Guia de migração para o Pydantic 2 sobre campos obrigatórios, opcionais e anuláveis](https://pydantic.dev/docs/validation/2.0/get-started/migration/#required-optional-and-nullable-fields).
14. Python Software Foundation e JetBrains. [Resultados da Python Developers Survey 2024](https://lp.jetbrains.com/python-developers-survey-2024/), tabelas de frameworks e bibliotecas e metodologia.
