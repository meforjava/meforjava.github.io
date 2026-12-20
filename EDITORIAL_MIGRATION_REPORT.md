# Relatório consolidado da migração editorial do TechChain

**Data:** 20 de dezembro de 2026. **Escopo:** 35 arquivos Markdown em `app/content/posts`, revisados diretamente em sete lotes de cinco. As datas, os slugs, os campos de publicação e os demais metadados funcionais foram preservados; títulos e resumos foram ajustados onde ajudavam o leitor. Nenhum commit foi criado. Na data desta auditoria, o validador do site considera 25 slugs publicados; os demais arquivos incluem datas futuras e rascunhos, cujo estado foi mantido.

## Política e justificativa

O [padrão editorial](EDITORIAL_STANDARDS.md) estabelece jornalismo técnico de engenharia: afirmações verificáveis, qualificações técnicas, transparência de método e independência editorial continuam obrigatórias. Todos os formatos passam a usar links descritivos no corpo do texto. Bibliografia acadêmica final, citações numéricas e seções artificiais de fontes deixam de fazer parte da publicação, inclusive em estudos experimentais. Nesses estudos, método, dados, limitações e reprodução continuam necessários e seus artefatos devem ser vinculados onde são discutidos.

O [guia de escrita](EDITORIAL_WRITING_GUIDE.md) orienta títulos, aberturas, narrativa, parágrafos, exemplos, código, comparações e conclusões sem exigir um sumário único. O [AGENTS.md](AGENTS.md) determina a leitura dos dois documentos antes de criar ou revisar artigos e mantém as regras preexistentes de segurança. A [análise de arquitetura do InfoQ](https://www.infoq.com/articles/avoid-architecture-pitfalls/) serviu como referência de clareza para profissionais, sem cópia de texto ou estrutura.

A evidência próxima à afirmação ajuda o leitor a conferir a documentação no momento em que ela importa. A concisão só é válida quando preserva condições, versões, incertezas e limites de generalização.

## Artigos modificados

| Lote | Arquivos em `app/content/posts/` | Foco editorial |
| --- | --- | --- |
| 1 | `2021-03-16-guillermo-rauch-socketio-navegadores.md`; `2022-05-26-computacao-em-nuvem-infraestrutura-global.md`; `2022-09-21-yahoo-wannacry-notpetya-licoes-seguranca.md`; `2023-03-19-frameworks-ia-fundamentos-mlops.md`; `2023-07-20-custos-nuvem-publica-infraestrutura-interna.md` | Histórias técnicas e comparações com contexto e limites de atribuição. |
| 2 | `2023-09-25-nodejs-c10k-io-nao-bloqueante.md`; `2023-11-06-diagnostico-sistemas-distribuidos.md`; `2024-03-16-manutencao-software-codigo-aberto.md`; `2024-07-25-evidencias-incidentes-sistemas-distribuidos.md`; `2024-09-09-dropbox-magic-pocket-armazenamento-aws.md` | Mecanismos, investigação de incidentes e distinção entre números divulgados e comparação controlada. |
| 3 | `2024-11-20-blockchain-empresarial-usos-limites.md`; `2025-03-17-sebastian-ramirez-fastapi-validacao-documentacao.md`; `2025-04-09-computacao-quantica-vantagens-limites.md`; `2025-05-06-rust-origem-modelo-propriedade.md`; `2025-07-20-privacidade-software-apos-escandalos-dados.md` | Casos concretos, condições técnicas e precisão na leitura de fontes históricas e regulatórias. |
| 4 | `2025-08-19-repatriacao-nuvem-quando-compensa.md`; `2025-10-16-cache-incidente-consistencia.md`; `2025-11-05-microsservicos-quando-complexidade-nao-compensa.md`; `2025-12-09-novas-tentativas-agravam-indisponibilidade.md`; `2026-01-15-tradelens-walmart-blockchain-rastreabilidade.md` | Decisões operacionais, links internos atualizados e diferença entre rastreabilidade e resultados de negócio. |
| 5 | `2026-03-25-roberto-ierusalimschy-lua-linguagem-incorporada.md`; `2026-10-15-engenharia-protecao-dados-lgpd.md`; `2026-11-25-ia-atendimento-cliente-custos-brasil.md`; `2026-11-30-fim-elastic-transcoder-migracao-aws.md`; `2026-12-03-sqlite-producao-banco-unico-no.md` | Perfis, contexto legal e critérios práticos de migração e operação. |
| 6 | `2026-12-10-postgresql-filas-busca-vetorial.md`; `2027-01-26-jose-valim-elixir-erlang.md`; `2027-03-05-evan-you-criacao-vue-vite.md`; `2027-05-07-daniel-stenberg-historia-curl.md`; `2027-07-13-custos-ocultos-observabilidade.md` | Aplicação do piloto, evolução de ferramentas e custos observáveis. |
| 7 | `2027-09-10-leandro-ferreira-ecossistema-filament.md`; `2028-01-25-jefferson-goncalves-ecossistema-filakit.md`; `2028-03-20-andrey-nering-automacao-builds-task.md`; `2028-07-19-ia-revisao-codigo-pull-requests.md`; `2028-09-16-weslley-araujo-poku-testes-javascript.md` | Manutenção de ecossistemas abertos, automação multiplataforma e evidências em testes e revisão. |

## Comparação do piloto PostgreSQL

O artigo publicado de PostgreSQL recebeu a [versão piloto](editorial/pilots/2026-12-10-postgresql-filas-busca-vetorial.md) produzida na etapa anterior e aplicada durante a migração autorizada. A abertura chega mais cedo à decisão de consolidar ou separar cargas. A sequência liga atomicidade, fila, `SKIP LOCKED`, `LISTEN`/`NOTIFY`, manutenção, índices vetoriais, filtros e isolamento operacional. Uma consulta SQL ilustrativa mostra a interação entre busca e autorização; o texto declara que os predicados só bastam quando representam a política real. As oito URLs do original permanecem no corpo, e não há bibliografia final. A conclusão traz condições para manter ou separar cargas e o que medir antes de mudar a arquitetura.

## Alterações técnicas e possíveis perdas de precisão

As conclusões técnicas centrais foram mantidas. Em vários textos, afirmações amplas foram estreitadas para refletir o alcance da fonte: números declarados por empresas não foram tratados como benchmark controlado; relatos de incidentes não viraram causalidade comprovada; estudos pequenos e preprints conservaram suas limitações. Links internos que apontavam para slugs antigos foram corrigidos.

A compressão da redação pode diminuir detalhes de contexto em histórias longas. Por isso, todas as URLs externas presentes em cada original foram comparadas com a versão revisada e preservadas. As condições que mudam uma decisão, como versão, carga, permissões, ambiente, natureza hipotética do exemplo e ausência de dados experimentais, foram mantidas no ponto relevante. Essa conferência garante continuidade das fontes, mas não substitui uma nova verificação factual independente de cada página externa. Os textos com alegações jurídicas, quantitativas ou de versões futuras merecem revisão humana especializada antes de nova divulgação.

O arquivo `translation-filename-mapping.json`, exigido pelo renderizador e pelo gerador de sitemap mas ausente no checkout, foi reconstruído exclusivamente a partir das 35 páginas de redirecionamento com destino canônico existentes. O validador editorial foi alinhado aos documentos editoriais reais da raiz, abandonando a exigência de um snapshot antigo que também não existia. O validador de publicações deixou de impor seções de paper e BibTeX a futuros whitepapers. O parser de Markdown foi configurado para não interpretar valores em `US$` como matemática. O novo validador `editorial/tools/validate-articles.cjs` verifica a política de referências e o Markdown em todos os artigos.

## Validação e pendências

- Cada lote passou por `npm run validate:publications` e pelo validador de Markdown e referências. Metadados funcionais e URLs externas foram comparados com os originais após cada lote.
- Na coleção completa, `npm run validate:publications` validou 35 arquivos. `npm run validate:editorial` verificou 35 arquivos, 25 slugs publicados, 42 páginas legadas e 345 links Markdown.
- A busca global e o validador não encontraram seções finais de referências, bibliografias ou citações acadêmicas numéricas. Os links internos passam pela verificação de destinos do validador editorial; os links externos foram validados sintaticamente e mantêm os URLs originais.
- `npm run build` concluiu e exportou as páginas estáticas. O segundo build confirmou a ausência dos avisos de KaTeX causados por `US$`. `node app/scripts/validate-editorial-content.js --export` e `git diff --check` passaram. Permanecem avisos de depreciação de Sass/Bootstrap e um aviso sobre `NODE_TLS_REJECT_UNAUTHORIZED` no ambiente de build.
- A disponibilidade em tempo real de cada URL externa não foi auditada por requisições HTTP em lote. O repositório proíbe essas requisições a hosts externos pelo shell. Uma checagem editorial manual dos destinos prioritários continua recomendada, especialmente para páginas mutáveis e artigos com data futura.
- Dois arquivos continuam em rascunho, inclusive o artigo sobre revisão de código por IA com declaração editorial de aprovação humana pendente. Datas futuras e estados de publicação não foram antecipados.
- O gerador de sitemap regravou dez páginas HTML legadas sem alterar seu conteúdo canônico. O Git as marca como modificadas por diferença de estado do arquivo, mas `git diff -- public/posts` está vazio e o hash de conteúdo conferido coincide com `HEAD`. A tentativa de atualizar o índice do Git foi bloqueada por permissão em `.git/index.lock`.

Nenhum resultado experimental, experiência de produção ou link externo novo foi criado para preencher lacunas da narrativa. Nenhum commit foi criado.
