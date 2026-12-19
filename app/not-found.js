import Link from 'next/link';

export const metadata = {
  title: 'Página não encontrada | Tech Chain',
  robots: { index: false },
};

export default function NotFound() {
  return <div className="container archive-page">
    <header className="page-intro">
      <span className="eyebrow">Erro 404</span>
      <h1>Página não encontrada.</h1>
      <p>O endereço pode ter mudado ou a página pode não estar disponível.</p>
      <Link href="/" className="button-text">Voltar ao início ↗</Link>
    </header>
  </div>;
}
