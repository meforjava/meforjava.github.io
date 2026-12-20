const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

async function main() {
  const { remark } = await import('remark');
  const { default: gfm } = await import('remark-gfm');
  const directory = path.join(process.cwd(), 'app/content/posts');
  const names = process.argv.slice(2);
  const files = names.length ? names : fs.readdirSync(directory).filter(name => name.endsWith('.md'));
  const errors = [];
  let linkCount = 0;
  const plainText = node => typeof node.value === 'string' ? node.value : (node.children || []).map(plainText).join('');

  for (const name of files) {
    const file = path.join(directory, name);
    const { data, content } = matter(fs.readFileSync(file, 'utf8'));
    if (!data.title || !data.date || !data.category || (!data.author && !data.authors)) errors.push(`${name}: required metadata missing`);
    if (!content.trim()) errors.push(`${name}: empty article`);
    const tree = remark().use(gfm).parse(content);

    function visit(node) {
      if (node.type === 'heading') {
        const title = (node.children || []).map(child => child.value || '').join('').trim();
        if (/^(referências(?: bibliográficas)?|bibliografia|fontes)$/i.test(title)) errors.push(`${name}: academic or artificial sources heading`);
      }
      if (node.type === 'definition' && /^\d+$/.test(node.identifier)) errors.push(`${name}: numeric reference definition`);
      if (node.type === 'text') {
        if (/\[\d+\]/.test(node.value || '')) errors.push(`${name}: numeric citation in prose`);
        if (/https?:\/\/\S+/.test(node.value || '')) errors.push(`${name}: bare external URL in prose`);
      }
      if (node.type === 'link') {
        linkCount++;
        const url = node.url || '';
        if (/^https?:\/\//i.test(url)) {
          try { if (!new URL(url).hostname) throw new Error('missing hostname'); }
          catch { errors.push(`${name}: malformed external link ${url}`); }
        } else if (!url.startsWith('/') && !url.startsWith('#')) errors.push(`${name}: unexpected relative link ${url}`);
        const label = plainText(node).trim();
        if (!label || /^(aqui|clique aqui|fonte)$/i.test(label)) errors.push(`${name}: weak link label ${label || '(empty)'}`);
      }
      for (const child of node.children || []) visit(child);
    }
    visit(tree);
  }

  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else console.log(`Editorial references and Markdown parsed: ${files.length} articles, ${linkCount} links.`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
