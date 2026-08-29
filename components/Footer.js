import Link from 'next/link';
import { Compass, Mail } from 'lucide-react';
import { site } from '@/lib/site';

const columns = [
  {
    title: 'Explore',
    links: [
      { href: '/scholarships', label: 'All scholarships' },
      { href: '/blog', label: 'Guides & articles' },
      { href: '/countries', label: 'Study destinations' },
      { href: '/universities', label: 'Universities' },
      { href: '/recommend', label: 'AI scholarship match' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About us' },
      { href: '/contact', label: 'Contact' },
      { href: '/compare', label: 'Compare scholarships' },
      { href: '/favorites', label: 'Saved scholarships' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy-policy', label: 'Privacy policy' },
      { href: '/terms-and-conditions', label: 'Terms & conditions' },
      { href: '/disclaimer', label: 'Disclaimer' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-300 mt-28">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2 pr-6">
          <div className="flex items-center gap-2.5 mb-5">
            <span className="w-9 h-9 rounded-lg bg-brass-500 flex items-center justify-center text-ink-900">
              <Compass className="w-[18px] h-[18px]" strokeWidth={2.25} />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white">{site.name}</span>
          </div>
          <p className="text-sm text-ink-400 max-w-sm leading-relaxed mb-5">
            {site.description}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-200 hover:text-brass-400 transition-colors"
          >
            <Mail className="w-4 h-4" />
            {site.email}
          </a>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="font-display text-xs font-semibold text-brass-400 uppercase tracking-wider mb-4">
              {col.title}
            </h3>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-ink-300 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-ink-500">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Information is provided for guidance only. Always verify details on official scholarship and university websites.</p>
        </div>
      </div>
    </footer>
  );
}
