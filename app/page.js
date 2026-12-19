import Link from 'next/link';
import Image from 'next/image';
import { getPublishedPosts } from './services/posts';
import { categoryLabel } from './services/publicationLabels';
import { byline, displayDate, plainExcerpt } from './services/editorial';

const homeTitle = 'Tech Chain — Publicação técnica independente';
const homeDescription = 'Análises independentes de computação e engenharia de software, baseadas em evidências, fontes primárias e prática de engenharia.';

export const metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'pt_BR', title: homeTitle, description: homeDescription, url: '/', images: [{ url: '/editorial/og-fallback.png', alt: 'Tech Chain — publicação técnica independente' }] },
  twitter: { card: 'summary_large_image', title: homeTitle, description: homeDescription, images: ['/editorial/og-fallback.png'] },
};

export default async function Home() {
  const posts = await getPublishedPosts();
  const featured = posts.find(post => post.featured) || posts[0];
  const latest = posts.filter(post => post.slug !== featured?.slug).slice(0, 4);

  return <>
    <div className="container">
      {featured && <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow">Destaque / {categoryLabel(featured.category)}</span>
          <h1 id="hero-title">{featured.title}</h1>
          {(featured.abstract || featured.excerpt) && <p>{plainExcerpt(featured.abstract || featured.excerpt)}</p>}
          <div className="hero-meta">{byline(featured) && <><strong>{byline(featured)}</strong><span aria-hidden="true">·</span></>}<time dateTime={featured.date}>{displayDate(featured.date)}</time><span aria-hidden="true">·</span><span>{featured.type === 'profile' ? 'Perfil profissional' : 'Artigo'}</span></div>
          <Link href={`/posts/${featured.slug}`} className="button-primary">Ler o artigo <span className="arrow" aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-art"><Image src="/editorial/cover-network.svg" alt="" fill priority sizes="(max-width: 780px) 100vw, 45vw" /><div className="hero-caption"><span>TECH CHAIN / {categoryLabel(featured.category).toUpperCase()}</span><span>DESTAQUE</span></div></div>
      </section>}
      <div className="home-below">
        <section aria-labelledby="latest-title"><div className="section-top"><div><span className="eyebrow">O acervo</span><h2 className="section-title" id="latest-title">Artigos recentes.</h2></div><Link href="/articles" className="button-text">Ver todos os artigos <span className="arrow" aria-hidden="true">↗</span></Link></div>
          <div className="story-list">{latest.map((post, index) => <article className="story-row" key={post.slug}><div className="story-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div><div><span className="eyebrow">{categoryLabel(post.category)} / <time dateTime={post.date}>{displayDate(post.date)}</time></span><h3><Link href={`/posts/${post.slug}`}>{post.title}</Link></h3><div className="meta">{byline(post) && <span>{byline(post)}</span>}</div></div><Link href={`/posts/${post.slug}`} className="story-arrow" aria-label={`Ler ${post.title}`}>↗</Link></article>)}</div>
        </section>
        <aside className="side-statement"><span className="eyebrow">Sobre a publicação</span><h2>Questões de engenharia exigem evidências.</h2><p>A Tech Chain é uma publicação técnica independente sobre computação e engenharia de software. Examinamos mecanismos, escolhas e limites com base em fontes e trabalho reproduzível.</p><Link href="/editorial" className="button-text">Conheça nossa abordagem editorial <span className="arrow" aria-hidden="true">↗</span></Link></aside>
      </div>
    </div>
    <section className="pillars"><div className="container"><span className="eyebrow">Um foco editorial claro</span><h2>Profundidade antes de volume.</h2><div className="pillar-grid"><div className="pillar"><span>01</span><h3>Ideias</h3><p>Artigos e análises sobre questões reais de engenharia.</p></div><div className="pillar"><span>02</span><h3>Pessoas</h3><p>As pessoas, decisões e ideias de engenharia por trás de tecnologias influentes.</p></div><div className="pillar"><span>03</span><h3>Contexto</h3><p>Autoria, datas, fontes e formatos claros em cada publicação.</p></div></div></div></section>
  </>;
}
