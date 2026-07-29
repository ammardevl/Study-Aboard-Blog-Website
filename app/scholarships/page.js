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
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Scholarships' }]} />
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-700 mb-3">
        Browse Scholarships
      </h1>
      <p className="text-ash max-w-2xl mb-8">
        Search, filter, and compare scholarships by destination, degree level, and funding type. Every listing links to the official application source where available.
      </p>
      <SearchFilters scholarships={scholarships} countries={countries} />
    </div>
  );
}
