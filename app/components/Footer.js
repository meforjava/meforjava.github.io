import Link from 'next/link';
import AnalyticsPreferenceButton from './AnalyticsPreferenceButton';

export default function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-main">
      <div><Link href="/" className="footer-wordmark">TECHCHAIN<span>.</span></Link><p>Análises técnicas independentes para quem trabalha com engenharia.</p></div>
      <nav className="footer-links" aria-label="Links do rodapé">
        <Link href="/articles">Artigos</Link><Link href="/editorial">Sobre / Editorial</Link><Link href="/contact">Contato</Link>
        <Link href="/privacy-policy">Privacidade</Link><Link href="/terms-of-use">Termos de Uso</Link>
      </nav>
    </div>
    <div className="footer-lower"><span>© {new Date().getFullYear()} Tech Chain</span><span>Profundidade antes de volume. Evidências antes de opiniões.</span><AnalyticsPreferenceButton /></div>
  </div></footer>;
}
