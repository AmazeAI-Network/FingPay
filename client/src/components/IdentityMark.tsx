/* FingPay identity-first visual language: fingerprint ridges and scan contours act as recurring brand infrastructure. */
type IdentityMarkProps = {
  className?: string;
  stroke?: string;
  opacity?: number;
};

export function IdentityMark({ className = '', stroke = 'currentColor', opacity = 1 }: IdentityMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ opacity }}
    >
      <path d="M50 14C29.6 14 14 29.6 14 50v10" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 23c-15.2 0-27 11.8-27 27v14c0 6.1-1.8 11.5-5.1 16" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 32c-10.1 0-18 7.9-18 18v14c0 10.3-3 19.1-8.7 26.2" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 41c-5.1 0-9 3.9-9 9v15c0 15.3-5.6 25.9-13.8 32" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 14c20.4 0 36 15.6 36 36v12c0 7.4 1.4 14 4.1 20" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 23c15.2 0 27 11.8 27 27v15c0 11.5 2.8 20.3 8.3 27.8" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 32c10.1 0 18 7.9 18 18v15c0 15.8 4.6 25.7 11.2 31.4" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 41c5.1 0 9 3.9 9 9v15c0 15.8 4 25.6 10.7 31.8" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 50v17c0 12.6-2.1 22.1-6.3 28.5" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function IdentityScan({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <div className="absolute inset-0 rounded-full border border-[#06B6D4]/30" />
      <div className="absolute inset-[12%] rounded-full border border-[#0052CC]/20" />
      <div className="absolute inset-[24%] rounded-full border border-[#06B6D4]/20" />
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#06B6D4]/70 to-transparent" />
      <div className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-[#0052CC]/50 to-transparent" />
    </div>
  );
}
