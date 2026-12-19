import TopBar from "./components/TopBar";
import "./styles/globals.scss";
import Footer from './components/Footer';
import AnalyticsPreferences from './components/AnalyticsPreferences';

export const metadata = {
  title: "Tech Chain",
  description: "Análises independentes de computação e engenharia de software, fundamentadas em evidências.",
  metadataBase: new URL('https://www.techchain.com.br'),
  openGraph: { locale: 'pt_BR', siteName: 'Tech Chain' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="sr-only skip-link" href="#main-content">Pular para o conteúdo principal</a>
        <TopBar />
        <main className="site-main" id="main-content">
          {children}
        </main>
        <Footer />
        <AnalyticsPreferences />
      </body>
    </html>
  );
}
