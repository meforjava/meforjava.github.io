const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { isPublished } = require('../services/publicationVisibility.cjs');
const filenameMapping = require('../../translation-filename-mapping.json');

const directory = path.join(process.cwd(), 'app', 'content', 'posts');
const sitemapPath = path.join(process.cwd(), 'public', 'sitemap.xml');
const baseUrl = 'https://www.techchain.com.br';

function xmlEscape(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
  })[char]);
}

function formatDate(value) {
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value).slice(0, 10);
}

const publishedPosts = fs.readdirSync(directory)
  .filter(name => name.endsWith('.md'))
  .map(name => {
    const { data } = matter(fs.readFileSync(path.join(directory, name), 'utf8'));
    return { slug: name.slice(0, -3), ...data };
  })
  .filter(post => isPublished(post));
const entries = publishedPosts.map(post => {
    const location = `${baseUrl}/posts/${encodeURIComponent(post.slug)}`;
    const modified = post.updated || post.date;
    return `<url><loc>${xmlEscape(location)}</loc>${modified ? `<lastmod>${xmlEscape(formatDate(modified))}</lastmod>` : ''}</url>`;
  });

entries.unshift(`<url><loc>${baseUrl}/</loc></url>`);
for (const route of ['/articles', '/editorial', '/contact', '/privacy-policy', '/terms-of-use']) entries.push(`<url><loc>${baseUrl}${route}</loc></url>`);
for (const category of new Set(publishedPosts.map(post => post.category).filter(Boolean))) {
  entries.push(`<url><loc>${baseUrl}/categories/${encodeURIComponent(category)}</loc></url>`);
}
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
fs.writeFileSync(sitemapPath, xml);
console.log(`Sitemap generated with ${entries.length} URLs at ${sitemapPath}`);

const publishedSlugs = new Set(publishedPosts.map(post => post.slug));
for (const { original_filename, new_filename } of filenameMapping.entries) {
  const oldSlug = original_filename.replace(/\.md$/, '');
  const newSlug = new_filename.replace(/\.md$/, '');
  const file = path.join(process.cwd(), 'public', 'posts', `${oldSlug}.html`);
  if (!publishedSlugs.has(newSlug)) {
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8').includes('Artigo redirecionado | Tech Chain')) fs.unlinkSync(file);
    continue;
  }
  const target = `/posts/${newSlug}`;
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="${baseUrl}${target}"><meta http-equiv="refresh" content="0;url=${target}"><title>Artigo redirecionado | Tech Chain</title></head><body><p>Este artigo mudou de endereço. <a href="${target}">Leia o artigo atual</a>.</p></body></html>\n`;
  fs.writeFileSync(file, html);
}
