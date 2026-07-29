import { getAllScholarships, getAllCountries } from '@/lib/scholarships';
import RecommenderForm from '@/components/RecommenderForm';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'AI Scholarship Matcher',
  description: 'Get personalized scholarship recommendations based on your education level, destination, field of study, GPA, and budget.',
  alternates: { canonical: '/recommend' },
};

export default function RecommendPage() {
  const scholarships = getAllScholarships();
  const countries = getAllCountries();
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'AI Match' }]} />
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-700 mb-3">
        AI Scholarship Matcher
      </h1>
      <p className="text-ash max-w-2xl mb-10">
        Tell us about your academic background and goals. Our matching engine scores every scholarship in our database against your profile and explains exactly why each one is — or isn't — a good fit.
      </p>
      <RecommenderForm scholarships={scholarships} countries={countries} />
    </div>
  );
}
