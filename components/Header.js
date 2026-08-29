'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, Compass } from 'lucide-react';
import { site } from '@/lib/site';

const nav = [
  { href: '/scholarships', label: 'Scholarships' },
  { href: '/blog', label: 'Guides' },
  { href: '/countries', label: 'Destinations' },
  { href: '/universities', label: 'Universities' },
  { href: '/recommend', label: 'AI Match' },
  { href: '/compare', label: 'Compare' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-paper/85 backdrop-blur-md border-b border-ink-100">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 h-[4.25rem] flex items-center justify-between py-3.5">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-9 h-9 rounded-lg bg-ink-800 flex items-center justify-center text-paper group-hover:bg-brass-500 transition-colors duration-300">
            <Compass className="w-[18px] h-[18px]" strokeWidth={2.25} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink-800">
            {site.name}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[13.5px] font-medium tracking-wide transition-colors ${
                pathname === item.href
                  ? 'text-ink-800'
                  : 'text-ink-600 hover:text-ink-800'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <Link
            href="/favorites"
            className="text-[13.5px] font-medium text-ink-600 hover:text-ink-800 transition-colors"
          >
            Saved
          </Link>
          <Link
            href="/recommend"
            className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold bg-ink-800 text-paper pl-4 pr-3.5 py-2.5 rounded-full hover:bg-brass-500 transition-colors duration-300"
          >
            Find my match
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          className="lg:hidden relative z-10 p-2 -mr-2 text-ink-800"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-x-0 bottom-0 bg-paper transition-all duration-300 ease-out ${
          open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 pointer-events-none'
        }`}
        style={{ top: '4.25rem' }}
      >
        <nav className="flex flex-col px-6 py-8 gap-1 h-full overflow-y-auto">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-2xl font-display font-semibold text-ink-800 py-3 border-b border-ink-100"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/favorites"
            className="text-2xl font-display font-semibold text-ink-800 py-3 border-b border-ink-100"
          >
            Saved
          </Link>
          <Link
            href="/recommend"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-ink-800 text-paper font-semibold py-4 hover:bg-brass-500 transition-colors"
          >
            Find my scholarship match
            <ArrowRight className="w-4 h-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
