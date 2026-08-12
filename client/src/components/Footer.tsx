/* FingPay identity-first footer: complete route access without social icons, pricing, developer links, or generic legal filler. */
import { useState } from 'react';
import { Check, Clipboard } from 'lucide-react';

const footerLinks = {
  Platform: [
    { label: 'Biometric checkout', href: '/product' },
    { label: 'Merchant dashboard', href: '/product#dashboard' },
    { label: 'Analytics', href: '/product#analytics' },
    { label: 'Integrations', href: '/product#infrastructure' },
  ],
  Markets: [
    { label: 'Hospitals', href: '/markets' },
    { label: 'Universities', href: '/markets' },
    { label: 'Corporate campuses', href: '/markets' },
    { label: 'Retail', href: '/markets' },
  ],
  Company: [
    { label: 'About', href: '/company' },
    { label: 'Our approach', href: '/company#approach' },
    { label: 'Contact', href: '/company#contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-of-service' },
    { label: 'Security', href: '/security' },
  ],
};

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const email = 'bintangjanuarda0809@gmail.com';
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = email;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="reference-footer border-t border-white/10 bg-[#090b0e] text-white">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div><a href="/" className="inline-flex items-center" aria-label="FingPay home"><span className="reference-wordmark"><span className="reference-mark-crop"><img src="/manus-storage/FingPayLogo-supplied_e25e135a.png" alt="" /></span><span className="text-white">FingPay</span></span></a><p className="mt-5 max-w-xs text-sm leading-6 text-white/45">Redefining how the world pays — faster, safer and more convenient through biometric identity.</p><div className="relative mt-6 flex items-center gap-2"><a href="mailto:bintangjanuarda0809@gmail.com" className="max-w-xs text-sm font-semibold text-cyan-300 transition-colors hover:text-white">bintangjanuarda0809@gmail.com</a><button type="button" onClick={handleCopyEmail} className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/55 transition-all hover:border-cyan-300/60 hover:bg-cyan-300/10 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80" aria-label="Copy FingPay email address" aria-describedby="footer-email-copy-status"><span className="sr-only">Copy email address</span>{copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Clipboard className="h-4 w-4" aria-hidden="true" />}</button>{copied ? <span id="footer-email-copy-status" role="status" className="absolute left-0 top-full mt-2 rounded-md border border-cyan-300/20 bg-cyan-300/10 px-2.5 py-1.5 text-[11px] font-semibold text-cyan-200 shadow-lg shadow-cyan-950/20">Email copied</span> : null}</div><a href="/transaction-demo" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-white">See the transaction flow <span aria-hidden="true">↗</span></a></div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">{Object.entries(footerLinks).map(([category, links]) => <div key={category}><h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">{category}</h3><ul className="mt-4 space-y-3">{links.map((link) => <li key={link.label}><a href={link.href} className="text-sm text-white/65 transition-colors hover:text-cyan-300">{link.label}</a></li>)}</ul></div>)}</div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} FingPay</span><span>Pre-seed · Building the future of payments</span></div>
      </div>
    </footer>
  );
}
