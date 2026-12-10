import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { SERVICES } from '@/content/services';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(
  'Investment Advisory Services in Dubai',
  'Investment management, SPV structuring, due diligence and investor reporting for real estate and private investments in Dubai and the UAE.',
  '/services',
);

const stages = [
  { title: 'First look', text: 'We check whether an opportunity fits what our investors want and is worth a closer look.' },
  { title: 'Checks', text: 'Legal, financial, market and background checks. We write up the findings for investors.' },
  { title: 'Set-up', text: 'We form the SPV, prepare the documents and agree when money is called.' },
  { title: 'Management', text: 'We run the investment, report to investors and plan the sale.' },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Investment advisory services in Dubai."
        intro="We do a small number of things for a small number of investors. Every piece of work starts with one question: would we invest in this ourselves, on these terms?"
      />

      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-8 md:py-12">
        {SERVICES.map((s, i) => (
          <article key={s.slug} id={s.slug} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-12 border-b border-line last:border-0 scroll-mt-24">
            <div className="lg:col-span-4">
              <span className="font-serif text-xl text-gold tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="text-3xl mt-2">{s.title}</h2>
            </div>
            <div className="lg:col-span-8 max-w-2xl">
              {s.body.map((p) => (
                <p key={p} className="text-lg text-ink-soft leading-relaxed mb-4">{p}</p>
              ))}
              <ul className="mt-6 grid sm:grid-cols-3 gap-4 text-[15px]">
                {s.points.map((pt) => (
                  <li key={pt} className="border-t border-line pt-3">{pt}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-navy text-white">
        <div className="px-6 sm:px-10 lg:px-16 xl:px-20 py-20">
          <p className="label text-gold-light mb-4">Process</p>
          <h2 className="text-3xl md:text-4xl max-w-2xl">From first look to exit, in four stages.</h2>
          <ol className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-10">
            {stages.map((s, i) => (
              <li key={s.title} className="border-t border-white/20 pt-5">
                <span className="text-gold-light tabular-nums text-sm">Stage {i + 1}</span>
                <h3 className="text-xl mt-2">{s.title}</h3>
                <p className="mt-2 text-white/70 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <h2 className="text-2xl md:text-3xl">Have an investment in mind?</h2>
        <Link href="/contact" className="bg-navy text-white hover:bg-navy-deep px-7 py-3.5 text-[15px] text-center transition-colors">Contact us</Link>
      </section>
    </>
  );
}
