import Image from 'next/image';
import Link from 'next/link';
import { COMPANY, GROUP } from '@/lib/site';
import { SERVICES } from '@/content/services';

export const metadata = {
  title: { absolute: 'Investment Consultant in Dubai | Golden Desert Investment Consultant' },
  alternates: { canonical: '/' },
};

const principles = [
  {
    title: 'We look at the downside first',
    text: 'Before we talk about returns, we work out what happens if rents fall, a build runs late or a buyer pulls out. If we can live with that, we go ahead.',
  },
  {
    title: 'Every deal has its own company',
    text: 'Each investment sits in its own special purpose vehicle (SPV), with its own bank account and books. Your money stays tied to the asset you chose.',
  },
  {
    title: 'You can always reach the people deciding',
    text: 'There are four of us. You deal with the partners directly, from the first call to the exit.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 pt-14 md:pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <div className="lg:col-span-6">
            <p className="label text-gold mb-6">Investment advisory · Dubai</p>
            <h1 className="text-[2.6rem] md:text-6xl xl:text-[4.4rem] leading-[1.04]">
              Real estate and private investment in Dubai, done carefully.
            </h1>
            <p className="mt-7 text-lg md:text-xl text-ink-soft leading-relaxed max-w-xl">
              Golden Desert Investment Consultant finds, checks and structures investments in the UAE for private investors and family offices. Our own brokerage and building company handle the buying, selling and building.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="bg-navy text-white hover:bg-navy-deep px-7 py-3.5 text-[15px] text-center transition-colors">
                Arrange an introduction
              </Link>
              <Link href="/services" className="border border-ink/25 hover:border-ink px-7 py-3.5 text-[15px] text-center transition-colors">
                What we do
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/photos/dubai-marina-aerial.jpg"
                alt="Dubai Marina and Palm Jumeirah from above"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Short statement */}
      <section className="border-y border-line bg-paper-deep/60">
        <div className="px-6 sm:px-10 lg:px-16 xl:px-20 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <p className="label text-ink-soft lg:col-span-3">Who we are</p>
          <p className="lg:col-span-9 font-serif text-2xl md:text-[2rem] leading-snug max-w-4xl">
            We are a small Dubai firm. We put investors into a few UAE deals we have checked ourselves, mostly residential property and build or renovate projects, and we look after them until they are sold.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="label text-gold mb-4">Services</p>
            <h2 className="text-3xl md:text-4xl leading-tight">Four things we do for investors.</h2>
            <Link href="/services" className="inline-block mt-6 text-[15px] link-underline">Read about our services →</Link>
          </div>
          <ol className="lg:col-span-8 border-t border-line">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className="grid grid-cols-12 gap-4 py-7 border-b border-line">
                <span className="col-span-2 md:col-span-1 font-serif text-xl text-gold tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <div className="col-span-10 md:col-span-11">
                  <h3 className="text-2xl">{s.title}</h3>
                  <p className="mt-2 text-ink-soft leading-relaxed max-w-2xl">{s.short}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-navy text-white">
        <div className="px-6 sm:px-10 lg:px-16 xl:px-20 py-20 md:py-24">
          <p className="label text-gold-light mb-4">How we work</p>
          <h2 className="text-3xl md:text-4xl leading-tight max-w-2xl">Would we put our own money in, on these terms? If not, we pass.</h2>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-white/20 pt-6">
                <h3 className="text-xl">{p.title}</h3>
                <p className="mt-3 text-white/70 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Group */}
      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-20 md:py-24">
        <div className="max-w-3xl">
          <p className="label text-gold mb-4">The group</p>
          <h2 className="text-3xl md:text-4xl leading-tight">A brokerage and a builder under the same roof.</h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">
            Golden Desert works alongside two sister companies in Dubai. It means we can price a purchase, a renovation and a resale with people we work with every day.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          {GROUP.map((g) => (
            <a key={g.name} href={g.url} target="_blank" rel="noopener" className="group block">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image src={g.image} alt={g.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
              </div>
              <p className="label text-ink-soft mt-5">{g.role}</p>
              <h3 className="text-2xl mt-1">{g.name} <span className="text-gold">↗</span></h3>
              <p className="mt-2 text-ink-soft leading-relaxed">{g.summary}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-line bg-paper-deep/60">
        <div className="px-6 sm:px-10 lg:px-16 xl:px-20 py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl md:text-4xl leading-tight">Thinking about investing in Dubai?</h2>
            <p className="mt-4 text-lg text-ink-soft leading-relaxed max-w-xl">
              Tell us what you are looking for. We reply within two working days and usually start with a call.
            </p>
          </div>
          <div className="lg:col-span-5 space-y-3 text-[15px]">
            <p><span className="text-ink-soft">Email</span><br /><a href={`mailto:${COMPANY.email}`} className="font-serif text-2xl link-underline">{COMPANY.email}</a></p>
            <p className="text-ink-soft">{COMPANY.addressOneLine}</p>
            <Link href="/contact" className="inline-block mt-2 bg-navy text-white hover:bg-navy-deep px-7 py-3.5 transition-colors">Send an enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}
