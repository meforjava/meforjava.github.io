# Migração do site para português brasileiro

## Status

**PARTIALLY COMPLETED** — o site exportado funciona exclusivamente em pt-BR. A única exigência ainda sem implementação literal é o redirecionamento HTTP permanente (301/308) dos URLs antigos: o GitHub Pages serve arquivos estáticos e as páginas legadas usam `canonical`, atualização imediata e link de destino. Redirecionamentos HTTP exigem configuração no serviço que entrega o site.

## Arquitetura

- **Framework:** Next.js 15.0.3, React 18.3.1.
- **Rotas:** App Router, com `/`, `/articles`, `/posts/[slug]`, `/categories/[category]` e páginas institucionais. Os identificadores das rotas foram preservados, sem prefixos de idioma.
- **Renderização:** exportação estática (`output: 'export'`). Os artigos publicados e as categorias são gerados no build.
- **Conteúdo:** `app/services/posts.js` lê `app/content/posts/`, conforme a correção do usuário. O slug vem do nome do arquivo. `gray-matter` lê os metadados e `remark`, `remark-gfm`, `remark-math`, KaTeX e `remark-html` renderizam o Markdown. O realce de código continua com highlight.js no navegador. Não há carregador MDX.
- **Busca:** filtro local no acervo, sem serviço de busca separado. Não há paginação nem feed RSS no projeto.
- **SEO:** metadados do App Router, JSON-LD nos artigos, `app/scripts/generate-sitemap.js` e `public/robots.txt`.
- **Gerenciador e scripts:** npm com `package-lock.json`; build, lint e validadores definidos em `package.json`.

## Alterações

- Traduzidas a página inicial, o acervo, as categorias, os artigos (interface), as páginas Sobre/Editorial, Contato, Política de Privacidade e Termos de Uso, o cabeçalho, o rodapé, o aviso de analytics, a página 404 e a página de erro.
- Traduzidos rótulos de navegação, busca, filtros, metadados de artigo, ações, mensagens do formulário, estados vazios, textos de acessibilidade e datas exibidas com `pt-BR`.
- Preservados o design, a estrutura das rotas, os nomes e o conteúdo dos 35 arquivos de artigos portugueses. Os quatro links para slugs antigos presentes no Markdown são atualizados durante a renderização, sem alterar os artigos.
- Atualizados `lang="pt-BR"`, títulos, descrições, `og:locale="pt_BR"`, canonicals, sitemap e `inLanguage="pt-BR"` no JSON-LD.
- Usado o mapeamento confirmado para criar páginas de encaminhamento dos slugs ingleses com destino publicado. A geração evita encaminhar para artigos futuros ainda não publicados. Páginas legadas sem equivalente válido informam a indisponibilidade, sem apontar para conteúdo de outro assunto.
- Traduzidas as páginas HTML legadas de artigos, créditos, arquivo e termos. `robots.txt` continua permitindo indexação.

## Conteúdo

| Item | Total |
| --- | ---: |
| Artigos portugueses encontrados e interpretados | 35 |
| Artigos publicados e exportados em 19/12/2026 | 25 |
| Artigos com publicação futura ou rascunho | 10 |
| Artigos ausentes ou inválidos | 0 |
| Páginas HTML legadas verificadas | 42 |
| URLs no sitemap | 35 |

O inventário `docs/editorial/EDITORIAL_AUDIT.json` foi gerado a partir dos 35 arquivos para registrar o estado do acervo nesta data.

## Validação

- `npm run validate:publications`: **passou**, 35 artigos.
- `node --test app/services/publicationVisibility.test.cjs`: **passou**, 3 testes. O caso de rascunho do teste tinha `draft: false` e foi corrigido para testar `draft: true`.
- `npm run build`: **passou**; 25 artigos publicados, quatro categorias e páginas institucionais exportados.
- `node app/scripts/validate-editorial-content.js --export`: **passou**; 35 artigos e 42 páginas legadas.
- `npm run validate:institutional-export`: **passou**; canonicals, sitemap, rotas e robots.
- `npm run lint` e `git diff --check`: **passaram**.
- `npm run test:analytics-browser`: **passou**; consentimento, navegação, rotas legadas, menu móvel, filtro, busca sem resultados e ausência de rolagem horizontal em 375 px e 1440 px nas páginas inicial, acervo, artigo, privacidade e contato.
- Auditoria do HTML exportado: **82 páginas com `lang="pt-BR"` e nenhum link ou recurso local quebrado**. Capturas da página inicial móvel e de um artigo no desktop foram inspecionadas visualmente.

O build ainda emite avisos de descontinuação do Sass e de dois caracteres acentuados em expressões matemáticas do conteúdo. Eles não impediram a exportação. Não foi feita verificação em produção.

## Revisão jurídica e limitações

- A Política de Privacidade preserva declarações ainda incertas no original: identidade legal da controladora, prazo de retenção, locais e salvaguardas de transferências, além das configurações de provedores. Esses pontos precisam de confirmação factual e revisão jurídica profissional.
- Os redirecionamentos legados são compatíveis com a exportação estática, mas não retornam status HTTP 301/308. Para obter esse status, é necessária uma configuração de redirecionamento na camada de hospedagem ou CDN.
- Os dez artigos futuros não aparecem no sitemap nem recebem encaminhamento para uma página inexistente. O script criará suas páginas legadas quando forem publicados em um build futuro.

## Arquivos principais

- Páginas: `app/page.js`, `app/articles/page.js`, `app/editorial/page.js`, `app/about/page.js`, `app/contact/page.js`, `app/privacy-policy/page.js`, `app/terms-of-use/page.js`, `app/not-found.js`, `app/error.js`.
- Componentes: `app/components/TopBar.js`, `Footer.js`, `Post.js`, `PostList.js`, `EditorialPage.js`, `InstitutionalPage.js`, `AnalyticsPreferences.js` e ações de publicação.
- Conteúdo e SEO: `app/services/posts.js`, `markdownToHtml.js`, `editorial.js`, `publicationLabels.js`, `publicationMetadata.js`, `app/posts/[slug]/page.js`, `app/scripts/generate-sitemap.js`, `translation-filename-mapping.json`, `public/sitemap.xml`.
- Validação e compatibilidade: `app/scripts/validate-editorial-content.js`, `validate-institutional-export.cjs`, `validate-analytics-browser.cjs`, `docs/editorial/EDITORIAL_AUDIT.json`, `public/posts/*.html` e páginas HTML legadas da raiz de `public/`.
