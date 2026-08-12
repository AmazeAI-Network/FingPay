/* FingPay product story: identity replaces payment friction through a visual, asymmetric flow. */
import { ArrowRight, Lock, ShieldCheck, Smartphone, Zap } from 'lucide-react';
import { IdentityMark } from './IdentityMark';

export default function FeaturesSection() {
  const features = [
    { icon: Lock, title: 'Biometric payment authentication', description: 'Authenticate the person—not the device—with advanced fingerprint verification and liveness detection.' },
    { icon: Zap, title: 'One-second checkout', description: 'Move from identity to authorization in a single, fast interaction built for high-volume environments.' },
    { icon: ShieldCheck, title: 'Enterprise-grade protection', description: 'Encryption, auditability, and compliance-ready controls designed for financial infrastructure.' },
    { icon: Smartphone, title: 'No device required', description: 'Eliminate the dependency on cards, wallets, phones, passwords, PINs, and QR codes.' },
  ];

  return (
    <section id="features" className="relative overflow-hidden bg-white py-24 md:py-32">
      <IdentityMark className="pointer-events-none absolute -right-24 top-16 h-80 w-80 text-[#0052CC]" opacity={0.035} />
      <div className="container">
        <div className="grid items-start gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <div className="lg:sticky lg:top-28">
            <div className="section-kicker">The identity-native shift</div>
            <h2 className="mt-5 max-w-xl text-4xl leading-tight tracking-[-0.035em] text-gray-950 md:text-5xl">Payments should authenticate people, not possessions.</h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-gray-600">Traditional payment methods ask people to carry something or remember something. FingPay makes identity the most effortless credential in the transaction.</p>
            <div className="relative mt-10 overflow-hidden rounded-[1.75rem] border border-blue-100 bg-blue-50 shadow-[0_20px_60px_rgba(0,82,204,0.1)]">
              <img src="/manus-storage/fingpay-feature-seamless_49ca4d56.png" alt="Biometric identity flowing into a seamless payment" className="h-60 w-full object-cover mix-blend-multiply opacity-90" />
              <div className="absolute inset-x-5 bottom-5 rounded-xl border border-white/70 bg-white/85 p-4 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0052CC]">One identity. Every transaction.</p>
                <p className="mt-1 text-sm font-medium text-gray-900">FingPay turns biometric verification into a universal payment primitive.</p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {features.map(({ icon: Icon, title, description }, index) => (
              <div key={title} className="group flex gap-6 py-8 md:py-10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#0052CC] transition-colors group-hover:bg-[#0052CC] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-gray-950">{title}</h3>
                    <span className="font-mono text-xs text-gray-400">0{index + 1}</span>
                  </div>
                  <p className="mt-2 max-w-xl leading-7 text-gray-600">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-24 overflow-hidden rounded-[2rem] bg-[#071A3A] p-8 text-white md:p-12">
          <IdentityMark className="pointer-events-none absolute -right-8 -top-14 h-72 w-72 text-white" opacity={0.07} />
          <div className="relative">
            <div className="section-kicker text-cyan-300">The payment sequence</div>
            <h3 className="mt-4 max-w-2xl text-3xl leading-tight tracking-[-0.03em] md:text-4xl">From human identity to receipt in one clean motion.</h3>
            <div className="mt-10 grid gap-3 md:grid-cols-4">
              {['Identity', 'Authenticate', 'Authorize', 'Receipt'].map((step, index) => (
                <div key={step} className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-5">
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-mono text-xs text-cyan-300">0{index + 1}</span>
                    {index < 3 && <ArrowRight className="hidden h-4 w-4 text-white/40 md:block" />}
                  </div>
                  <p className="font-semibold">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
