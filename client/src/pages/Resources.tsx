/* FingPay resources page: practical deployment, security, and category education without the removed developer-program language. */
import { ArrowRight, BookOpen, ClipboardCheck, HelpCircle, ShieldCheck } from 'lucide-react';
import PageIntro from '@/components/PageIntro';
import PageShell from '@/components/PageShell';

const resourceCards = [
  { icon: ClipboardCheck, title: 'Implementation guide', detail: 'A practical view of how enterprise identity, terminal deployment, merchant operations, and payment infrastructure fit together.', href: '#implementation' },
  { icon: ShieldCheck, title: 'Security principles', detail: 'Understand the role of finger vein verification, liveness detection, edge processing, and operational controls.', href: '/product#security' },
  { icon: HelpCircle, title: 'Questions to explore', detail: 'Use the FAQ to understand the transaction flow, target environments, and what the demonstration does and does not do.', href: '#questions' },
];

export default function Resources() {
  return (
    <PageShell>
      <PageIntro eyebrow="Resources" title="Understand the identity-native payment model." description="Explore the practical building blocks behind FingPay, from terminal interaction to enterprise deployment and the path toward universal transactions." />
      <section className="py-24 md:py-32">
        <div className="container"><div className="grid gap-5 md:grid-cols-3">{resourceCards.map(({ icon: Icon, title, detail, href }) => <a href={href} key={title} className="group rounded-[1.5rem] border border-gray-200 p-7 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_60px_rgba(0,82,204,0.1)]"><Icon className="h-6 w-6 text-[#0052CC]" /><h2 className="mt-8 text-xl font-bold text-gray-950">{title}</h2><p className="mt-2 leading-7 text-gray-600">{detail}</p><span className="mt-6 inline-flex items-center text-sm font-semibold text-[#0052CC]">Open resource <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></span></a>)}</div></div>
      </section>
      <section id="implementation" className="bg-[#F5F8FC] py-24 md:py-32"><div className="container"><div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><div className="section-kicker">Implementation guide</div><h2 className="mt-5 text-4xl tracking-[-0.03em] text-gray-950 md:text-5xl">Move from controlled pilot to scalable network.</h2></div><div className="space-y-4">{['Map the identity ecosystem', 'Deploy terminals at high-volume touchpoints', 'Connect merchant and payment operations', 'Measure speed, security, and customer experience'].map((step, index) => <div key={step} className="flex gap-5 border-t border-gray-200 py-5"><span className="font-mono text-xs font-semibold text-[#0052CC]">0{index + 1}</span><div><p className="font-bold text-gray-950">{step}</p><p className="mt-1 text-sm leading-6 text-gray-600">Build the right operational foundation for an identity-native transaction network.</p></div></div>)}</div></div></div></section>
      <section id="questions" className="py-24 md:py-32"><div className="container"><div className="max-w-2xl"><div className="section-kicker">Questions</div><h2 className="mt-5 text-4xl tracking-[-0.03em] text-gray-950 md:text-5xl">The short version.</h2></div><div className="mt-12 grid gap-4 md:grid-cols-2">{[['Does the demo process a real payment?', 'No. The demo is a local visual simulation and does not capture biometric data or connect to a financial account.'], ['What replaces a card or phone?', 'The user’s biometric identity becomes the authentication signal, while FingPay connects the surrounding payment infrastructure.'], ['Where does FingPay start?', 'The initial focus is hospitals, universities, industrial parks, and corporate campuses with high daily transaction volume.'], ['What happens after validation?', 'The roadmap expands toward supermarkets, restaurants, transport, government services, and international retail networks.']].map(([question, answer]) => <div key={question} className="rounded-[1.5rem] border border-gray-200 p-6"><BookOpen className="h-5 w-5 text-[#06B6D4]" /><h3 className="mt-6 font-bold text-gray-950">{question}</h3><p className="mt-2 text-sm leading-6 text-gray-600">{answer}</p></div>)}</div></div></section>
    </PageShell>
  );
}

