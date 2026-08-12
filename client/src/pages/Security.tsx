/* FingPay security page: explains biometric, transaction, infrastructure, and governance layers without overstating compliance status. */
import { BadgeCheck, Fingerprint, LockKeyhole, ScanLine, ServerCog, ShieldCheck } from 'lucide-react';
import PageIntro from '@/components/PageIntro';
import PageShell from '@/components/PageShell';

const layers = [
  { icon: Fingerprint, title: 'Identity-first authentication', detail: 'Authenticate the individual through biometric verification instead of relying on a device, card, password, PIN, or QR code.' },
  { icon: ScanLine, title: 'Liveness and signal checks', detail: 'Use liveness detection and biometric signal analysis to help distinguish a genuine interaction from an attempted replay or spoof.' },
  { icon: LockKeyhole, title: 'Protected transaction flow', detail: 'Keep identity verification, authorization, settlement, and receipt events connected through controlled payment infrastructure.' },
  { icon: ServerCog, title: 'Operational controls', detail: 'Give enterprise operators visibility into terminals, merchants, transaction history, access, and service health.' },
];

export default function Security() {
  return (
    <PageShell>
      <PageIntro eyebrow="Security and trust" title="A payment credential that stays with the person, not the device." description="FingPay is designed to reduce the attack surface created by lost devices, shared credentials, copied QR codes, and payment instruments that can be stolen or forgotten." />
      <section className="py-24 md:py-32"><div className="container"><div className="grid gap-5 md:grid-cols-2">{layers.map(({ icon: Icon, title, detail }, index) => <article key={title} className="rounded-[1.5rem] border border-gray-200 p-7"><div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0052CC]"><Icon className="h-6 w-6" /></div><span className="font-mono text-xs text-gray-400">0{index + 1}</span></div><h2 className="mt-8 text-2xl font-bold tracking-[-0.025em] text-gray-950">{title}</h2><p className="mt-3 leading-7 text-gray-600">{detail}</p></article>)}</div></div></section>
      <section className="bg-[#F5F8FC] py-24 md:py-32"><div className="container"><div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:items-center"><div><div className="section-kicker">Trust by design</div><h2 className="mt-5 text-4xl tracking-[-0.035em] text-gray-950 md:text-5xl">Security is a system, not a checkbox.</h2><p className="mt-6 text-lg leading-8 text-gray-600">FingPay’s product direction pairs biometric identity with enterprise-grade infrastructure, clear operator controls, and governance that can evolve with regulated payment deployments.</p></div><div className="space-y-4">{['Clear consent and enrollment flows', 'Least-privilege operational access', 'Auditable transaction and identity events', 'Privacy-aware biometric system design'].map((item) => <div key={item} className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5"><BadgeCheck className="h-5 w-5 text-[#06B6D4]" /><span className="font-semibold text-gray-900">{item}</span></div>)}</div></div></div></section>
      <section className="bg-[#071A3A] py-24 text-white md:py-32"><div className="container"><div className="max-w-3xl"><div className="section-kicker text-cyan-300">Responsible rollout</div><h2 className="mt-5 text-4xl tracking-[-0.035em] md:text-5xl">Start in environments where trust can be measured.</h2><p className="mt-6 text-lg leading-8 text-blue-100/75">Hospitals, universities, industrial parks, and corporate campuses provide controlled ecosystems for testing speed, security, usability, and operations before expanding into broader commerce.</p><a href="/transaction-demo" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white"><ShieldCheck className="h-4 w-4" /> See the transaction flow</a></div></div></section>
    </PageShell>
  );
}

