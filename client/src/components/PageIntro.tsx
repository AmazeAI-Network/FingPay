/* FingPay identity-first page intro: short, decisive page framing with a biometric visual signature. */
import { ReactNode } from 'react';
import { IdentityMark } from './IdentityMark';

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export default function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-gray-100 bg-[#F8FAFD] pt-36 pb-20 md:pt-44 md:pb-28">
      <IdentityMark className="pointer-events-none absolute -right-16 top-20 h-80 w-80 text-[#0052CC]" opacity={0.05} />
      <div className="container relative">
        <div className="max-w-3xl">
          <div className="section-kicker">{eyebrow}</div>
          <h1 className="mt-5 max-w-3xl text-5xl leading-[1.05] tracking-[-0.045em] text-gray-950 md:text-7xl">{title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-600 md:text-xl">{description}</p>
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

