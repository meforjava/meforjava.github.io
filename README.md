# Tech Chain

Tech Chain is a technical publication built with Next.js and exported as a static site. Its article sources are Markdown files in `app/content/posts/`; each filename without `.md` becomes the article URL.

## Local development

```sh
npm ci
npm run dev
```

Run `npm run validate:publications` to check post metadata. `npm run build` creates the static export and regenerates the sitemap.

