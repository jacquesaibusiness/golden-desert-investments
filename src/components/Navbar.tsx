'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Wordmark from './Wordmark';

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Approach' },
  { href: '/subsidiaries', label: 'Group' },
  { href: '/about', label: 'About' },
  { href: '/team', label: 'Team' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur border-b border-line">
      <div className="px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex items-center justify-between h-[76px]">
          <Wordmark />

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
            {navLinks.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`text-[15px] link-underline ${active ? 'text-ink' : 'text-ink-soft hover:text-ink'}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            className="hidden lg:inline-block bg-navy text-white hover:bg-navy-deep px-5 py-2.5 text-[14px] transition-colors"
          >
            Contact us
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden -mr-2 p-2 text-ink"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-line bg-paper">
          <nav className="px-6 sm:px-10 py-4 flex flex-col" aria-label="Mobile">
            {[...navLinks, { href: '/contact', label: 'Contact' }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 border-b border-line last:border-0 font-serif text-2xl text-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
