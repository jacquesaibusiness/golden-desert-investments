import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(
  'About Golden Desert Investment Consultant',
  'Golden Desert Investment Consultant LLC is an independent investment advisory firm in Dubai. Why we exist, how our SPV structure works and how we protect investors.',
  '/about',
);

const governance = [
  { title: 'Know your investor', text: 'Every investor goes through identity, AML and source-of-funds checks before investing.' },
  { title: 'Separate books', text: 'Each SPV has its own bank account and accounts, kept apart from the firm and from other deals.' },
  { title: 'Written agreements', text: 'Every investment is covered by a signed agreement setting out the terms and how profits are shared.' },
  { title: 'Regular reports', text: 'Investors receive written updates and statements for each investment they hold.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About"
        title="An independent investment firm in Dubai."
        intro="We are not tied to any bank or developer. We earn our keep by making good investments for the people who trust us with their money."
      />

      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <h2 className="lg:col-span-4 text-3xl">Why we started Golden Desert</h2>
        <div className="lg:col-span-8 max-w-2xl space-y-5 text-lg text-ink-soft leading-relaxed">
          <p>
            A lot of people want to invest in the UAE, from here and from abroad. Many find it hard to get advice that is both local and independent.
          </p>
          <p>
            Large international firms often lack detailed knowledge of the local market. Many local agents can sell you a property, but few will structure the investment around it or stay involved after the sale.
          </p>
          <p>
            We started Golden Desert to fill that gap. The partners have worked in Dubai property and construction for years and invest their own money alongside our investors.
          </p>
        </div>
      </section>

      <section className="bg-paper-deep/60 border-y border-line">
        <div className="px-6 sm:px-10 lg:px-16 xl:px-20 py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="label text-gold mb-4">Structure</p>
            <h2 className="text-3xl">One company per deal.</h2>
          </div>
          <div className="lg:col-span-8 max-w-2xl">
            <p className="text-lg text-ink-soft leading-relaxed">
              Golden Desert Investment Consultant LLC is the parent company. Each investment is made through its own special purpose vehicle (SPV). The SPV owns the asset, and investors own shares in the SPV. That keeps every deal&apos;s money, risks and returns separate.
            </p>
            <ol className="mt-10 border-l border-gold/60 pl-6 space-y-8">
              <li>
                <h3 className="text-xl">Golden Desert Investment Consultant LLC</h3>
                <p className="text-ink-soft mt-1">Finds and manages the investment</p>
              </li>
              <li>
                <h3 className="text-xl">A separate SPV for each deal</h3>
                <p className="text-ink-soft mt-1">Owns the asset, with its own account and books</p>
              </li>
              <li>
                <h3 className="text-xl">Investors</h3>
                <p className="text-ink-soft mt-1">Hold shares in the SPV and receive regular reports</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-20">
        <p className="label text-gold mb-4">Governance</p>
        <h2 className="text-3xl md:text-4xl max-w-2xl">How we protect investors.</h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {governance.map((g) => (
            <div key={g.title} className="border-t border-line pt-5">
              <h3 className="text-xl">{g.title}</h3>
              <p className="mt-2 text-ink-soft leading-relaxed">{g.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap gap-6 text-[15px]">
          <Link href="/team" className="link-underline">Meet the team →</Link>
          <Link href="/subsidiaries" className="link-underline">Our sister companies →</Link>
        </div>
      </section>
    </>
  );
}
