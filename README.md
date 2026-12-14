# Tech Chain

Tech Chain is a technical publication built with Next.js and exported as a static site. Its article sources are Markdown files in `app/content/posts/`; each filename determines the article URL.

## Articles

Each Markdown file uses YAML frontmatter. Existing `title`, `date`, `category`, `author`, `image`, and `excerpt` fields remain available. Optional fields include `authors` (name, affiliation, ORCID), `abstract`, `keywords`, `version`, `doi`, `pdf_url`, `code_url`, `bibtex`, and `featured: true`. Articles do not need these fields. A citation action appears only when an article supplies its own `bibtex` field; ordinary articles display their original metadata and excerpt.

To add a featured image to an article detail page, set `featuredImage` to a local path such as `/images/example.jpg` or an absolute HTTP(S) URL. `imageAlt`, `imageCaption`, and `imageCredit` are optional text fields. The image appears below the article header, with its proportions preserved and a maximum display height of 420px. Use an image for a technical article only when it adds context. The older `image` field does not create a detail-page featured image. Articles without `featuredImage` use the branded `public/editorial/og-fallback.png` for Open Graph and Twitter metadata; no fallback image appears in the article body. Images embedded in Markdown remain independent of the featured image.

The homepage features one published article and four recent articles. The full searchable, category-filtered archive is at `/articles`; `/artigos` redirects there for existing links. `/editorial` describes the publication's editorial principles. Existing `/about`, `/categories/[category]`, and `/posts/[slug]` URLs remain available. Article pages support a table of contents, code copying, tables, footnotes, figures, and math. Each page also has its own title, description, canonical URL, social metadata, and structured data.

Future professional profiles use the same Markdown collection and `/posts/[slug]` route. Set `type: profile` and provide `professional_name`, `professional_headline`, a real `author` or `authors` byline, `date`, `category`, and a sourced article body. Use `featuredImage` only for authentic photography of the subject or their work. Optional `profile_format: interview`, `sources`, and `relevant_links` fields are supported. Each link entry can be `{ label, url }`; sources may also be plain strings. No sample profile is published.

Canonical category slugs are `ai`, `blockchain`, `cloud-computing`, `databases`, `digital-commerce`, `engineering`, `iot`, `security`, and `sustainability`. The validation script checks category values and common typos.

## Local development

```sh
npm ci
npm run dev
```

Run `npm run validate:publications` to check post metadata. `npm run build` creates the static export and regenerates the sitemap.

## Contact form

The contact form writes to `public.contact_submissions` in the existing Supabase project used by `metiago.github.io`. Apply [`supabase/migrations/20261126000000_contact_submissions.sql`](supabase/migrations/20261126000000_contact_submissions.sql) to that project before deploying. The table accepts inserts from anonymous visitors through row level security and does not expose submitted messages for reading, editing, or deletion through the public API.

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the same values used by the reference project. Set those variables in the deployment environment as well. Only the public anon key belongs in this client-side application; do not use a service-role key. The form is part of the static export, so it sends directly to Supabase.

The [editorial workspace](docs/editorial/README.md) contains the standards, a guide for accepting new articles, and a snapshot of the 11 article sources present on 2026-11-29. It is not part of the public article collection. Run `npm run validate:editorial` to check article links, redirect fallbacks, and editorial documentation. After a build, run `node app/scripts/validate-editorial-content.js --export` to verify exported routes and that editorial documents were not published. GitHub Pages can serve HTML redirect fallbacks in `public/posts/`, but cannot issue HTTP 301 redirects from this static export.
