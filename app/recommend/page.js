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
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-14">
      <Breadcrumbs items={[{ label: 'AI Match' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-4">
        AI scholarship matcher
      </h1>
      <p className="text-lg text-ink-500 max-w-2xl mb-12 leading-relaxed">
        Tell us about your academic background and goals. Our engine scores every scholarship in our database
        against your profile and explains exactly why each one fits, or doesn&apos;t.
      </p>
      <RecommenderForm scholarships={scholarships} countries={countries} />
    </div>
  );
}
