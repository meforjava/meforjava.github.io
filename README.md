# Tech Chain

Tech Chain is a technical publication built with Next.js and exported as a static site. Its article sources are Markdown files in `app/content/posts/`; each filename without `.md` becomes the article URL.

## Local development

```sh
npm ci
npm run dev
```

Run `npm run validate:publications` to check post metadata. `npm run build` creates the static export and regenerates the sitemap.

## Articles & frontmatter

Each Markdown file uses YAML frontmatter. Existing `title`, `date`, `category`, `author`, `image`, and `excerpt` fields remain available. Optional fields include `authors` (name, affiliation, ORCID), `abstract`, `keywords`, `version`, `doi`, `pdf_url`, `code_url`, `bibtex`, and `featured: true`. Articles do not need these fields. A citation action appears only when an article supplies its own `bibtex` field; ordinary articles display their original metadata and excerpt.

To add a featured image to an article detail page, set `featuredImage` to a local path such as `/images/example.jpg` or an absolute HTTP(S) URL. `imageAlt`, `imageCaption`, and `imageCredit` are optional text fields. The image appears below the article header, with its proportions preserved and a maximum display height of 420px. Use an image for a technical article only when it adds context. The older `image` field does not create a detail-page featured image. Articles without `featuredImage` use the branded `public/editorial/og-fallback.png` for Open Graph and Twitter metadata; no fallback image appears in the article body. Images embedded in Markdown remain independent of the featured image.

### Site routes & features

The homepage features one published article and four recent articles. The full searchable, category-filtered archive is at `/articles`; `/artigos` redirects there for existing links. `/editorial` describes the publication's editorial principles. Existing `/about`, `/categories/[category]`, and `/posts/[slug]` URLs remain available. Article pages support a table of contents, code copying, tables, footnotes, figures, and math. Each page also has its own title, description, canonical URL, social metadata, and structured data.

### Professional profiles

Future professional profiles use the same Markdown collection and `/posts/[slug]` route. Set `type: profile` and provide `professional_name`, `professional_headline`, a real `author` or `authors` byline, `date`, `category`, and a sourced article body. Use `featuredImage` only for authentic photography of the subject or their work. Optional `profile_format: interview`, `sources`, and `relevant_links` fields are supported. Each link entry can be `{ label, url }`; sources may also be plain strings. No sample profile is published.

### Canonical categories

Canonical category slugs are `ai`, `blockchain`, `cloud-computing`, `databases`, `digital-commerce`, `engineering`, `iot`, `security`, and `sustainability`. The validation script checks category values and common typos.

## Editorial workspace & collection state

The [editorial workspace](docs/editorial/README.md) contains the standards, a guide for accepting new articles, and a snapshot of the 11 article sources present on 2026-11-29. It is not part of the public article collection.

At the 2026-11-29 reset, the collection in `app/content/posts/` contained 11 articles, including one draft. `EDITORIAL_AUDIT.json` records that moment as a historical snapshot; it is not a list of required future articles or a claim that the articles passed independent review. Three overlapping articles were subsequently marked as drafts and entered in the [current backlog](docs/editorial/backlog.md). Earlier audit, backlog, consolidation, and removed-content records are available in Git history.

### Accepting a new article

1. Search the current collection for overlapping subjects and URLs. Define the new article's distinct question and contribution.
2. Create one Markdown file in `app/content/posts/` with a unique, durable filename. The filename without `.md` becomes the article URL.
3. Supply a truthful title, publication date, category, excerpt, and author metadata. Use `draft: false` until publication is authorized. Preserve the original date when revising an existing article; use `updated` for a substantive later revision.
4. Check significant claims against primary sources, distinguish examples from documented events, and apply [the editorial standards](docs/editorial/EDITORIAL_STANDARDS.md). Confirm authorship and any material conflicts before publication.
5. Run `npm run validate:publications` and `npm run validate:editorial`. Review the final diff, article identity, links, and rendering before publishing. A passing script does not replace editorial or technical review.

New articles do not need an entry in the 2026-11-29 snapshot. The source collection and its frontmatter determine what the site publishes.

### Editorial validation & existing follow-up

Run `npm run validate:editorial` to check article links, redirect fallbacks, and editorial documentation. After a build, run `node app/scripts/validate-editorial-content.js --export` to verify exported routes and that editorial documents were not published. GitHub Pages can serve HTML redirect fallbacks in `public/posts/`, but cannot issue HTTP 301 redirects from this static export.

* **Publication metadata check:** Passes for the 11 current files.
* **Broken links & redirect fallbacks:** The full editorial check still identifies links in current articles that target deleted slugs and old HTML redirect fallbacks whose destinations no longer exist. Resolve each URL against the current publication before treating the full editorial check as a publishing gate.
* **Filename/title mismatches:** Two current article filenames describe different subjects from their titles: `2024-05-04-how-linux-kernel-changed-technology.md` and `2025-01-08-security-challenges-in-artificial-intelligence.md`. Their publication identities need separate review; this cleanup does not change those URLs or article bodies.

## Contact form

The contact form writes to `public.contact_submissions` in the existing Supabase project used by `metiago.github.io`. Apply [`supabase/migrations/20261126000000_contact_submissions.sql`](supabase/migrations/20261126000000_contact_submissions.sql) to that project before deploying. The table accepts inserts from anonymous visitors through row level security and does not expose submitted messages for reading, editing, or deletion through the public API.

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the same values used by the reference project. Set those variables in the deployment environment as well. Only the public anon key belongs in this client-side application; do not use a service-role key. The form is part of the static export, so it sends directly to Supabase.
