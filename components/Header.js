'use client';

import Link from 'next/link';
import { useState } from 'react';
import { site } from '@/lib/site';

const nav = [
  { href: '/scholarships', label: 'Scholarships' },
  { href: '/blog', label: 'Guides' },
  { href: '/countries', label: 'Countries' },
  { href: '/universities', label: 'Universities' },
  { href: '/recommend', label: 'AI Match' },
  { href: '/compare', label: 'Compare' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur border-b border-ink-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="w-9 h-9 rounded-full border-2 border-ink-700 flex items-center justify-center font-display text-ink-700 font-semibold group-hover:border-gold-500 group-hover:text-gold-600 transition-colors">
            SP
          </span>
          <span className="font-display text-lg font-semibold text-ink-700">
            {site.name}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-700/80 hover:text-gold-600 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/favorites"
            className="text-sm font-medium text-ink-700/80 hover:text-gold-600 transition-colors"
          >
            Saved
          </Link>
          <Link
            href="/recommend"
            className="text-sm font-semibold bg-ink-700 text-paper px-4 py-2 rounded-full hover:bg-gold-600 transition-colors"
          >
            Find my match
          </Link>
        </div>

        <button
          className="lg:hidden p-2 text-ink-700"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-ink-100 bg-paper px-4 py-4 flex flex-col gap-4">
          {[...nav, { href: '/favorites', label: 'Saved' }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-ink-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
