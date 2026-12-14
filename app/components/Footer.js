import Link from 'next/link';
import AnalyticsPreferenceButton from './AnalyticsPreferenceButton';

export default function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-main">
      <div><Link href="/" className="footer-wordmark">TECHCHAIN<span>.</span></Link><p>Independent technical analysis for engineering practice.</p></div>
      <nav className="footer-links" aria-label="Footer links">
        <Link href="/articles">Articles</Link><Link href="/editorial">About / Editorial</Link><Link href="/contact">Contact</Link>
        <Link href="/privacy-policy">Privacy</Link><Link href="/terms-of-use">Terms of Use</Link>
      </nav>
    </div>
    <div className="footer-lower"><span>© {new Date().getFullYear()} Tech Chain</span><span>Depth over volume. Evidence over opinion.</span><AnalyticsPreferenceButton /></div>
  </div></footer>;
}
