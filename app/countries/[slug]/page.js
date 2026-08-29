import Image from 'next/image';
import { notFound } from 'next/navigation';
import { MapPin } from 'lucide-react';
import {
  getAllCountries,
  getCountryBySlug,
  getScholarshipsByCountrySlug,
} from '@/lib/scholarships';
import { getBlogPostsByCountry } from '@/lib/blog';
import Breadcrumbs from '@/components/Breadcrumbs';
import ScholarshipCard from '@/components/ScholarshipCard';
import BlogCard from '@/components/BlogCard';
import { countryImage } from '@/lib/images';

export async function generateStaticParams() {
  return getAllCountries().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const country = getCountryBySlug(params.slug);
  if (!country) return {};
  return {
    title: `Study in ${country.name}: Scholarships & Guides`,
    description: `${country.blurb} Explore scholarships, eligibility, and application guides for ${country.name}.`,
    alternates: { canonical: `/countries/${country.slug}` },
  };
}

export default function CountryDetailPage({ params }) {
  const country = getCountryBySlug(params.slug);
  if (!country) notFound();

  const scholarships = getScholarshipsByCountrySlug(country.slug);
  const posts = getBlogPostsByCountry(country.slug);

  return (
    <div>
      <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-ink-800">
        <Image
          src={countryImage(country.slug)}
          alt={country.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/30 to-ink-900/10" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto max-w-8xl w-full px-4 sm:px-6 lg:px-8 pb-8">
            <p className="text-white/70 inline-flex items-center gap-1.5 text-sm font-medium mb-2">
              <MapPin className="w-3.5 h-3.5" />
              {country.region}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Study in {country.name}
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs items={[{ label: 'Countries', href: '/countries' }, { label: country.name }]} />
        <p className="text-lg text-ink-600 max-w-2xl mb-14 leading-relaxed">{country.blurb}</p>

        {posts.length > 0 && (
          <div className="mb-14">
            <h2 className="font-display text-2xl font-bold text-ink-800 mb-6">In-depth guides</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="font-display text-2xl font-bold text-ink-800 mb-6">
            Scholarships in {country.name}
          </h2>
          {scholarships.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {scholarships.map((s) => (
                <ScholarshipCard key={s.id} s={s} />
              ))}
            </div>
          ) : (
            <p className="text-ink-500 border border-dashed border-ink-200 rounded-2xl p-10 text-center">
              No scholarships listed yet for this destination. Check back soon.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
