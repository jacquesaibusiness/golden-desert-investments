import PageHeader from '@/components/PageHeader';
import { TEAM } from '@/content/team';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(
  'Our Team',
  'Meet the partners of Golden Desert Investment Consultant in Dubai: Bojan Veljkovic, Mogammad Junaid Kader, Jacques Le Roux and Claudia.',
  '/team',
);

export default function TeamPage() {
  return (
    <>
      <PageHeader
        label="Team"
        title="Four people, and you can speak to any of them."
        intro="Golden Desert is run by its partners. Each of us has been responsible for property, investor money or regulated deals, and usually all three."
      />
      <section className="px-6 sm:px-10 lg:px-16 xl:px-20 py-8">
        {TEAM.map((m) => (
          <article key={m.name} className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 py-10 border-b border-line last:border-0">
            <div className="lg:col-span-4">
              <h2 className="text-2xl md:text-3xl">{m.name}</h2>
              <p className="mt-1 text-gold">{m.role}</p>
            </div>
            <p className="lg:col-span-8 text-lg text-ink-soft leading-relaxed max-w-2xl">{m.bio}</p>
          </article>
        ))}
      </section>
    </>
  );
}
