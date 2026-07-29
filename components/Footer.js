import Link from 'next/link';
import { site } from '@/lib/site';

const columns = [
  {
    title: 'Explore',
    links: [
      { href: '/scholarships', label: 'All Scholarships' },
      { href: '/blog', label: 'Guides & Articles' },
      { href: '/countries', label: 'Study Destinations' },
      { href: '/universities', label: 'Universities' },
      { href: '/recommend', label: 'AI Scholarship Match' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About Us' },
      { href: '/contact', label: 'Contact' },
      { href: '/compare', label: 'Compare Scholarships' },
      { href: '/favorites', label: 'Saved Scholarships' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy-policy', label: 'Privacy Policy' },
      { href: '/terms-and-conditions', label: 'Terms & Conditions' },
      { href: '/disclaimer', label: 'Disclaimer' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink-800 text-ink-100 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-9 h-9 rounded-full border-2 border-gold-500 flex items-center justify-center font-display text-gold-500 font-semibold">
              SP
            </span>
            <span className="font-display text-lg font-semibold text-white">{site.name}</span>
          </div>
          <p className="text-sm text-ink-200 max-w-sm leading-relaxed">
            {site.description}
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="font-display text-sm font-semibold text-gold-500 uppercase tracking-wide mb-4">
              {col.title}
            </h3>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-ink-200 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ink-700/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-ink-300">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Information is provided for guidance only — always verify details on official scholarship and university websites.</p>
        </div>
      </div>
    </footer>
  );
}
