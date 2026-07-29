import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getAllScholarships,
  getScholarshipBySlug,
  getRelatedScholarships,
} from '@/lib/scholarships';
import { getAllBlogPosts } from '@/lib/blog';
import Breadcrumbs from '@/components/Breadcrumbs';
import ScholarshipCard from '@/components/ScholarshipCard';
import FavoriteButton from '@/components/FavoriteButton';
import PassportStamp from '@/components/PassportStamp';
import { site } from '@/lib/site';

export async function generateStaticParams() {
  return getAllScholarships().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const s = getScholarshipBySlug(params.slug);
  if (!s) return {};
  return {
    title: `${s.name} — Eligibility, Benefits & How to Apply`,
    description: s.description,
    alternates: { canonical: `/scholarships/${s.slug}` },
    openGraph: {
      title: s.name,
      description: s.description,
      url: `${site.url}/scholarships/${s.slug}`,
    },
  };
}

export default function ScholarshipDetailPage({ params }) {
  const s = getScholarshipBySlug(params.slug);
  if (!s) notFound();

  const related = getRelatedScholarships(s, 3);
  const guide = getAllBlogPosts().find((p) => p.scholarshipSlug === s.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalCredential',
    name: s.name,
    description: s.description,
    provider: { '@type': 'Organization', name: s.provider },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs
        items={[
          { label: 'Scholarships', href: '/scholarships' },
          { label: s.country, href: `/countries/${s.countrySlug}` },
          { label: s.name },
        ]}
      />

      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-gold-700 bg-gold-50 px-2.5 py-1 rounded-full">
            {s.country}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-700 mt-3 mb-2">{s.name}</h1>
          <p className="text-ash">{s.provider}</p>
        </div>
        <div className="flex items-center gap-3">
          {s.fundingType === 'Full' && <PassportStamp label="Full Funding" className="text-xs px-3 py-2 border-2" />}
          <FavoriteButton slug={s.slug} />
        </div>
      </div>

      <p className="text-lg text-ink-600 leading-relaxed mb-10">{s.description}</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {[
          ['Degree Level', s.level.join(', ')],
          ['Field(s)', s.fields.join(', ')],
          ['Funding Type', s.fundingType],
          ['Deadline', s.deadline],
        ].map(([label, value]) => (
          <div key={label} className="bg-white border border-ink-100 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wide text-ash mb-1">{label}</p>
            <p className="font-medium text-ink-700 text-sm">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-10 mb-12">
        <div>
          <h2 className="font-display text-xl font-semibold text-ink-700 mb-4">What it covers</h2>
          <ul className="space-y-2">
            {s.coverage.map((c) => (
              <li key={c} className="flex gap-2 text-ink-600 text-sm">
                <span className="text-gold-600">✓</span>{c}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-ink-700 mb-4">Eligibility snapshot</h2>
          <ul className="space-y-2 text-sm text-ink-600">
            <li><strong>Nationalities:</strong> {s.eligibleNationalities}</li>
            <li><strong>Minimum GPA (approx.):</strong> {s.minGPA}/4.0</li>
            <li><strong>English requirement:</strong> {s.englishTest}</li>
          </ul>
        </div>
      </div>

      <div className="bg-ink-700 rounded-2xl p-6 sm:p-8 mb-12 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-white font-semibold mb-1">Ready to apply?</p>
          <p className="text-ink-100 text-sm">Always verify current details on the official scholarship website before applying.</p>
        </div>
        <a
          href={s.officialLink}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-ink-900 font-semibold px-6 py-3 rounded-full transition-colors whitespace-nowrap"
        >
          Visit official site ↗
        </a>
      </div>

      {guide && (
        <div className="mb-12">
          <Link
            href={`/blog/${guide.slug}`}
            className="block bg-gold-50 border border-gold-200 rounded-2xl p-6 hover:border-gold-400 transition-colors"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-gold-700 mb-1">Full guide available</p>
            <p className="font-display text-lg font-semibold text-ink-700">{guide.title} →</p>
          </Link>
        </div>
      )}

      {related.length > 0 && (
        <div>
          <h2 className="font-display text-xl font-semibold text-ink-700 mb-6">Related scholarships</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((r) => (
              <ScholarshipCard key={r.id} s={r} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
