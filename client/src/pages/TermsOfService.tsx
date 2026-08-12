/* FingPay terms page: plain-language website terms for the pre-seed public site; counsel should review before publication. */
import PageIntro from '@/components/PageIntro';
import PageShell from '@/components/PageShell';

export default function TermsOfService() {
  return (
    <PageShell>
      <PageIntro eyebrow="Legal" title="Terms of Service" description="These terms describe the basic conditions for using the FingPay website and its interactive product demonstration." />
      <article className="container max-w-4xl py-20 md:py-28">
        <div className="prose prose-gray max-w-none prose-headings:font-[Sora] prose-headings:tracking-[-0.03em]">
          <p><strong>Last updated: August 2026.</strong> These draft terms are intended for the FingPay website and should be reviewed by qualified legal counsel before publication or use in a commercial deployment.</p>
          <h2>1. Website use</h2><p>You may use this website for lawful informational purposes. You may not misuse the website, interfere with its operation, attempt unauthorized access, or use the website to violate applicable law.</p>
          <h2>2. Product information</h2><p>Website content describes FingPay’s product vision, architecture, target markets, and planned capabilities. Information may change as the product develops and does not constitute a promise that a particular feature or service is currently available.</p>
          <h2>3. Interactive demonstration</h2><p>The transaction demo is illustrative only. It does not process a real payment, capture biometric information, create an account, connect to a financial institution, or provide a receipt with monetary value.</p>
          <h2>4. Intellectual property</h2><p>FingPay and the website’s content, design, branding, and materials are owned by or licensed to FingPay unless otherwise stated. You may not reproduce, modify, or distribute materials except as permitted by law or with written permission.</p>
          <h2>5. No warranties</h2><p>The website is provided for general information and may contain errors, omissions, or temporary interruptions. To the extent permitted by law, FingPay disclaims warranties that are not expressly stated in these terms.</p>
          <h2>6. Changes</h2><p>FingPay may update these terms as the website and product evolve. The updated version will be posted on this page with a revised date.</p>
          <h2>7. Contact</h2><p>Questions about these terms may be sent to <a href="mailto:bintangjanuarda0809@gmail.com">bintangjanuarda0809@gmail.com</a>.</p>
        </div>
      </article>
    </PageShell>
  );
}
