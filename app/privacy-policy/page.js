import Link from 'next/link';
import InstitutionalPage from '../components/InstitutionalPage';

export const metadata = {
  title: 'Privacy Policy | Tech Chain',
  description: 'How Tech Chain handles contact messages, analytics, site preferences, and related personal data.',
  alternates: { canonical: '/privacy-policy' },
  openGraph: { type: 'website', title: 'Privacy Policy | Tech Chain', description: 'How Tech Chain handles contact messages, analytics, site preferences, and related personal data.', url: '/privacy-policy' },
};

export default function PrivacyPolicy() {
  return <InstitutionalPage label="Publication / Privacy" title="Privacy Policy" intro="This notice explains the personal data involved when you read Tech Chain or contact the publication." date="2026-12-03">
    <section><h2>Who is responsible and what this covers</h2>
      <p>Tech Chain operates this website. The legal identity of the person or organization acting as data controller has not yet been published. This notice covers the website, its contact form, and optional audience measurement. Questions and privacy requests can be sent through the <Link href="/contact">contact page</Link>.</p>
    </section>
    <section><h2>Contact messages</h2>
      <p>The contact form asks for your name, email address, subject, and message. These fields are required so the publication can receive, assess, and reply to your inquiry. Your message may contain other personal information that you choose to provide. The form sends these details from your browser to a Supabase database; it does not publish them on the site. Supabase also receives technical request information when the form is submitted. The database schema records a submission identifier and creation time.</p>
      <p>Handling a message and any follow-up is based on the publication’s legitimate interest in responding to correspondence, subject to your rights under applicable law. Please avoid including sensitive information unless it is necessary for your inquiry.</p>
    </section>
    <section><h2>Site access, preferences, and analytics</h2>
      <p>Loading the site necessarily sends technical request information, such as an IP address and browser headers, to the web host. The site’s theme control saves your light or dark preference in your browser’s local storage. An analytics preference is also saved there.</p>
      <p>Google Analytics is optional. It loads only if you select “Allow analytics.” When enabled, Google Analytics may use first-party cookies, including <code>_ga</code>, and collect usage, device, browser, and approximate location information to measure readership. Your choice can be changed using “Analytics preferences” in the footer. Declining does not affect access to articles or the contact form.</p>
    </section>
    <section><h2>Service providers and transfers</h2>
      <p>GitHub Pages hosts the site, Supabase receives contact submissions, and Google provides analytics when enabled. These providers may process data outside Brazil, including through service operations and support. The locations and legal safeguards applicable to this site’s transfers have not yet been confirmed. Links to external sites are governed by those sites’ own notices.</p>
    </section>
    <section><h2>Retention and security</h2>
      <p>Contact messages are retained for handling and follow-up. A fixed retention period and deletion schedule have not yet been published. Deleting a database record may not immediately remove copies held in provider backups. Hosting logs and analytics data follow provider practices and settings that have not yet been confirmed for this site. Your browser keeps theme and analytics preferences until you change them or clear its storage. The contact database is configured to accept public submissions without granting public read, update, or delete access. This is a limited technical safeguard, not a guarantee of security.</p>
    </section>
    <section><h2>Your rights</h2>
      <p>Under Brazil’s General Data Protection Law (LGPD), you may request confirmation of processing, access, correction, and, where applicable, anonymization, blocking, deletion, portability, information about sharing, or objection. You may also ask about the consequences of withholding consent, withdraw consent for optional analytics, and petition the Brazilian data protection authority. Some requests are subject to legal conditions or retention obligations.</p>
      <p>Use the <Link href="/contact">contact form</Link> with “Privacy request” as the subject. Include enough information to identify the relevant message or request, but do not send identity documents unless requested through an appropriate channel. We may need to verify that a request relates to your data.</p>
    </section>
    <section><h2>Updates</h2>
      <p>Changes to this notice will be published here with a new effective date. Material changes in services or data practices should be reflected before they take effect.</p>
    </section>
  </InstitutionalPage>;
}
