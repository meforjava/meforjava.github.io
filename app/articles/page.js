import Link from 'next/link';
import { getPublishedPosts } from '../services/posts';
import PostList from '../components/PostList';

export const metadata = {
  title: 'Artigos | Tech Chain',
  description: 'Explore o acervo de artigos e análises da Tech Chain.',
  alternates: { canonical: '/articles' },
  openGraph: { type: 'website', locale: 'pt_BR', title: 'Artigos | Tech Chain', description: 'Explore o acervo de artigos e análises da Tech Chain.', url: '/articles' },
};

export default async function ArchivePage() {
  const posts = await getPublishedPosts();
  return <div className="container archive-page"><div className="page-kicker"><Link href="/" className="backlink">← Início</Link></div><header className="page-intro"><span className="eyebrow">Publicações / Acervo</span><h1>Artigos e análises.</h1><p>Explore as publicações da Tech Chain por tema ou busque no acervo.</p></header><PostList posts={posts} searchable /></div>;
}
