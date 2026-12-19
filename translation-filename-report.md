# Relatório de renomeação dos artigos traduzidos (pt-BR)

## Resultado

| Item | Total |
| --- | ---: |
| Artigos traduzidos encontrados | 35 |
| Renomeados com sucesso | 35 |
| Ignorados | 0 |
| Falhas | 0 |
| Conflitos de nomes | 0 |
| Referências internas atualizadas | 0 |

## Referências e impacto potencial

- Não há links relativos ou imports que apontem para arquivos traduzidos. Quatro links nos textos traduzidos apontam para rotas dos artigos originais em inglês e foram preservados conforme solicitado.
- A aplicação atual lê apenas `app/content/posts/`. Os novos nomes em `app/content/posts-pt-br/` não alteram as rotas atuais.
- `app/services/posts.js` deriva o slug do nome do arquivo. Se a coleção pt-BR for integrada no futuro pelo mesmo mecanismo, os novos nomes produzirão slugs portugueses. Será preciso considerar links externos, canonical URLs e eventuais redirecionamentos nessa integração futura.

## Validação final

- Os 35 arquivos esperados estão presentes, sem duplicatas, conflitos ou arquivos perdidos.
- Todos os nomes usam data original, letras minúsculas ASCII, números e hífens; as extensões foram preservadas.
- O SHA-256 de cada artigo corresponde ao registrado antes da renomeação: o conteúdo não foi modificado.
- Frontmatter e Markdown dos 35 artigos foram interpretados sem erros.
- Os quatro links internos para rotas inglesas continuam válidos; não há referências a nomes antigos dos arquivos traduzidos.
- `git diff --name-only -- app/content/posts` não aponta alterações nos artigos originais.

## Mapeamento completo

| Nome anterior | Nome novo |
| --- | --- |
| `2021-03-16-guillermo-rauch-and-the-browser-problem-behind-socket-io.md` | `2021-03-16-guillermo-rauch-socketio-navegadores.md` |
| `2022-05-26-how-cloud-computing-reshaped-global-it-infrastructure-2006-2019.md` | `2022-05-26-computacao-em-nuvem-infraestrutura-global.md` |
| `2022-09-21-yahoo-wannacry-notpetya-cybersecurity-lessons.md` | `2022-09-21-yahoo-wannacry-notpetya-licoes-seguranca.md` |
| `2023-03-19-the-ai-framework-boom-exposes-the-foundations-of-mlops.md` | `2023-03-19-frameworks-ia-fundamentos-mlops.md` |
| `2023-07-20-public-cloud-vs-internal-infrastructure-cost-comparison.md` | `2023-07-20-custos-nuvem-publica-infraestrutura-interna.md` |
| `2023-09-25-nodejs-c10k-ryan-dahl-2009.md` | `2023-09-25-nodejs-c10k-io-nao-bloqueante.md` |
| `2023-11-06-why-distributed-systems-remain-hard-to-diagnose.md` | `2023-11-06-diagnostico-sistemas-distribuidos.md` |
| `2024-03-16-open-source-struggles.md` | `2024-03-16-manutencao-software-codigo-aberto.md` |
| `2024-07-25-the-missing-evidence-in-distributed-system-incidents.md` | `2024-07-25-evidencias-incidentes-sistemas-distribuidos.md` |
| `2024-09-09-how-dropbox-built-magic-pocket-to-move-file-storage-off-aws.md` | `2024-09-09-dropbox-magic-pocket-armazenamento-aws.md` |
| `2024-11-20-where-enterprise-blockchain-found-utility.md` | `2024-11-20-blockchain-empresarial-usos-limites.md` |
| `2025-03-17-sebastian-ramirez-and-the-rise-of-fastapi.md` | `2025-03-17-sebastian-ramirez-fastapi-validacao-documentacao.md` |
| `2025-04-09-quantum-computings-promise-depends-on-the-problem.md` | `2025-04-09-computacao-quantica-vantagens-limites.md` |
| `2025-05-06-how-rusts-ownership-model-emerged-before-1-0.md` | `2025-05-06-rust-origem-modelo-propriedade.md` |
| `2025-07-20-privacy-first-tech-after-data-scandals.md` | `2025-07-20-privacidade-software-apos-escandalos-dados.md` |
| `2025-08-19-cloud_repatriation_when_moving_a_workload_back_makes_sense.md` | `2025-08-19-repatriacao-nuvem-quando-compensa.md` |
| `2025-10-16-when-caching-turns-into-a-consistency-outage.md` | `2025-10-16-cache-incidente-consistencia.md` |
| `2025-11-05-microservices_when_the_complexity_isnt_worth_it.md` | `2025-11-05-microsservicos-quando-complexidade-nao-compensa.md` |
| `2025-12-09-when-retries-make-an-outage-worse.md` | `2025-12-09-novas-tentativas-agravam-indisponibilidade.md` |
| `2026-01-15-tradelens-walmart-blockchain-supply-chain-paper-trails.md` | `2026-01-15-tradelens-walmart-blockchain-rastreabilidade.md` |
| `2026-03-25-how-roberto-ierusalimschy-designed-lua-to-embed-anywhere.md` | `2026-03-25-roberto-ierusalimschy-lua-linguagem-incorporada.md` |
| `2026-10-15-the-engineers-who-make-data-protection-real.md` | `2026-10-15-engenharia-protecao-dados-lgpd.md` |
| `2026-11-25-how-brazilian-companies-can-use-ai-in-customer-service-without-raising-costs.md` | `2026-11-25-ia-atendimento-cliente-custos-brasil.md` |
| `2026-11-30-deprecation-services-challenges-and-strategies.md` | `2026-11-30-fim-elastic-transcoder-migracao-aws.md` |
| `2026-12-03-sqlite-in-production-when-a-single-node-database-beats-a-distributed-setup.md` | `2026-12-03-sqlite-producao-banco-unico-no.md` |
| `2026-12-10-using-postgresql-for-queues-and-vector-search-where-consolidation-breaks-down.md` | `2026-12-10-postgresql-filas-busca-vetorial.md` |
| `2027-01-26-how-jose-valim-created-elixir.md` | `2027-01-26-jose-valim-elixir-erlang.md` |
| `2027-03-05-evan-you-vue-vite.md` | `2027-03-05-evan-you-criacao-vue-vite.md` |
| `2027-05-07-daniel-stenberg-and-curl.md` | `2027-05-07-daniel-stenberg-historia-curl.md` |
| `2027-07-13-the-hidden-costs-of-observability.md` | `2027-07-13-custos-ocultos-observabilidade.md` |
| `2027-09-10-leandro-ferreira-filament.md` | `2027-09-10-leandro-ferreira-ecossistema-filament.md` |
| `2028-01-25-jefferson-goncalves-filakit.md` | `2028-01-25-jefferson-goncalves-ecossistema-filakit.md` |
| `2028-03-20-how-andrey-nering-created-task.md` | `2028-03-20-andrey-nering-automacao-builds-task.md` |
| `2028-07-19-ai-code-assistants-change-code-review.md` | `2028-07-19-ia-revisao-codigo-pull-requests.md` |
| `2028-09-16-the-story-behind-poku.md` | `2028-09-16-weslley-araujo-poku-testes-javascript.md` |
