import Link from 'next/link';
import Wordmark from './Wordmark';
import { COMPANY, GROUP } from '@/lib/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-deep text-white/75">
      <div className="px-6 sm:px-10 lg:px-16 xl:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Wordmark light />
            <p className="mt-6 text-sm leading-relaxed max-w-sm">
              Investment advisory in Dubai. We find, check and structure real estate and private investments in the UAE.
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="label text-white/50 mb-4 font-sans">Firm</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/services" className="hover:text-white">Services</Link></li>
              <li><Link href="/portfolio" className="hover:text-white">Approach</Link></li>
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/team" className="hover:text-white">Team</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="label text-white/50 mb-4 font-sans">Group</h2>
            <ul className="space-y-2.5 text-sm">
              {GROUP.map((g) => (
                <li key={g.name}>
                  <a href={g.url} className="hover:text-white" target="_blank" rel="noopener">{g.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="label text-white/50 mb-4 font-sans">Contact</h2>
            <address className="not-italic text-sm space-y-2.5">
              <p><a href={`mailto:${COMPANY.email}`} className="hover:text-white">{COMPANY.email}</a></p>
              {COMPANY.phoneDisplay && (
                <p><a href={`tel:${COMPANY.phoneE164}`} className="hover:text-white tabular-nums">{COMPANY.phoneDisplay}</a></p>
              )}
              <p className="leading-relaxed">
                {COMPANY.address.street}<br />
                {COMPANY.address.area}, {COMPANY.address.city}
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 text-xs text-white/45 flex flex-col sm:flex-row justify-between gap-2">
          <p>&copy; {year} {COMPANY.legalName}. Dubai, United Arab Emirates.</p>
          <p>Nothing on this website is an offer of securities or investment products.</p>
        </div>
      </div>
    </footer>
  );
}
