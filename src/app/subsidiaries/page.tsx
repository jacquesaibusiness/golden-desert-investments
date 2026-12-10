import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import { GROUP } from '@/lib/site';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(
  'Group Companies: Haysal Real Estate and Desert Build',
  'Golden Desert works with two Dubai sister companies: Haysal Real Estate, a licensed brokerage, and Desert Build, a building contractor.',
  '/subsidiaries',
);

export default function SubsidiariesPage() {
  return (
    <>
      <PageHeader
        label="Group"
        title="Our sister companies in Dubai."
        intro="Golden Desert advises and invests. Haysal Real Estate buys and sells property, and Desert Build builds and renovates. Each is its own licensed company, and they share an office with us in Dubai Media City."
      />
      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-8">
        {GROUP.map((g) => (
          <article key={g.name} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 py-14 border-b border-line last:border-0 items-center">
            <div className="lg:col-span-6 relative aspect-[3/2]">
              <Image src={g.image} alt={g.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="lg:col-span-6 max-w-xl">
              <p className="label text-gold">{g.role}</p>
              <h2 className="text-3xl md:text-4xl mt-2">{g.name}</h2>
              <p className="text-sm text-ink-soft mt-1">{g.legalName}</p>
              <p className="mt-5 text-lg text-ink-soft leading-relaxed">{g.summary}</p>
              <a href={g.url} target="_blank" rel="noopener" className="inline-block mt-7 border border-ink/25 hover:border-ink px-6 py-3 text-[15px] transition-colors">
                Visit {g.url.replace('https://', '')} ↗
              </a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
