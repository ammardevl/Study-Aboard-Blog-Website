import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { getAllCountries, getScholarshipsByCountrySlug } from '@/lib/scholarships';
import Breadcrumbs from '@/components/Breadcrumbs';
import { countryImage } from '@/lib/images';

export const metadata = {
  title: 'Study Abroad Destinations',
  description: 'Explore scholarship and study opportunities by country.',
  alternates: { canonical: '/countries' },
};

export default function CountriesPage() {
  const countries = getAllCountries();
  return (
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-14">
      <Breadcrumbs items={[{ label: 'Countries' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-4">Study destinations</h1>
      <p className="text-lg text-ink-500 max-w-2xl mb-12 leading-relaxed">
        Scholarships, funding, and application guidance, organized by where you actually want to go.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {countries.map((c) => {
          const count = getScholarshipsByCountrySlug(c.slug).length;
          return (
            <Link
              key={c.slug}
              href={`/countries/${c.slug}`}
              className="group rounded-2xl border border-ink-100 bg-white overflow-hidden hover:border-ink-800 hover:shadow-xl hover:shadow-ink-100/60 transition-all duration-300"
            >
              <div className="relative h-40 w-full overflow-hidden bg-ink-100">
                <Image
                  src={countryImage(c.slug)}
                  alt={c.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h2 className="font-display text-lg font-bold text-ink-800">{c.name}</h2>
                <p className="text-sm text-ink-500 mt-2 leading-relaxed line-clamp-2">{c.blurb}</p>
                <p className="text-xs text-ink-800 font-semibold mt-4 inline-flex items-center gap-1">
                  {count} scholarship{count !== 1 ? 's' : ''}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
