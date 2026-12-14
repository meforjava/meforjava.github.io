const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const output = path.resolve(__dirname, '../../out');
const base = 'https://www.techchain.com.br';
const read = file => fs.readFileSync(path.join(output, file), 'utf8');
const sitemap = read('sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);

assert(urls.length > 0, 'Empty sitemap');
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
for (const route of ['/', '/articles', '/editorial', '/contact', '/privacy-policy', '/terms-of-use']) {
  assert(urls.includes(`${base}${route}`), `Missing sitemap route ${route}`);
}
for (const oldRoute of ['/artigos', '/credits', '/terms-of-service']) {
  assert(!urls.includes(`${base}${oldRoute}`), `Deprecated route in sitemap: ${oldRoute}`);
}
for (const url of urls) {
  assert(url.startsWith(`${base}/`) && !/[#?]/.test(url), `Invalid sitemap URL: ${url}`);
  const route = new URL(url).pathname;
  const file = route === '/' ? 'index.html' : `${decodeURIComponent(route.slice(1))}.html`;
  assert(fs.existsSync(path.join(output, file)), `Missing export for ${url}`);
}

for (const route of ['/', '/articles', '/editorial', '/contact', '/privacy-policy', '/terms-of-use']) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  const canonical = route === '/' ? base : `${base}${route}`;
  assert(read(file).includes(`<link rel="canonical" href="${canonical}"`), `Wrong canonical for ${route}`);
}
const article = urls.find(url => url.includes('/posts/'));
assert(read(`${new URL(article).pathname.slice(1)}.html`).includes(`<link rel="canonical" href="${article}"`), 'Wrong article canonical');

for (const [oldRoute, destination, canonical] of [
  ['artigos', '/articles', `${base}/articles`],
  ['credits', '/editorial#attribution', `${base}/editorial`],
  ['terms-of-service', '/terms-of-use', `${base}/terms-of-use`],
]) {
  const html = read(`${oldRoute}.html`);
  assert(html.includes(`<meta http-equiv="refresh" content="0;url=${destination}">`), `Missing instant refresh for ${oldRoute}`);
  assert(html.includes(`href="${destination}"`), `Missing fallback link for ${oldRoute}`);
  assert(html.includes(`<link rel="canonical" href="${canonical}">`), `Wrong canonical for ${oldRoute}`);
  assert(!html.includes('content="noindex"'), `Conflicting noindex on ${oldRoute}`);
}

const editorial = read('editorial.html');
assert(/<section[^>]*id="attribution"[^>]*>.*?<h2>Authorship and attribution<\/h2>/s.test(editorial), 'Missing authorship and attribution section');
assert(!editorial.includes('Visual assets and licensing'), 'Visual assets section remains on editorial page');
assert(read('robots.txt').includes(`Sitemap: ${base}/sitemap.xml`), 'Missing robots sitemap declaration');

console.log(`Validated ${urls.length} sitemap URLs, institutional canonicals, editorial content, deprecated routes, and robots.txt.`);

if (process.argv.includes('--production')) {
  (async () => {
    const response = await fetch(`${base}/sitemap.xml`, { signal: AbortSignal.timeout(15000) });
    assert.equal(response.status, 200, 'Production sitemap did not resolve');
    const liveUrls = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
    assert.deepEqual(new Set(liveUrls), new Set(urls), 'Production sitemap differs from local export');
    for (let index = 0; index < liveUrls.length; index += 5) {
      const results = await Promise.all(liveUrls.slice(index, index + 5).map(async url => {
        const result = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(15000) });
        return { url, status: result.status };
      }));
      for (const result of results) assert.equal(result.status, 200, `${result.url} returned ${result.status}`);
    }
    console.log(`Validated all ${liveUrls.length} production sitemap URLs with HTTP HEAD (200).`);
  })().catch(error => { console.error(error); process.exitCode = 1; });
}
