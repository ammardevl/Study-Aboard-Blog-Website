import Link from 'next/link';
import { Landmark, ArrowUpRight } from 'lucide-react';
import { getAllScholarships } from '@/lib/scholarships';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Universities Offering Scholarships',
  description: 'Universities and institutions offering scholarships to international students, linked to their scholarship programmes.',
  alternates: { canonical: '/universities' },
};

// Derive a simple university directory from scholarship providers that are institutions
// (as opposed to national government bodies). Expand this list as you add more scholarships.
const universityProviders = [
  'University of Cambridge',
  'Rhodes Trust',
  'Stanford University',
  'University of Toronto',
  'University of Oxford',
  'University of Adelaide',
  'University of Sydney',
];

export default function UniversitiesPage() {
  const all = getAllScholarships();
  const universities = all.filter((s) => universityProviders.includes(s.provider));

  return (
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-14">
      <Breadcrumbs items={[{ label: 'Universities' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-4">Universities</h1>
      <p className="text-lg text-ink-500 max-w-2xl mb-12 leading-relaxed">
        Institutions in our database running their own scholarship programmes for international students,
        alongside national government awards.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {universities.map((s) => (
          <Link
            key={s.id}
            href={`/scholarships/${s.slug}`}
            className="group rounded-2xl border border-ink-100 bg-white p-6 hover:border-ink-800 hover:shadow-xl hover:shadow-ink-100/60 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-ink-50 flex items-center justify-center">
                <Landmark className="w-5 h-5 text-ink-800" strokeWidth={1.75} />
              </div>
              <ArrowUpRight className="w-4 h-4 text-ink-300 group-hover:text-ink-800 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">{s.country}</span>
            <h2 className="font-display text-lg font-bold text-ink-800 mt-2 mb-2">{s.provider}</h2>
            <p className="text-sm text-ink-500">{s.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
