import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(
  'Real Estate Investment Approach in Dubai',
  'What Golden Desert invests in: Dubai residential property, build and renovate projects with Desert Build, and selected private businesses. How we choose and judge each deal.',
  '/portfolio',
);

const sectors = [
  {
    title: 'Residential property',
    text: 'Apartments and villas in Dubai freehold areas where people want to live and rent. This is most of what we do.',
  },
  {
    title: 'Build and renovate',
    text: 'Villa builds and renovations carried out by our sister company, Desert Build. Because we work with them every day, we can price the work and the timeline with confidence.',
  },
  {
    title: 'Private businesses',
    text: 'Now and then, a minority stake in an established business with steady cash flow and an owner who runs it.',
  },
];

const tests = [
  { title: 'Fewer, better deals', text: 'We turn down far more than we take on. Each deal has to pass on the asset, the seller or developer, and the terms.' },
  { title: 'Downside first', text: 'We work out the bad case before the good one. If the bad case is acceptable, the rest usually takes care of itself.' },
  { title: 'Patient money', text: 'We plan to hold for years, not months, and we judge returns after fees, costs and time.' },
  { title: 'Honest reporting', text: 'We report returns after all fees and keep paper gains separate from money actually paid out.' },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        label="Approach"
        title="What we invest in, and how we decide."
        intro="We stick to what we know: Dubai property and the build work around it. Here is where we look and the tests every deal has to pass."
      />

      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5]">
            <Image src="/photos/bellevue-living.jpg" alt="Living room in a renovated Dubai apartment" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="label text-gold mb-4">Where we invest</p>
          <h2 className="text-3xl md:text-4xl">Dubai first. Elsewhere only for a good reason.</h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed max-w-2xl">
            Dubai is our home market. We look at the rest of the UAE and the wider region only when a specific deal or partner justifies the extra work. If we can&apos;t check a place as thoroughly as Dubai, we don&apos;t invest there.
          </p>
          <ul className="mt-10 border-t border-line">
            {sectors.map((s) => (
              <li key={s.title} className="py-6 border-b border-line">
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-2 text-ink-soft leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper-deep/60 border-y border-line">
        <div className="px-6 sm:px-10 lg:px-16 xl:px-20 py-20">
          <p className="label text-gold mb-4">How we judge a deal</p>
          <h2 className="text-3xl md:text-4xl max-w-2xl">The same tests whatever the size of the cheque.</h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
            {tests.map((t) => (
              <div key={t.title} className="border-t border-line pt-5">
                <h3 className="text-xl">{t.title}</h3>
                <p className="mt-2 text-ink-soft leading-relaxed">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <h2 className="text-2xl md:text-3xl">Want to hear about the next opportunity?</h2>
        <Link href="/contact" className="bg-navy text-white hover:bg-navy-deep px-7 py-3.5 text-[15px] text-center transition-colors">Contact us</Link>
      </section>
    </>
  );
}
