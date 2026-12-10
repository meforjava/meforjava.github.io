# TechChain editorial workspace

The current article collection is the Markdown files in `app/content/posts/`. At the 2026-11-29 reset, the collection contained 11 articles, including one draft. `EDITORIAL_AUDIT.json` records that moment as a historical snapshot; it is not a list of required future articles or a claim that the articles passed independent review. Three overlapping articles were subsequently marked as drafts and entered in the [current backlog](backlog.md). Earlier audit, backlog, consolidation, and removed-content records are available in Git history.

## Accepting a new article

1. Search the current collection for overlapping subjects and URLs. Define the new article's distinct question and contribution.
2. Create one Markdown file in `app/content/posts/` with a unique, durable filename. The filename without `.md` becomes the article URL.
3. Supply a truthful title, publication date, category, excerpt, and author metadata. Use `draft: false` until publication is authorized. Preserve the original date when revising an existing article; use `updated` for a substantive later revision.
4. Check significant claims against primary sources, distinguish examples from documented events, and apply [the editorial standards](EDITORIAL_STANDARDS.md). Confirm authorship and any material conflicts before publication.
5. Run `npm run validate:publications` and `npm run validate:editorial`. Review the final diff, article identity, links, and rendering before publishing. A passing script does not replace editorial or technical review.

New articles do not need an entry in the 2026-11-29 snapshot. The source collection and its frontmatter determine what the site publishes.

## Existing follow-up

The publication metadata check passes for the 11 current files. The full editorial check still identifies links in current articles that target deleted slugs and old HTML redirect fallbacks whose destinations no longer exist. Resolve each URL against the current publication before treating the full editorial check as a publishing gate. Two current article filenames also describe different subjects from their titles: `2024-05-04-how-linux-kernel-changed-technology.md` and `2025-01-08-security-challenges-in-artificial-intelligence.md`. Their publication identities need separate review; this cleanup does not change those URLs or article bodies.
