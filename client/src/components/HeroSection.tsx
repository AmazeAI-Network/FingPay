/* FingPay hero: asymmetric infrastructure storytelling with the supplied identity-first brand language. */
import { Check, Fingerprint } from 'lucide-react';
import { IdentityMark, IdentityScan } from './IdentityMark';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0 -z-20">
        <img
          src="/manus-storage/fingpay-hero-bg_8ead2482.png"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white" />
      </div>

      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="max-w-2xl">
            <div className="section-kicker mb-6">
              <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
              Identity-native payment infrastructure
            </div>
            <h1 className="max-w-3xl text-5xl leading-[1.06] tracking-[-0.045em] text-gray-950 md:text-7xl">
              Building the world’s{' '}
              <span className="text-gradient">identity-native payment network.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-gray-700 md:text-xl">
              FingPay lets people pay securely with the identity they never leave home without: their fingerprint. One action replaces the card, wallet, phone, and QR code.
            </p>
            <a href="/transaction-demo" className="mt-9 inline-flex items-center rounded-lg bg-[#0052CC] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,82,204,0.2)] transition-colors hover:bg-[#0041A3]">Try the transaction demo <Fingerprint className="ml-2 h-4 w-4" /></a>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-gray-200 pt-6 text-sm text-gray-600">
              {['One-second authentication', 'No device required', 'Built for enterprise trust'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#06B6D4]" /> {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative min-h-[430px] lg:min-h-[520px]">
            <IdentityScan className="absolute -right-16 -top-12 h-[430px] w-[430px] opacity-60 md:h-[560px] md:w-[560px]" />
            <div className="identity-hero-card relative mx-auto mt-8 max-w-[520px] overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 p-8 shadow-[0_28px_90px_rgba(0,82,204,0.18)] backdrop-blur-xl md:p-10">
              <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#06B6D4]/20 blur-3xl" />
              <div className="relative flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0052CC]">FingPay Identity Layer</span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Live</span>
              </div>
              <div className="relative my-8 flex items-center justify-center">
                <div className="absolute h-64 w-64 rounded-full border border-[#0052CC]/10" />
                <div className="absolute h-52 w-52 rounded-full border border-[#06B6D4]/20" />
                <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-blue-50 to-cyan-50 shadow-inner">
                  <IdentityMark className="h-28 w-28 text-[#0052CC]" stroke="#0052CC" />
                </div>
                <div className="absolute -right-1 top-8 flex items-center gap-2 rounded-full border border-gray-100 bg-white px-3 py-2 text-xs font-semibold text-gray-700 shadow-lg">
                  <Fingerprint className="h-4 w-4 text-[#0052CC]" /> Identity matched
                </div>
              </div>
              <div className="relative grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-gray-100 bg-white/80 p-4">
                  <p className="text-xs text-gray-500">Authentication</p>
                  <p className="mt-1 text-lg font-bold text-gray-950">00.84 sec</p>
                </div>
                <div className="rounded-2xl border border-gray-100 bg-white/80 p-4">
                  <p className="text-xs text-gray-500">Credential</p>
                  <p className="mt-1 text-lg font-bold text-gray-950">Human identity</p>
                </div>
              </div>
              <div className="relative mt-4 flex items-center justify-between rounded-2xl bg-[#0052CC] p-4 text-white">
                <div>
                  <p className="text-xs text-blue-100">Transaction status</p>
                  <p className="mt-1 font-semibold">Payment authorized</p>
                </div>
                <Check className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0052CC]/20 to-transparent" />
    </section>
  );
}
