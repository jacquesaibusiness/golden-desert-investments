export default function PageHeader({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <section className="border-b border-line">
      <div className="px-6 sm:px-10 lg:px-16 xl:px-20 pt-16 pb-14 md:pt-24 md:pb-20">
        <p className="label text-gold mb-5">{label}</p>
        <h1 className="text-4xl md:text-5xl lg:text-[3.6rem] leading-[1.08] max-w-4xl">{title}</h1>
        {intro && <p className="mt-6 text-lg text-ink-soft max-w-2xl leading-relaxed">{intro}</p>}
      </div>
    </section>
  );
}
