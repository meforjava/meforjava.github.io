import TopBar from "./components/TopBar";
import "./styles/globals.scss";
import Footer from './components/Footer';
import AnalyticsPreferences from './components/AnalyticsPreferences';

export const metadata = {
  title: "Tech Chain",
  description: "Independent, evidence-based analysis of computing and software engineering.",
  metadataBase: new URL('https://www.techchain.com.br'),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="sr-only skip-link" href="#main-content">Skip to main content</a>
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
