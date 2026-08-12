/* FingPay transaction demo page: a dedicated, accessible page for experiencing the supplied touchless scanner interaction. */
import PageIntro from '@/components/PageIntro';
import PageShell from '@/components/PageShell';
import TransactionDemo from '@/components/TransactionDemo';

export default function TransactionDemoPage() {
  return (
    <PageShell>
      <PageIntro eyebrow="Interactive demonstration" title="See how FingPay turns a fingerprint into a payment." description="This interactive walkthrough illustrates the experience of a touchless fingerprint transaction. It is a product demonstration only and does not process a real payment." />
      <TransactionDemo />
    </PageShell>
  );
}

