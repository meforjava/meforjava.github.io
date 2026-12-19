
import { getPublishedPosts } from '@/app/services/posts';
import PostList from '@/app/components/PostList';
import { categoryLabel } from '@/app/services/publicationLabels';

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return [...new Set(posts.map(post => post.category).filter(Boolean))].map(category => ({ category }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const label = categoryLabel(category);
  return { title: `${label} | Tech Chain`, description: `Artigos sobre ${label.toLocaleLowerCase('pt-BR')} na Tech Chain.`, alternates: { canonical: `/categories/${category}` }, openGraph: { type: 'website', locale: 'pt_BR', title: `${label} | Tech Chain`, description: `Artigos sobre ${label.toLocaleLowerCase('pt-BR')} na Tech Chain.`, url: `/categories/${category}` } };
}

export default async function CategoryPage({ params }) {

  const { category } = await params;

  const allPosts = await getPublishedPosts();
  
  const filteredPosts = allPosts.filter(post => post.category === category);

  return (
    <div className="post-list-page">
      <h1>Artigos em {categoryLabel(category)}</h1>
      {filteredPosts.length > 0 ? <PostList posts={filteredPosts} /> : <p>Nenhum artigo nesta categoria.</p>}
    </div>
  );
}
