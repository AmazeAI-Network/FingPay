/* FingPay privacy page: clear draft policy structure for a pre-seed product website; counsel should review before publication. */
import PageIntro from '@/components/PageIntro';
import PageShell from '@/components/PageShell';

export default function PrivacyPolicy() {
  return (
    <PageShell>
      <PageIntro eyebrow="Legal" title="Privacy Policy" description="This page explains the categories of information FingPay may process through this website and how that information is intended to be handled." />
      <article className="container max-w-4xl py-20 md:py-28">
        <div className="prose prose-gray max-w-none prose-headings:font-[Sora] prose-headings:tracking-[-0.03em]">
          <p><strong>Last updated: August 2026.</strong> This draft policy is intended for the FingPay website and should be reviewed and adapted by qualified legal counsel before publication or use in a regulated payment deployment.</p>
          <h2>1. Information we may receive</h2><p>We may receive information that visitors provide when they contact FingPay, request information, or interact with this website. This can include name, business contact details, organization, role, and the content of a message.</p>
          <h2>2. Website and technical information</h2><p>Like most websites, the service may receive technical information such as browser type, device type, approximate location, pages viewed, and security logs. This information helps maintain website performance and protect the service.</p>
          <h2>3. Biometric demonstration</h2><p>The transaction demonstration on this website is designed to be a local visual simulation. It does not capture, store, transmit, or match a visitor’s biometric data and does not connect to a bank account or payment network.</p>
          <h2>4. How information may be used</h2><p>Information may be used to respond to inquiries, maintain and improve the website, understand interest in FingPay, protect the service, and comply with applicable legal obligations.</p>
          <h2>5. Sharing and service providers</h2><p>FingPay may use service providers that support hosting, analytics, communications, security, or website operations. Information should only be shared as necessary for those purposes and subject to appropriate safeguards.</p>
          <h2>6. Retention and security</h2><p>Information should be retained only for as long as needed for the purpose collected, legal requirements, or legitimate business operations. FingPay intends to use reasonable administrative, technical, and organizational safeguards.</p>
          <h2>7. Contact</h2><p>Questions about this policy may be sent to <a href="mailto:bintangjanuarda0809@gmail.com">bintangjanuarda0809@gmail.com</a>.</p>
        </div>
      </article>
    </PageShell>
  );
}
