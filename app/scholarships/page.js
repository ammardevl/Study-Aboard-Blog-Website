import { getAllScholarships, getAllCountries } from '@/lib/scholarships';
import SearchFilters from '@/components/SearchFilters';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Browse All Scholarships',
  description: 'Search and filter fully funded and partial scholarships by destination, degree level, and funding type.',
  alternates: { canonical: '/scholarships' },
};

export default function ScholarshipsPage() {
  const scholarships = getAllScholarships();
  const countries = getAllCountries();
  return (
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-14">
      <Breadcrumbs items={[{ label: 'Scholarships' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-4">
        Every scholarship, one database
      </h1>
      <p className="text-lg text-ink-500 max-w-2xl mb-10 leading-relaxed">
        Search, filter, and compare by destination, degree level, and funding type. Every listing links straight
        to its official application source.
      </p>
      <SearchFilters scholarships={scholarships} countries={countries} />
    </div>
  );
}
