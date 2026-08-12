/* FingPay identity-first navigation: no authentication affordances; navigation exposes the product, markets, company, resources, and demo. */
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const isLanding = window.location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setIsScrolled(window.scrollY > 10);
      setScrollProgress(maxScroll > 0 ? Math.min(100, Math.round((window.scrollY / maxScroll) * 100)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const navLinks = [
    { label: 'Why FingPay', href: '/#why' },
    { label: 'Platform', href: '/#features' },
    { label: 'Markets', href: '/#markets' },
    { label: 'Vision', href: '/#vision' },
  ];

  return (
    <header className={`reference-header fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${isLanding ? (isScrolled ? 'border-b border-white/10 bg-[#0a0d11]/92 shadow-[0_10px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl' : 'bg-transparent') : 'border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur-xl'}`}>
      <div className="container flex h-16 items-center justify-between md:h-[76px]">
        <a href="/" className="group flex items-center" aria-label="FingPay home">
          <span className="reference-wordmark transition-transform group-hover:scale-[1.03]"><span className="reference-mark-crop"><img src="/manus-storage/FingPayLogo-supplied_e25e135a.png" alt="" /></span><span className={isLanding ? 'text-white' : 'text-[#0a0d11]'}>FingPay</span></span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => <a key={link.label} href={link.href} className={`${isLanding ? 'reference-nav-link' : 'text-gray-600 hover:text-[#0052CC]'} text-xs font-medium transition-colors`}>{link.label}</a>)}
        </nav>

        <button className="p-2 md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu" aria-expanded={isMobileMenuOpen}>
          {isMobileMenuOpen ? <X className={`h-5 w-5 ${isLanding ? 'text-white' : 'text-[#0a0d11]'}`} /> : <Menu className={`h-5 w-5 ${isLanding ? 'text-white' : 'text-[#0a0d11]'}`} />}
        </button>
      </div>

      {isMobileMenuOpen ? (
        <div className={`border-b md:hidden ${isLanding ? 'border-white/10 bg-[#0a0d11]' : 'border-gray-200 bg-white'}`}>
          <nav className="container flex flex-col gap-4 py-5" aria-label="Mobile navigation">
            {navLinks.map((link) => <a key={link.label} href={link.href} className={`text-sm font-medium ${isLanding ? 'text-white/70 hover:text-white' : 'text-gray-700 hover:text-[#0052CC]'}`} onClick={() => setIsMobileMenuOpen(false)}>{link.label}</a>)}
          </nav>
        </div>
      ) : null}
      {isLanding ? <div className="reference-scroll-track" aria-hidden="true"><span className="reference-scroll-progress" style={{ width: `${scrollProgress}%` }} /></div> : null}
    </header>
  );
}
