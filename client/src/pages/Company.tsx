/* FingPay company page: carries the supplied pre-seed narrative across problem, approach, business model, traction, competition, and vision. */
import { ArrowRight, Globe2, Handshake, Lightbulb, Network, Target, TrendingUp } from 'lucide-react';
import PageIntro from '@/components/PageIntro';
import PageShell from '@/components/PageShell';

const sections = [
  { id: 'problem', icon: Target, eyebrow: 'Problem we solve', title: 'Payments still depend on something people must carry or remember.', body: 'Cash, payment cards, smartphones, passwords, PINs, and QR codes all create friction during checkout. They also increase operational costs and expose users to fraud, credential theft, lost devices, and account sharing. In high-traffic environments such as hospitals, universities, industrial parks, and corporate campuses, these inefficiencies become even more significant.' },
  { id: 'approach', icon: Lightbulb, eyebrow: 'Insight and approach', title: 'The future of payments is identity-native, not device-native.', body: 'Instead of authenticating the payment instrument, FingPay authenticates the individual through secure biometric verification integrated with existing financial institutions and payment infrastructure. Our enterprise-first strategy enables rapid deployment within controlled ecosystems before expanding into mass retail.' },
  { id: 'business', icon: Handshake, eyebrow: 'Business model', title: 'B2B2C infrastructure with value on both sides of the transaction.', body: 'Enterprise customers purchase or lease FingPay biometric payment terminals while subscribing to our cloud platform, APIs, merchant dashboard, and payment management services. Financial institutions and payment partners integrate with the platform to offer biometric payment capabilities. End users benefit from faster and more secure payments without additional fees, while enterprises gain operational efficiency and a stronger customer experience.' },
  { id: 'traction', icon: TrendingUp, eyebrow: 'Progress and traction', title: 'A clear pre-seed roadmap from Indonesia to global infrastructure.', body: 'FingPay has established a product vision, business strategy, and go-to-market roadmap centered on enterprise validation in Indonesia before expanding internationally. The platform architecture, deployment strategy, and commercial model are designed for large-scale enterprise environments and future global expansion across Southeast Asia and major international markets.' },
];

export default function Company() {
  return (
    <PageShell>
      <PageIntro eyebrow="The company behind the identity layer" title="FingPay is building the payment infrastructure of a more human internet." description="We believe biometric identity can become a foundational layer of commerce—faster, safer, and more natural than the instruments people use today." />

      <section className="py-24 md:py-32">
        <div className="container space-y-20 md:space-y-28">
          {sections.map(({ id, icon: Icon, eyebrow, title, body }, index) => (
            <article id={id} key={id} className={`grid items-start gap-10 lg:grid-cols-[0.28fr_0.72fr] lg:gap-20 ${index % 2 === 1 ? 'lg:pl-24' : ''}`}>
              <div className="flex items-center gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0052CC]"><Icon className="h-6 w-6" /></div><div className="section-kicker">{eyebrow}</div></div>
              <div><h2 className="max-w-3xl text-3xl leading-tight tracking-[-0.03em] text-gray-950 md:text-5xl">{title}</h2><p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">{body}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="market" className="bg-[#F5F8FC] py-24 md:py-32">
        <div className="container">
          <div className="grid gap-14 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
            <div><div className="section-kicker">Market opportunity</div><h2 className="mt-5 text-4xl tracking-[-0.035em] text-gray-950 md:text-5xl">A new category at the intersection of digital payments and biometric trust.</h2><p className="mt-6 text-lg leading-8 text-gray-600">Digital payments continue to expand while biometric authentication becomes a mainstream security standard. FingPay is designed for the convergence: an identity-based payment infrastructure category with global reach.</p></div>
            <div className="grid gap-4 sm:grid-cols-2"><div className="rounded-[1.5rem] bg-white p-7 shadow-sm"><Globe2 className="h-6 w-6 text-[#0052CC]" /><p className="mt-8 text-2xl font-bold text-gray-950">Global by design</p><p className="mt-2 text-sm leading-6 text-gray-600">Start with enterprise reference environments, then expand across Southeast Asia and international markets.</p></div><div className="rounded-[1.5rem] bg-white p-7 shadow-sm"><Network className="h-6 w-6 text-[#06B6D4]" /><p className="mt-8 text-2xl font-bold text-gray-950">Infrastructure layer</p><p className="mt-2 text-sm leading-6 text-gray-600">Unify terminal hardware, cloud operations, merchants, and financial institution integrations.</p></div></div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container">
          <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div><div className="section-kicker">Competition and differentiation</div><h2 className="mt-5 text-4xl tracking-[-0.035em] text-gray-950 md:text-5xl">Not another wallet. Not hardware alone.</h2></div>
            <div className="space-y-4 text-lg leading-8 text-gray-600"><p>FingPay competes indirectly with digital wallets, card payment providers, QR-code payment systems, and emerging biometric solutions.</p><p>Unlike digital wallets that still depend on smartphones or QR codes, FingPay enables truly device-free payments through biometric identity. Unlike hardware-only vendors, FingPay combines enterprise payment infrastructure, cloud software, merchant management, and financial institution integration into one platform.</p></div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#071A3A] py-24 text-white md:py-32">
        <div className="container"><div className="max-w-3xl"><div className="section-kicker text-cyan-300">Vision</div><h2 className="mt-5 text-4xl tracking-[-0.035em] md:text-6xl">Make paying as natural as proving who you are.</h2><p className="mt-6 text-lg leading-8 text-blue-100/75">FingPay aims to become one of the leading global infrastructure providers in biometric payments, enabling billions of people to transact through human identity.</p><div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center"><a href="/product" className="inline-flex items-center text-sm font-semibold text-cyan-300 hover:text-white">Explore the product vision <ArrowRight className="ml-2 h-4 w-4" /></a><a href="mailto:bintangjanuarda0809@gmail.com" className="text-sm font-semibold text-white/75 underline decoration-cyan-300/70 underline-offset-4 transition-colors hover:text-cyan-300">bintangjanuarda0809@gmail.com</a></div></div></div>
      </section>
    </PageShell>
  );
}
