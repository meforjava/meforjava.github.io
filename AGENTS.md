# TechChain — Repository and Editorial Instructions

## Security and Network
- Do not run `curl`, `wget`, or other HTTP requests to external hosts from the shell, and do not download scripts or files without explicit approval. Only `localhost` / `127.0.0.1` is allowed during local testing.
- (App code may call external APIs, e.g. the edge function calls Resend; this rule covers commands you run.)
- Never commit secrets. `.env*` (except `.env.example`), `supabase/functions/.env*`

## Editorial work
- Before creating or revising any TechChain article, read `EDITORIAL_STANDARDS.md` and `EDITORIAL_WRITING_GUIDE.md` in their current versions and apply both.
- Preserve verifiable evidence, technical qualifications, source versions, metadata, slugs, dates and site compatibility. Every article format uses contextual hyperlinks in the body; no final academic bibliography, artificial sources section or numeric academic citations.
- For an authorized publication migration, edit the article in `app/content/posts` directly, keep claims traceable and run the available validators. Preserve the original publication date and document substantive technical changes.
