import Link from 'next/link';
import { getAllCountries, getScholarshipsByCountrySlug } from '@/lib/scholarships';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Study Abroad Destinations',
  description: 'Explore scholarship and study opportunities by country.',
  alternates: { canonical: '/countries' },
};

export default function CountriesPage() {
  const countries = getAllCountries();
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Countries' }]} />
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-700 mb-3">Study Destinations</h1>
      <p className="text-ash max-w-2xl mb-10">Explore scholarships, funding, and application guidance for each destination.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {countries.map((c) => {
          const count = getScholarshipsByCountrySlug(c.slug).length;
          return (
            <Link key={c.slug} href={`/countries/${c.slug}`} className="group rounded-2xl border border-ink-100 bg-white p-6 hover:border-gold-400 hover:shadow-lg transition-all">
              <span className="text-4xl">{c.flag}</span>
              <h2 className="font-display text-lg font-semibold text-ink-700 mt-3 group-hover:text-gold-700">{c.name}</h2>
              <p className="text-sm text-ash mt-2 leading-relaxed">{c.blurb}</p>
              <p className="text-xs text-gold-700 font-semibold mt-4">{count} scholarship{count !== 1 ? 's' : ''} →</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
