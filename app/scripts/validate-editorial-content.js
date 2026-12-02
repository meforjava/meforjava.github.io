const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { isPublished } = require('../services/publicationVisibility.cjs');

const root = process.cwd();
const postDir = path.join(root, 'app/content/posts');
const files = fs.readdirSync(postDir).filter(name => name.endsWith('.md'));
const posts = new Map(files.map(name => {
  const slug = name.slice(0, -3);
  const { data, content } = matter(fs.readFileSync(path.join(postDir, name), 'utf8'));
  return [slug, { data, content, name }];
}));
const errors = [];
const publicSlugs = new Set([...posts].filter(([, p]) => isPublished(p.data)).map(([slug]) => slug));

for (const [slug, post] of posts) {
  if (!post.content.trim()) errors.push(`${post.name}: empty Markdown body`);
  const fences = [...post.content.matchAll(/^\s*```/gm)].length;
  if (fences % 2) errors.push(`${post.name}: unbalanced code fences`);
  for (const match of post.content.matchAll(/\[[^\]]+\]\(\/posts\/([^)#?]+)(?:[?#][^)]*)?\)/g)) {
    if (!publicSlugs.has(match[1])) errors.push(`${post.name}: broken or unpublished post link /posts/${match[1]}`);
  }
  for (const match of post.content.matchAll(/\[[^\]]+\]\((\/[^)#?]+)(?:[?#][^)]*)?\)/g)) {
    const url = match[1];
    if (url.startsWith('/posts/')) continue;
    if (url.startsWith('/images/') || url.startsWith('/editorial/')) {
      if (!fs.existsSync(path.join(root, 'public', url.slice(1)))) errors.push(`${post.name}: missing local asset ${url}`);
    }
  }
  if (post.data.category === 'digital-commerce' || post.data.category === 'sustainability') errors.push(`${post.name}: category should have been removed from collection`);
}

const redirects = fs.existsSync(path.join(root, 'public/posts')) ? fs.readdirSync(path.join(root, 'public/posts')).filter(name => name.endsWith('.html')) : [];
const destinations = new Map();
for (const name of redirects) {
  const slug = name.slice(0, -5);
  const html = fs.readFileSync(path.join(root, 'public/posts', name), 'utf8');
  const target = html.match(/<link rel="canonical" href="https:\/\/www\.techchain\.com\.br\/posts\/([^"]+)"/);
  if (!target) errors.push(`${name}: missing canonical target`);
  else {
    destinations.set(slug, target[1]);
    if (!publicSlugs.has(target[1])) errors.push(`${name}: destination is not a published article`);
    if (slug === target[1]) errors.push(`${name}: self redirect`);
  }
  if (publicSlugs.has(slug)) errors.push(`${name}: redirect shadows published article`);
}
for (const [start, target] of destinations) {
  if (destinations.has(target)) errors.push(`${start}: redirect chain or loop through ${target}`);
}

const editorialDir = path.join(root, 'docs/editorial');
for (const name of ['README.md', 'EDITORIAL_STANDARDS.md']) {
  const file = path.join(editorialDir, name);
  if (!fs.existsSync(file)) { errors.push(`missing editorial document ${name}`); continue; }
  const body = fs.readFileSync(file, 'utf8');
  if (!body.startsWith('# ')) errors.push(`${name}: missing primary Markdown heading`);
  if ([...body.matchAll(/^\s*```/gm)].length % 2) errors.push(`${name}: unbalanced code fences`);
}
const snapshotFile = path.join(editorialDir, 'EDITORIAL_AUDIT.json');
if (!fs.existsSync(snapshotFile)) errors.push('missing editorial collection snapshot EDITORIAL_AUDIT.json');
else {
  try {
    const snapshot = JSON.parse(fs.readFileSync(snapshotFile, 'utf8'));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(snapshot.snapshotDate || '')) errors.push('collection snapshot needs a YYYY-MM-DD snapshotDate');
    if (!Array.isArray(snapshot.articles) || !snapshot.articles.length) errors.push('collection snapshot needs article entries');
    else {
      const paths = snapshot.articles.map(article => article.path);
      if (new Set(paths).size !== paths.length) errors.push('collection snapshot has duplicate article paths');
      for (const article of snapshot.articles) {
        if (typeof article.path !== 'string' || !article.path.startsWith('app/content/posts/') ||
            typeof article.title !== 'string' || !article.title.trim() ||
            typeof article.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(article.date) ||
            !['published', 'draft'].includes(article.status)) {
          errors.push(`invalid collection snapshot entry: ${article.path || '(missing path)'}`);
        }
      }
    }
  } catch (error) {
    errors.push(`invalid editorial collection snapshot: ${error.message}`);
  }
}

const sitemap = path.join(root, 'public/sitemap.xml');
if (fs.existsSync(sitemap)) {
  const xml = fs.readFileSync(sitemap, 'utf8');
  if (xml.includes('docs/editorial')) errors.push('internal editorial document found in sitemap');
}

if (process.argv.includes('--export')) {
  const exportDir = path.join(root, 'out');
  if (!fs.existsSync(exportDir)) errors.push('static export is missing');
  else {
    const htmlFiles = [];
    const visit = directory => {
      for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const file = path.join(directory, entry.name);
        if (entry.isDirectory()) visit(file);
        else if (file.endsWith('.html')) htmlFiles.push(file);
      }
    };
    visit(exportDir);
    for (const file of htmlFiles) {
      const html = fs.readFileSync(file, 'utf8');
      for (const match of html.matchAll(/href="\/(posts|categories)\/([^"?#]+)[^"]*"/g)) {
        const target = path.join(exportDir, match[1], `${decodeURIComponent(match[2])}.html`);
        if (!fs.existsSync(target)) errors.push(`${path.relative(root, file)}: missing exported route /${match[1]}/${match[2]}`);
      }
    }
    if (fs.existsSync(path.join(exportDir, 'docs/editorial'))) errors.push('internal editorial documents were exported');
    if (htmlFiles.filter(file => path.dirname(file) === path.join(exportDir, 'posts')).length !== publicSlugs.size + redirects.length) errors.push('exported post and redirect page count mismatch');
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated ${posts.size} Markdown articles, ${publicSlugs.size} published slugs, ${redirects.length} redirect fallbacks and editorial documentation.`);
}
