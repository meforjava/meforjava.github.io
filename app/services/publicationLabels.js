export function categoryLabel(value) {
  const labels = { ai: 'Inteligência artificial', blockchain: 'Blockchain', 'cloud-computing': 'Computação em nuvem', databases: 'Bancos de dados', 'digital-commerce': 'Comércio digital', engineering: 'Engenharia', iot: 'IoT', security: 'Segurança', sustainability: 'Sustentabilidade' };
  return labels[value] || value.replace(/-/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase());
}

export function shouldShowVersion(post) {
  return post.type === 'whitepaper' || post.type === 'research-note' || post.hasExplicitVersion;
}
