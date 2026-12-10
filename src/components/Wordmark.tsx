import Link from 'next/link';
import Image from 'next/image';

export default function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Golden Desert, home">
      <Image src="/gd-mark.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
      <span className="leading-none">
        <span className={`block font-serif text-[21px] tracking-[0.01em] ${light ? 'text-white' : 'text-ink'}`}>Golden Desert</span>
        <span className={`block text-[10.5px] uppercase tracking-[0.14em] mt-1 ${light ? 'text-white/60' : 'text-ink-soft'}`}>Investment Consultant</span>
      </span>
    </Link>
  );
}
