# TechChain — Repository and Editorial Instructions

## Security and Network
- Do not run `curl`, `wget`, or other HTTP requests to external hosts from the shell, and do not download scripts or files without explicit approval. Only `localhost` / `127.0.0.1` is allowed during local testing.
- (App code may call external APIs, e.g. the edge function calls Resend; this rule covers commands you run.)
- Never commit secrets. `.env*` (except `.env.example`), `supabase/functions/.env*`