import Link from 'next/link';
import InstitutionalPage from '../components/InstitutionalPage';

export const metadata = {
  title: 'Terms of Use | Tech Chain',
  description: 'The terms for reading, citing, and reusing Tech Chain editorial and technical material.',
  alternates: { canonical: '/terms-of-use' },
  openGraph: { type: 'website', title: 'Terms of Use | Tech Chain', description: 'The terms for reading, citing, and reusing Tech Chain editorial and technical material.', url: '/terms-of-use' },
};

export default function TermsOfUse() {
  return <InstitutionalPage label="Publication / Terms" title="Terms of Use" intro="Conditions for accessing, citing, and reusing Tech Chain’s editorial content and technical examples." date="2026-12-03">
    <section><h2>Nature of the publication</h2><p>Tech Chain is an independent technical publication. Its articles offer reporting, explanation, and analysis for readers interested in engineering and technology. They are published for informational and educational purposes.</p></section>
    <section><h2>Copyright and other rights</h2><p>Original editorial work is protected by applicable copyright law. Contributors may retain rights in their own work. Photographs, illustrations, quotations, referenced publications, trademarks, and other third-party material remain subject to their respective owners’ rights and licenses. Inclusion on Tech Chain does not transfer those rights to the publication or its readers.</p><p>Source code and technical examples may have separate license terms where identified. A repository license, an upstream project license, or a license stated alongside a particular work governs that material; no site-wide open-source or Creative Commons license is granted by this page.</p></section>
    <section><h2>Citation and reuse</h2><p>You may link to articles and cite them with appropriate attribution. Educational or academic use and quotation are subject to applicable copyright exceptions and the rights of the material’s owner. Reproducing or redistributing a full article, image, or other protected work, including for commercial use, may require permission unless a separate license or statutory exception allows it.</p><p>Before reusing technical examples, check their accompanying license and any third-party dependencies. For permission or attribution questions, use the <Link href="/contact">contact page</Link>.</p></section>
    <section><h2>Technical information</h2><p>Technical examples and analysis may depend on a particular version, environment, or set of assumptions. Evaluate them independently before use in production and verify current documentation and security implications. Tech Chain aims to correct substantive errors, but publication does not guarantee that an example is suitable for every use.</p></section>
    <section><h2>External resources</h2><p>Links and citations help readers examine evidence and context. External sites and separately licensed resources are controlled by their respective operators. A link does not transfer responsibility for their content or change their license terms.</p></section>
    <section><h2>Law, questions, and updates</h2><p>Legal rights and obligations depend on the law applicable to the parties and circumstances. These terms do not designate an exclusive court or limit mandatory protections available to readers. For questions about these terms, corrections, or permissions, use the <Link href="/contact">contact page</Link>. Changes to these terms will be dated and published here.</p></section>
  </InstitutionalPage>;
}
