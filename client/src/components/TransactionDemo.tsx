/* FingPay transaction demo: a safe, local-only simulation of scanner placement, biometric matching, and payment authorization. */
import { CSSProperties, useEffect, useState } from 'react';
import { Check, Fingerprint, RotateCcw, ShieldCheck, Sparkles, WalletCards } from 'lucide-react';
import { Button } from '@/components/ui/button';

type DemoStatus = 'idle' | 'scanning' | 'success';

type Receipt = {
  transactionId: string;
  timestamp: string;
};

const amounts = ['$8.40', '$24.00', '$64.50'];
const confettiPieces = Array.from({ length: 18 }, (_, index) => index);

export default function TransactionDemo() {
  const [status, setStatus] = useState<DemoStatus>('idle');
  const [amount, setAmount] = useState('$8.40');
  const [progress, setProgress] = useState(0);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  useEffect(() => {
    if (status !== 'scanning') {
      setProgress(status === 'success' ? 100 : 0);
      return;
    }

    const started = Date.now();
    const timer = window.setInterval(() => {
      const next = Math.min(100, ((Date.now() - started) / 2200) * 100);
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(timer);
        const now = new Date();
        setReceipt({
          transactionId: `FP-${now.getTime().toString(36).slice(-8).toUpperCase()}`,
          timestamp: new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(now),
        });
        setStatus('success');
      }
    }, 80);

    return () => window.clearInterval(timer);
  }, [status]);

  const startDemo = () => {
    setProgress(0);
    setReceipt(null);
    setStatus('scanning');
  };

  const resetDemo = () => {
    setProgress(0);
    setReceipt(null);
    setStatus('idle');
  };

  return (
    <section id="transaction-demo" className="relative overflow-hidden bg-[#F5F8FC] py-24 md:py-32">
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[0.84fr_1.16fr] lg:gap-24">
          <div>
            <div className="section-kicker">Try the payment flow</div>
            <h2 className="mt-5 max-w-xl text-4xl leading-tight tracking-[-0.035em] text-gray-950 md:text-5xl">Pay with a touchless fingerprint scanner.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">Choose a sample amount, place a finger in the scanner, and watch the identity-native flow move from biometric verification to payment authorization.</p>
            <div className="mt-8 space-y-4">
              {[
                ['01', 'Choose the amount', 'Select a sample purchase below.'],
                ['02', 'Place your finger', 'Position your finger inside the scanner opening.'],
                ['03', 'Receive authorization', 'FingPay matches identity and confirms the payment.'],
              ].map(([step, title, detail]) => (
                <div key={step} className="flex gap-4 border-t border-gray-200 pt-4">
                  <span className="font-mono text-xs font-semibold text-[#0052CC]">{step}</span>
                  <div>
                    <p className="font-bold text-gray-950">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-gray-600">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs leading-5 text-gray-500">Demonstration only. No real payment, biometric capture, or financial account action occurs.</p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-5 shadow-[0_24px_80px_rgba(16,46,94,0.12)] md:p-8">
            <div className="flex items-center justify-between border-b border-gray-100 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0052CC]">FingPay touchless checkout</p>
              <p className="mt-1 text-sm text-gray-500">Campus café · Biometric reader</p>
              </div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${status === 'success' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-[#0052CC]'}`}>
                {status === 'success' ? <Check className="h-5 w-5" /> : <Fingerprint className="h-5 w-5" />}
              </div>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-[0.88fr_1.12fr] md:items-center">
              <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl bg-[#0A0F18] p-4">
                <img src="/manus-storage/fingpay-scanner-terminal_933efc32.png" alt="Touchless fingerprint scanner terminal" className={`relative z-10 max-h-[250px] w-auto object-contain transition-transform duration-300 ${status === 'scanning' ? 'scale-[1.04]' : ''}`} />
                {status === 'scanning' ? <div className="demo-scanline absolute left-0 right-0 z-20 h-1 bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent shadow-[0_0_20px_rgba(6,182,212,0.95)]" /> : null}
                {status === 'success' ? <div className="demo-confetti pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">{confettiPieces.map((piece) => <span key={piece} className="demo-confetti-piece" style={{ '--confetti-delay': `${piece * 42}ms`, '--confetti-x': `${(piece % 6) * 18 - 45}px`, '--confetti-rotate': `${piece * 37}deg` } as CSSProperties} />)}</div> : null}
                <div className="absolute bottom-3 left-3 right-3 z-20 rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-center text-xs font-medium text-white backdrop-blur-sm">
                  {status === 'idle' ? 'Place your finger in the opening' : status === 'scanning' ? 'Reading biometric signal…' : 'Identity matched'}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-900">Sample purchase</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {amounts.map((item) => (
                    <button key={item} type="button" onClick={() => status === 'idle' && setAmount(item)} className={`rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${amount === item ? 'border-[#0052CC] bg-blue-50 text-[#0052CC]' : 'border-gray-200 text-gray-600 hover:border-blue-200'}`}>
                      {item}
                    </button>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-[#F8FAFD] p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Amount</span>
                    <span className="font-bold text-gray-950">{amount}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-gray-500">Credential</span>
                    <span className="font-medium text-gray-900">Fingerprint identity</span>
                  </div>
                  {status === 'scanning' ? <div className="mt-4 h-2 overflow-hidden rounded-full bg-blue-100"><div className="h-full rounded-full bg-[#0052CC] transition-[width] duration-75" style={{ width: `${progress}%` }} /></div> : null}
                </div>

                {status === 'success' ? (
                  <div className="demo-receipt mt-4 overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-[0_14px_30px_rgba(16,185,129,0.08)]">
                    <div className="flex items-center justify-between border-b border-emerald-100 bg-emerald-50 px-4 py-3"><div className="flex items-center gap-2 text-sm font-bold text-emerald-800"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white"><Check className="h-3.5 w-3.5" /></span>Payment authorized</div><span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">Receipt</span></div>
                    <div className="space-y-3 p-4 text-sm"><div className="flex items-center justify-between"><span className="text-gray-500">Merchant</span><span className="font-semibold text-gray-950">Campus café</span></div><div className="flex items-center justify-between"><span className="text-gray-500">Amount</span><span className="text-lg font-bold text-gray-950">{amount}</span></div><div className="flex items-center justify-between"><span className="text-gray-500">Credential</span><span className="font-medium text-gray-800">Fingerprint identity</span></div><div className="flex items-center justify-between"><span className="text-gray-500">Verified</span><span className="font-medium text-gray-800">0.84 seconds</span></div><div className="flex items-center justify-between border-t border-dashed border-gray-200 pt-3 text-xs"><span className="text-gray-400">{receipt?.timestamp ?? 'Just now'}</span><span className="font-mono text-gray-500">{receipt?.transactionId ?? 'FP-DEMO'}</span></div></div>
                  </div>
                ) : null}

                <div className="mt-5 flex flex-col gap-2">
                  <Button type="button" onClick={status === 'success' ? resetDemo : startDemo} disabled={status === 'scanning'} className="w-full bg-[#0052CC] py-5 text-white hover:bg-[#0041A3]">
                    {status === 'idle' ? 'Place finger on scanner' : status === 'scanning' ? 'Authenticating identity…' : 'Run another demo'}
                  </Button>
                  {status !== 'idle' ? <button type="button" onClick={resetDemo} className="inline-flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-500 hover:text-[#0052CC]"><RotateCcw className="h-3.5 w-3.5" /> Reset transaction</button> : null}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-4">
              <img src="/manus-storage/fingpay-scanner-touchless_85c75cd8.jpg" alt="Finger placed into a touchless fingerprint scanner" className="h-16 w-20 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="flex items-center gap-1.5 text-sm font-bold text-gray-900"><Sparkles className="h-4 w-4 text-[#06B6D4]" /> What the user experiences</p>
                <p className="mt-1 text-xs leading-5 text-gray-600">A fast, familiar gesture—without cash, cards, phones, passwords, PINs, or QR codes.</p>
              </div>
              <ShieldCheck className="h-5 w-5 text-[#0052CC]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
