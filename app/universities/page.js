import Link from 'next/link';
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
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Universities' }]} />
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-700 mb-3">Universities</h1>
      <p className="text-ash max-w-2xl mb-10">
        Institutions in our database offering their own scholarship programmes for international students, alongside national government awards.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {universities.map((s) => (
          <Link
            key={s.id}
            href={`/scholarships/${s.slug}`}
            className="rounded-2xl border border-ink-100 bg-white p-6 hover:border-gold-400 hover:shadow-lg transition-all"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-gold-700">{s.country}</span>
            <h2 className="font-display text-lg font-semibold text-ink-700 mt-2 mb-2">{s.provider}</h2>
            <p className="text-sm text-ash">{s.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
