/* FingPay enterprise section: beachhead markets are framed as identity ecosystems, not generic industries. */
import { ArrowUpRight, Building2, Factory, GraduationCap, Hospital, Users } from 'lucide-react';
import { IdentityMark } from './IdentityMark';

export default function EnterpriseSection() {
  const markets = [
    { icon: Hospital, title: 'Hospitals', detail: 'Patient identity, internal payments, and a faster care journey.' },
    { icon: GraduationCap, title: 'Universities', detail: 'Student identity across campus dining, retail, and events.' },
    { icon: Factory, title: 'Industrial parks', detail: 'One payment network for tenants, vendors, and access points.' },
    { icon: Building2, title: 'Corporate campuses', detail: 'Employee payments and facilities without another credential.' },
  ];

  return (
    <section id="enterprise" className="relative overflow-hidden bg-[#F5F8FC] py-24 md:py-32">
      <IdentityMark className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 text-[#0052CC]" opacity={0.035} />
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <div>
            <div className="section-kicker">Enterprise-first, ecosystem-ready</div>
            <h2 className="mt-5 max-w-xl text-4xl leading-tight tracking-[-0.035em] text-gray-950 md:text-5xl">Start where identity and transaction volume intersect.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">FingPay begins with controlled environments where one biometric identity can unlock an entire network of everyday payments.</p>
            <div className="mt-9 space-y-4">
              {markets.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="group flex items-start gap-4 border-t border-gray-200 py-5">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0052CC] shadow-sm ring-1 ring-gray-200 transition-colors group-hover:bg-[#0052CC] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-950">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">{detail}</p>
                  </div>
                  <ArrowUpRight className="ml-auto mt-2 h-4 w-4 text-gray-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#0052CC]" />
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_24px_80px_rgba(16,46,94,0.12)]">
              <img src="/manus-storage/fingpay-feature-enterprise_53e131d1.png" alt="Enterprise identity network connecting campuses and facilities" className="h-[360px] w-full object-cover md:h-[460px]" />
              <div className="border-t border-gray-100 p-6 md:p-8">
                <div className="flex items-center justify-between gap-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0052CC]">Expansion path</p>
                    <p className="mt-2 text-lg font-bold text-gray-950">From trusted ecosystems to universal commerce.</p>
                  </div>
                  <Users className="h-8 w-8 shrink-0 text-[#06B6D4]" />
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['Retail', 'Restaurants', 'Transit', 'Government'].map((item) => <span key={item} className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">{item}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
