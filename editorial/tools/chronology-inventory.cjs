const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const root = path.join(process.cwd(), 'app/content/posts');
const names = fs.readdirSync(root).filter(name => name.endsWith('.md')).sort();
const verified = [
  ['aws.amazon.com/about-aws/whats-new/2006/03/13/', '2006-03-13', '2006-03-13', 'A', 'https://aws.amazon.com/about-aws/whats-new/2006/03/13/announcing-amazon-s3---simple-storage-service/'],
  ['aws.amazon.com/about-aws/whats-new/2006/08/24/', '2006-08-24', '2006-08-24', 'A', 'https://aws.amazon.com/about-aws/whats-new/2006/08/24/announcing-amazon-elastic-compute-cloud-amazon-ec2---beta/'],
  ['sec.gov/newsroom/press-releases/2018-71', '2018', '2018', 'A', 'https://www.sec.gov/newsroom/press-releases/2018-71'],
  ['proceedings.neurips.cc/paper_files/paper/2019/', '2019', '2019', 'A', 'https://proceedings.neurips.cc/paper_files/paper/2019/hash/bdbca288fee7f92f2bfa9f7012727740-Abstract.html'],
  ['research.google/pubs/tfx-a-tensorflow', '2017', '2017', 'A', 'https://research.google/pubs/tfx-a-tensorflow-based-production-scale-machine-learning-platform/'],
  ['tinyclouds.org/jsconf.pdf', '2009', '2009', 'A', 'https://tinyclouds.org/jsconf.pdf'],
  ['research.google.com/archive/papers/dapper-2010-1.pdf', '2010', '2010', 'A', 'https://research.google.com/archive/papers/dapper-2010-1.pdf'],
  ['ftc.gov/news-events/news/press-releases/2019/07/', '2019-07', '2019-07', 'A', 'https://www.ftc.gov/news-events/news/press-releases/2019/07/ftc-imposes-5-billion-penalty-sweeping-new-privacy-restrictions-facebook'],
  ['maersk.com/news/articles/2022/11/29/', '2022-11-29', '2022-11-29', 'A', 'https://www.maersk.com/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens/'],
  ['corporate.walmart.com/content/dam/corporate/documents/press-center/in-wake-of-romaine', '2018', '2018', 'A', 'https://corporate.walmart.com/content/dam/corporate/documents/press-center/in-wake-of-romaine-e-coli-scare-walmart-deploys-blockchain-to-track-leafy-greens/press-release-leafy-greens-on-blockchain.pdf'],
  ['planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709', '', '2018/2020-09-18', 'B', 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm'],
  ['rfc-editor.org/info/rfc6455/', '2011-12', '2011-12', 'A', 'https://www.rfc-editor.org/info/rfc6455/'],
  ['socket.io/blog/introducing-socket-io-1-0', '2014-05', '2014-05', 'A', 'https://socket.io/blog/introducing-socket-io-1-0'],
  ['socket.io/docs/v3/', '', '2020-11', 'B', 'https://socket.io/docs/v4/changelog/'],
  ['elixir-lang.org/blog/2012/05/25/', '2012-05-25', '2012-05-25', 'A', 'https://elixir-lang.org/blog/2012/05/25/elixir-v0-5-0-released/'],
  ['daniel.haxx.se/blog/2024/12/21/', '2024-12-21', '2024-12-21', 'A', 'https://daniel.haxx.se/blog/2024/12/21/dropping-hyper/'],
  ['curl.se/ch/8.12.0.html', '2025', '2025', 'A', 'https://curl.se/ch/8.12.0.html'],
  ['newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m10/', '2026-10', '2026-10', 'A', 'https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m10/splunk-state-of-observability-2026-avoiding-the-hidden-costs-of-ai-agents.html'],
  ['access.redhat.com/security/cve/cve-2024-3094', '2024-03-29', '2024-03-29', 'D', 'https://access.redhat.com/security/cve/cve-2024-3094'],
  ['openssf.org/blog/2024/03/30/xz-backdoor', '2024-03-30', '2024-03-29', 'D', 'https://openssf.org/blog/2024/03/30/xz-backdoor-cve-2024-3094/'],
  ['uptimeinstitute.com/uptime_assets/', '2023-07-10', '2023-02/2023-04', 'A', 'https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2023'],
  ['iea.org/commentaries/data-centres-and-energy', '2019-12-20', '2018/2019', 'A', 'https://www.iea.org/commentaries/data-centres-and-energy-from-global-headlines-to-local-headaches'],
  ['nature.com/articles/s41534-024-00952-4', '2025-02-12', '2025-02-12', 'A', 'https://www.nature.com/articles/s41534-024-00952-4.pdf'],
  ['rustfoundation.org/media/10-years-of-stable-rust', '2025-05-15', '2025-05-15', 'D', 'https://rustfoundation.org/media/10-years-of-stable-rust-an-infrastructure-story/'],
  ['discuss.python.org/t/the-2024-python-developers-survey', '2025-08-18', '2024/2025', 'D', 'https://discuss.python.org/t/the-2024-python-developers-survey-results-are-here/102771'],
  ['lp.jetbrains.com/python-developers-survey-2024', '2025-08-18', '2024/2025', 'D', 'https://discuss.python.org/t/the-2024-python-developers-survey-results-are-here/102771'],
  ['publications.jrc.ec.europa.eu/repository/handle/JRC131202', '2022-12-21', '2021/2022', 'A', 'https://publications.jrc.ec.europa.eu/repository/handle/JRC131202'],
  ['Revocation%20Whitepaper', '2023-10-06', '2023-10-06', 'A', 'https://ec.europa.eu/digital-building-blocks/sites/download/attachments/659621351/%28EBSI%29.%28Revocation%20Whitepaper%29.%28V1.0%29.pdf'],
  ['mas.gov.sg/news/speeches/2024/tokenisation', '2024-11-04', '2024-11-04', 'A', 'https://www.mas.gov.sg/news/speeches/2024/tokenisation-in-financial-services-pathways-to-scale'],
  ['realpython.com/interview-sebastian-ramirez', '2021-06-07', '2021', 'A', 'https://realpython.com/interview-sebastian-ramirez/'],
  ['usenix.org/conference/osdi25/presentation/lyerly', '2025-07', '2025-07', 'A', 'https://www.usenix.org/conference/osdi25/presentation/lyerly'],
  ['kafka.apache.org/36/operations/monitoring/', '2023-10-10', '2023-10-10', 'A', 'https://kafka.apache.org/blog/2023/10/10/apache-kafka-3.6.0-release-announcement/'],
  ['dropbox.tech/infrastructure/magic-pocket-infrastructure', '2016-03-14', '2016', 'A', 'https://dropbox.tech/infrastructure/magic-pocket-infrastructure'],
  ['dropbox.tech/infrastructure/inside-the-magic-pocket', '2016-05-06', '2016', 'A', 'https://dropbox.tech/infrastructure/inside-the-magic-pocket'],
  ['world.hey.com/dhh/our-cloud-exit-savings', '2024-10-17', '2024', 'A', 'https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd'],
  ['laravel.com/php/docs/13.x/', '', '2026-03-17', 'B', 'https://laravel.com/php/docs/releases'],
  ['lua.org/manual/5.5/', '2025-12-22', '2025-12-22', 'A', 'https://www.lua.org/versions.html'],
  ['lua.org/versions.html', '', '2025-12-22', 'B', 'https://www.lua.org/versions.html'],
  ['planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13135.htm', '2026-10-09', '2026-10-09', 'A', 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13135.htm'],
  ['aws.amazon.com/blogs/media/support-for-amazon-elastic-transcoder', '2024-11-12', '2025-11-13', 'A', 'https://aws.amazon.com/blogs/media/support-for-amazon-elastic-transcoder-ending-soon/'],
  ['aws.amazon.com/blogs/devops/aws-codecommit-returns', '2025-11-24', '2025-11-24', 'A', 'https://aws.amazon.com/blogs/devops/aws-codecommit-returns-to-general-availability/'],
  ['postgresql.org/docs/19/', '', '2026-11-19', 'B', 'https://www.postgresql.org/about/news/postgresql-19-released-3449/'],
  ['pgvector/pgvector/blob/v0.8.7/', '2026-10-01', '2026-10-01', 'A', 'https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md'],
  ['blog.cloudflare.com/sqlite-in-durable-objects', '2024-09-26', '2024-09-26', 'A', 'https://blog.cloudflare.com/sqlite-in-durable-objects/'],
  ['blog.cloudflare.com/voidzero-joins-cloudflare', '2026-06-04', '2026-06-04', 'A', 'https://blog.cloudflare.com/voidzero-joins-cloudflare/'],
  ['socket.io/docs/v4/', '', '2021-03-10', 'B', 'https://github.com/socketio/socket.io/blob/main/packages/socket.io/CHANGELOG.md'],
];
const inventory = names.map(name => {
  const source = fs.readFileSync(path.join(root, name), 'utf8');
  const { data, content } = matter(source);
  const date = String(data.date).slice(0, 10);
  const lines = content.split(/\r?\n/);
  const links = [];
  const later = [];
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    for (const match of line.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g)) {
      links.push({ line: index + 1, label: match[1], url: match[2] });
    }
    const years = [...new Set([...line.matchAll(/\b20(?:1\d|2\d|3\d)\b/g)].map(match => Number(match[0])))];
    const postdateYears = years.filter(year => year > Number(date.slice(0, 4)));
    if (postdateYears.length) later.push({ line: index + 1, years: postdateYears, text: line.slice(0, 350) });
  }
  return { name, date, links, later };
});

if (process.argv.includes('--csv') || process.argv.includes('--write-csv')) {
  const quote = value => '"' + String(value ?? '').replace(/"/g, '""') + '"';
  const rows = [['article', 'publication_date', 'line', 'source_label', 'source_url', 'source_date', 'fact_or_release_date', 'classification', 'evidence', 'audit_note'].map(quote).join(',')];
  for (const article of inventory) for (const link of article.links) {
    const match = verified.find(item => link.url.includes(item[0]));
    let sourceDate = match?.[1] || '';
    let factDate = match?.[2] || '';
    let classification = match?.[3] || 'E';
    let evidence = match?.[4] || '';
    let note = match ? 'Data e enquadramento verificados na fonte indicada; conferir atualizações posteriores da página dinâmica.' : 'Data de publicação/atualização ou versão histórica ainda não verificada; não presumir anacronismo.';
    if (!match) {
      const dated = link.url.match(/\/(20\d\d)\/(\d\d)\/(\d\d)(?:\/|$)/);
      if (dated) {
        sourceDate = `${dated[1]}-${dated[2]}-${dated[3]}`;
        note = 'Data aparente no endereço; conferir na página de origem antes de tratar como publicação.';
      }
    }
    rows.push([article.name, article.date, link.line, link.label, link.url, sourceDate, factDate, classification, evidence, note].map(quote).join(','));
  }
  if (process.argv.includes('--write-csv')) {
    fs.writeFileSync(path.join(process.cwd(), 'EDITORIAL_CHRONOLOGY_SOURCES.csv'), rows.join('\n') + '\n', 'utf8');
    console.log(`${rows.length - 1} fontes registradas`);
  } else console.log(rows.join('\n'));
} else if (process.argv.includes('--summary')) {
  for (const article of inventory) console.log(JSON.stringify({
    name: article.name, date: article.date, links: article.links.length,
    laterYears: [...new Set(article.later.flatMap(item => item.years))].sort(),
    laterLines: article.later.length,
  }));
} else if (process.argv.includes('--later')) {
  for (const article of inventory) for (const item of article.later) console.log(JSON.stringify({ name: article.name, date: article.date, ...item }));
} else {
  const filters = process.argv.slice(2);
  for (const article of inventory) {
    if (filters.length && !filters.some(filter => article.name.includes(filter))) continue;
    console.log(JSON.stringify(article));
  }
}
