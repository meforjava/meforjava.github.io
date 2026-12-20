# Segunda revisão editorial dos artigos TechChain

**Data:** 20 de dezembro de 2026. **Escopo:** os 35 arquivos de `app/content/posts`, revisados diretamente em sete lotes de cinco. Esta passada trabalhou redação e continuidade; não mudou a política editorial, o tema de cada artigo ou sua conclusão técnica.

## O que mudou

As aberturas chegam mais rápido ao problema concreto. Frases longas foram divididas onde reuniam mecanismo, consequência e ressalva no mesmo período. Transições passaram a mostrar por que o próximo parágrafo importa. Fechos retomam episódios, medidas ou escolhas já explicados, com menos sínteses abstratas. A revisão também reduziu fórmulas recorrentes, sobretudo construções de contraste como “mais do que” e “não apenas”, sem substituí-las por um molde único.

O tratamento variou conforme o texto. Perfis preservam a sequência de decisões das pessoas; artigos de arquitetura explicam custo e condição de escolha; textos de incidentes distinguem observação de hipótese; artigos sobre estudos mantêm população, método e limites antes de generalizar. As listas e os exemplos técnicos existentes foram conservados quando ajudavam a acompanhar o raciocínio.

Uma frase do rascunho sobre Elastic Transcoder foi ajustada para deixar explícito que o serviço antigo só podia receber novos jobs antes do encerramento em 2025. É uma precisão temporal da formulação, sem mudança na conclusão de migração.

## Arquivos revisados

| Lote | Artigos |
| --- | --- |
| 1 | `2021-03-16-guillermo-rauch-socketio-navegadores.md`; `2022-05-26-computacao-em-nuvem-infraestrutura-global.md`; `2022-09-21-yahoo-wannacry-notpetya-licoes-seguranca.md`; `2023-03-19-frameworks-ia-fundamentos-mlops.md`; `2023-07-20-custos-nuvem-publica-infraestrutura-interna.md` |
| 2 | `2023-09-25-nodejs-c10k-io-nao-bloqueante.md`; `2023-11-06-diagnostico-sistemas-distribuidos.md`; `2024-03-16-manutencao-software-codigo-aberto.md`; `2024-07-25-evidencias-incidentes-sistemas-distribuidos.md`; `2024-09-09-dropbox-magic-pocket-armazenamento-aws.md` |
| 3 | `2024-11-20-blockchain-empresarial-usos-limites.md`; `2025-03-17-sebastian-ramirez-fastapi-validacao-documentacao.md`; `2025-04-09-computacao-quantica-vantagens-limites.md`; `2025-05-06-rust-origem-modelo-propriedade.md`; `2025-07-20-privacidade-software-apos-escandalos-dados.md` |
| 4 | `2025-08-19-repatriacao-nuvem-quando-compensa.md`; `2025-10-16-cache-incidente-consistencia.md`; `2025-11-05-microsservicos-quando-complexidade-nao-compensa.md`; `2025-12-09-novas-tentativas-agravam-indisponibilidade.md`; `2026-01-15-tradelens-walmart-blockchain-rastreabilidade.md` |
| 5 | `2026-03-25-roberto-ierusalimschy-lua-linguagem-incorporada.md`; `2026-10-15-engenharia-protecao-dados-lgpd.md`; `2026-11-25-ia-atendimento-cliente-custos-brasil.md`; `2026-11-30-fim-elastic-transcoder-migracao-aws.md`; `2026-12-03-sqlite-producao-banco-unico-no.md` |
| 6 | `2026-12-10-postgresql-filas-busca-vetorial.md`; `2027-01-26-jose-valim-elixir-erlang.md`; `2027-03-05-evan-you-criacao-vue-vite.md`; `2027-05-07-daniel-stenberg-historia-curl.md`; `2027-07-13-custos-ocultos-observabilidade.md` |
| 7 | `2027-09-10-leandro-ferreira-ecossistema-filament.md`; `2028-01-25-jefferson-goncalves-ecossistema-filakit.md`; `2028-03-20-andrey-nering-automacao-builds-task.md`; `2028-07-19-ia-revisao-codigo-pull-requests.md`; `2028-09-16-weslley-araujo-poku-testes-javascript.md` |

Todos os caminhos da tabela são relativos a `app/content/posts/`.

## Preservação e validação

Após cada lote, a comparação com `HEAD` confirmou frontmatter idêntico e a mesma coleção de URLs externas em cada arquivo. Nenhuma referência foi removida ou acrescentada. Os slugs, datas, estados de rascunho e links internos foram preservados. Os argumentos, números, versões, exemplos e qualificações técnicas foram mantidos.

`npm run validate:publications`, o validador de Markdown e referências do lote e `git diff --check` passaram nos sete lotes. Ao final, `npm run validate:editorial` passou para os 35 artigos e 345 links; verificou também 25 slugs atualmente publicados e 42 páginas legadas. A busca nos artigos não encontrou bibliografia final nem citações acadêmicas numéricas. O diff contém exatamente 35 arquivos de artigos.

O build de produção **não concluiu nesta execução**. `npm run build` parou antes da compilação: o `rimraf` recebeu `EPERM` ao tentar remover `.next/trace`. A tentativa de compilar diretamente encontrou o mesmo bloqueio ao abrir esse arquivo. Há um servidor `next dev` ativo no workspace usando `.next`; ele foi mantido em execução. A tentativa de usar uma configuração temporária de build foi revertida. O conteúdo de `next.config.mjs` tem o mesmo hash de `HEAD` e seu diff está vazio, embora o Git ainda marque o arquivo como modificado por seu estado no sistema de arquivos. O build deverá ser repetido quando o servidor de desenvolvimento liberar `.next`.

A revisão de estilo não incluiu uma nova auditoria de disponibilidade das URLs externas em tempo real. Como os destinos são idênticos aos da versão anterior, esta passada não introduziu links externos novos. Não houve commits.
