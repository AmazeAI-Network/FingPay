/* FingPay product page: product pillars, terminal experience, cloud operations, and integration architecture. */
import { ArrowRight, BarChart3, Cloud, Fingerprint, Gauge, Layers3, ShieldCheck } from 'lucide-react';
import PageIntro from '@/components/PageIntro';
import PageShell from '@/components/PageShell';
import TransactionDemo from '@/components/TransactionDemo';

const pillars = [
  { icon: Layers3, title: 'Enterprise Platform', detail: 'Manage identity for students, employees, patients, and visitors while connecting payment with the environments they already use.' },
  { icon: BarChart3, title: 'Merchant Platform', detail: 'Give operators settlement visibility, device management, transaction history, and analytics in one control layer.' },
  { icon: Fingerprint, title: 'Consumer Experience', detail: 'Offer passwordless account management, payment history, and security controls without another wallet to carry.' },
  { icon: Cloud, title: 'Cloud Infrastructure', detail: 'Scale biometric payment programs across controlled ecosystems with service orchestration and operational insight.' },
];

export default function Product() {
  return (
    <PageShell>
      <PageIntro eyebrow="Product architecture" title="A complete payment stack built around identity." description="FingPay combines the biometric terminal, identity verification, merchant operations, and payment infrastructure required to make fingerprint payments practical at enterprise scale.">
        <a href="/transaction-demo" className="inline-flex items-center rounded-lg bg-[#0052CC] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0041A3]">Try the transaction demo <ArrowRight className="ml-2 h-4 w-4" /></a>
        <a href="#hardware" className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 hover:bg-gray-50">See the terminal</a>
      </PageIntro>

      <section className="py-24 md:py-32">
        <div className="container">
          <div className="max-w-2xl">
            <div className="section-kicker">Product pillars</div>
            <h2 className="mt-5 text-4xl tracking-[-0.035em] text-gray-950 md:text-5xl">Infrastructure that makes biometric payments deployable.</h2>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {pillars.map(({ icon: Icon, title, detail }, index) => (
              <div key={title} className="group rounded-[1.5rem] border border-gray-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_60px_rgba(0,82,204,0.1)]">
                <div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0052CC] group-hover:bg-[#0052CC] group-hover:text-white"><Icon className="h-6 w-6" /></div><span className="font-mono text-xs text-gray-400">0{index + 1}</span></div>
                <h3 className="mt-8 text-2xl font-bold tracking-[-0.025em] text-gray-950">{title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="hardware" className="bg-[#F5F8FC] py-24 md:py-32">
        <div className="container">
          <div className="grid items-center gap-14 lg:grid-cols-[0.94fr_1.06fr] lg:gap-24">
            <div>
              <div className="section-kicker">Biometric payment terminal</div>
              <h2 className="mt-5 text-4xl tracking-[-0.035em] text-gray-950 md:text-5xl">A familiar gesture, designed as infrastructure.</h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">The FingPay terminal is designed around touchless fingerprint verification, liveness detection, and edge AI processing so checkout feels immediate while the system stays focused on trust.</p>
              <div className="mt-8 space-y-4">
                {[
                  ['Touchless fingerprint scan', 'Guide a finger into the scanner opening without requiring a card or phone.'],
                  ['Liveness detection', 'Validate a live user at the point of interaction and reduce spoofing risk.'],
                  ['Edge AI processing', 'Process identity signals close to the terminal for a fast, resilient experience.'],
                ].map(([title, detail]) => <div key={title} className="border-t border-gray-200 pt-4"><p className="font-bold text-gray-950">{title}</p><p className="mt-1 text-sm leading-6 text-gray-600">{detail}</p></div>)}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] bg-[#0A0F18] p-5 shadow-[0_24px_80px_rgba(16,46,94,0.16)] md:p-8">
              <img src="/manus-storage/fingpay-scanner-touchless_85c75cd8.jpg" alt="Finger placed into a touchless fingerprint scanner" className="h-[360px] w-full rounded-[1.5rem] object-cover md:h-[460px]" />
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-white"><div><p className="text-xs uppercase tracking-[0.16em] text-cyan-300">Hardware interaction</p><p className="mt-1 font-semibold">Place. Match. Pay.</p></div><Gauge className="h-6 w-6 text-cyan-300" /></div>
            </div>
          </div>
        </div>
      </section>

      <TransactionDemo />

      <section id="security" className="py-24 md:py-32">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: 'Enterprise security', text: 'Biometric identity, encryption, auditability, and compliance-ready controls.' },
              { icon: Cloud, title: 'Cloud operations', text: 'Scalable infrastructure for terminals, merchants, settlement, and analytics.' },
              { icon: BarChart3, title: 'Actionable insight', text: 'Transaction history and analytics for operators who need visibility.' },
            ].map(({ icon: Icon, title, text }) => <div key={title} className="rounded-[1.5rem] border border-gray-200 p-7"><Icon className="h-6 w-6 text-[#0052CC]" /><h3 className="mt-8 text-xl font-bold text-gray-950">{title}</h3><p className="mt-2 leading-7 text-gray-600">{text}</p></div>)}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

