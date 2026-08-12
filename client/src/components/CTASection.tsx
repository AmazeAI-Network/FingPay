/* FingPay closing CTA: directs visitors into product and company pages without the removed pilot, sales, or founding-team language. */
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0052CC] via-[#0756C7] to-[#06B6D4] py-24 text-white md:py-32">
      <div className="container relative">
        <div className="max-w-3xl">
          <div className="section-kicker text-blue-100">The next credential is human identity</div>
          <h2 className="mt-5 text-4xl leading-tight tracking-[-0.035em] md:text-6xl">Explore a payment experience people never have to carry.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50">See how FingPay combines a biometric terminal, cloud platform, merchant operations, and financial infrastructure into one identity-native network.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="/product" className="inline-flex items-center rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#0052CC] transition-colors hover:bg-blue-50">Explore the platform <ArrowRight className="ml-2 h-4 w-4" /></a>
            <a href="/company" className="inline-flex items-center rounded-lg border border-white/40 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">Read the company story</a>
          </div>
        </div>
      </div>
    </section>
  );
}

