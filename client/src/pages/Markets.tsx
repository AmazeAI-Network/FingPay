/* FingPay markets page: enterprise-first beachhead sectors and the path toward broader commerce. */
import { ArrowRight, Building2, Factory, GraduationCap, Hospital, Landmark, ShoppingBag } from 'lucide-react';
import PageIntro from '@/components/PageIntro';
import PageShell from '@/components/PageShell';

const markets = [
  { icon: Hospital, title: 'Hospitals', detail: 'Patient identity and internal payment experiences that reduce friction in high-stakes environments.', points: ['Patient payments', 'Cafeteria and pharmacy', 'Identity-linked access'] },
  { icon: GraduationCap, title: 'Universities', detail: 'A campus-wide payment ecosystem for students, faculty, staff, and visitors.', points: ['Student identity', 'Dining and bookstore', 'Events and facilities'] },
  { icon: Factory, title: 'Industrial parks', detail: 'A connected network for tenants, vendors, employees, and facility operators.', points: ['Vendor settlement', 'Access-linked payments', 'Transaction analytics'] },
  { icon: Building2, title: 'Corporate campuses', detail: 'Identity-native payments for workplace amenities, parking, and internal services.', points: ['Employee cafeteria', 'Parking and facilities', 'Expense visibility'] },
];

export default function Markets() {
  return (
    <PageShell>
      <PageIntro eyebrow="Initial go-to-market" title="Start where every second and every credential matters." description="FingPay begins in enterprise ecosystems with high daily transaction volumes, controlled deployment environments, and a clear path to measurable operational value." />

      <section className="py-24 md:py-32">
        <div className="container">
          <div className="grid gap-5 md:grid-cols-2">
            {markets.map(({ icon: Icon, title, detail, points }, index) => (
              <article key={title} className="group overflow-hidden rounded-[1.75rem] border border-gray-200 bg-white p-8 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_60px_rgba(0,82,204,0.1)]">
                <div className="flex items-center justify-between"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0052CC] group-hover:bg-[#0052CC] group-hover:text-white"><Icon className="h-7 w-7" /></div><span className="font-mono text-xs text-gray-400">0{index + 1}</span></div>
                <h2 className="mt-10 text-2xl font-bold tracking-[-0.025em] text-gray-950">{title}</h2>
                <p className="mt-3 leading-7 text-gray-600">{detail}</p>
                <div className="mt-7 space-y-3 border-t border-gray-200 pt-5">{points.map((point) => <div key={point} className="flex items-center gap-3 text-sm font-medium text-gray-700"><span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />{point}</div>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071A3A] py-24 text-white md:py-32">
        <div className="container">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div><div className="section-kicker text-cyan-300">Expansion horizon</div><h2 className="mt-5 text-4xl tracking-[-0.035em] md:text-5xl">From trusted ecosystems to universal commerce.</h2></div>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {[['Supermarkets', ShoppingBag], ['Convenience stores', ShoppingBag], ['Restaurants', Landmark], ['Shopping centers', ShoppingBag], ['Public transportation', Landmark], ['Government services', Landmark]].map(([label, Icon]) => { const MarketIcon = Icon as typeof ShoppingBag; return <div key={label as string} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"><MarketIcon className="h-5 w-5 text-cyan-300" /><p className="mt-8 font-semibold">{label as string}</p></div>; })}
            </div>
          </div>
          <a href="/transaction-demo" className="mt-12 inline-flex items-center text-sm font-semibold text-cyan-300 hover:text-white">Experience the flow <ArrowRight className="ml-2 h-4 w-4" /></a>
        </div>
      </section>
    </PageShell>
  );
}

