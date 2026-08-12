/* FingPay security section: biometric trust is shown through evidence, controls, and a clear comparison. */
import { Check, CheckCircle2, Fingerprint, Lock, ScanLine, ShieldCheck } from 'lucide-react';
import { IdentityMark } from './IdentityMark';

export default function SecuritySection() {
  const controls = [
    { icon: Fingerprint, title: 'Finger vein intelligence', detail: 'Verify the person behind the payment with a deeper biometric signal.' },
    { icon: ScanLine, title: 'Liveness detection', detail: 'Block spoofing attempts and ensure a real person is present.' },
    { icon: Lock, title: 'Edge AI processing', detail: 'Keep sensitive biometric processing close to the point of identity.' },
    { icon: ShieldCheck, title: 'Compliance-ready controls', detail: 'Build toward GDPR, PCI-DSS, and enterprise governance requirements.' },
  ];

  const comparison = [
    ['Can be lost or stolen', 'No', 'No', 'No', 'No'],
    ['Requires a device', 'Usually', 'Yes', 'Yes', 'No'],
    ['Can be shared', 'Sometimes', 'Sometimes', 'Sometimes', 'No'],
    ['Fraud-resistant by design', 'No', 'No', 'No', 'Yes'],
    ['One-second checkout', 'Rarely', 'Rarely', 'Rarely', 'Yes'],
  ];

  return (
    <section id="security" className="relative overflow-hidden bg-white py-24 md:py-32">
      <IdentityMark className="pointer-events-none absolute -right-16 top-12 h-80 w-80 text-[#06B6D4]" opacity={0.035} />
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#071A3A] p-5 shadow-[0_24px_80px_rgba(7,26,58,0.18)] md:p-7">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(6,182,212,0.28),transparent_34%)]" />
            <img src="/manus-storage/fingpay-feature-security_ed67497d.png" alt="Biometric security and liveness detection illustration" className="relative h-[380px] w-full rounded-[1.5rem] object-cover opacity-90 mix-blend-screen md:h-[500px]" />
            <div className="relative mt-5 flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.07] p-4 text-white">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-cyan-300">Security posture</p>
                <p className="mt-1 font-semibold">Identity verified at the source.</p>
              </div>
              <CheckCircle2 className="h-6 w-6 text-cyan-300" />
            </div>
          </div>

          <div>
            <div className="section-kicker">Trust is the product</div>
            <h2 className="mt-5 max-w-xl text-4xl leading-tight tracking-[-0.035em] text-gray-950 md:text-5xl">Your most secure credential is the one that cannot be handed over.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">FingPay is designed as a global identity layer for financial transactions, with biometric controls that reduce credential theft, fraud, and account sharing.</p>
            <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
              {controls.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="flex gap-4 py-5">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-[#0052CC]" />
                  <div>
                    <h3 className="font-bold text-gray-950">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-24 overflow-hidden rounded-[2rem] border border-gray-200 bg-[#F8FAFD] p-6 md:p-10">
          <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="section-kicker">Identity advantage</div>
              <h3 className="mt-3 text-3xl tracking-[-0.03em] text-gray-950">A payment credential that stays with the person.</h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-gray-600">FingPay is built for a future where security is inherent, not another step at checkout.</p>
          </div>
          <div className="relative mt-8 overflow-x-auto">
            <table className="w-full min-w-[720px] border-separate border-spacing-0 text-sm">
              <thead>
                <tr>
                  <th className="border-b border-gray-200 px-4 py-4 text-left font-semibold text-gray-900">Signal</th>
                  {['Cards', 'Wallets', 'QR codes', 'FingPay'].map((heading) => <th key={heading} className={`border-b border-gray-200 px-4 py-4 text-center font-semibold ${heading === 'FingPay' ? 'text-[#0052CC]' : 'text-gray-500'}`}>{heading}</th>)}
                </tr>
              </thead>
              <tbody>
                {comparison.map(([label, ...values]) => (
                  <tr key={label}>
                    <td className="border-b border-gray-200 px-4 py-4 font-medium text-gray-900">{label}</td>
                    {values.map((value, index) => <td key={`${label}-${index}`} className={`border-b border-gray-200 px-4 py-4 text-center ${index === 3 ? 'font-semibold text-[#0052CC]' : 'text-gray-500'}`}>{value === 'Yes' ? <Check className="mx-auto h-4 w-4" /> : value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
