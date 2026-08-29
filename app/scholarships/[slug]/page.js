import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getAllScholarships,
  getScholarshipBySlug,
  getRelatedScholarships,
} from '@/lib/scholarships';
import { getAllBlogPosts } from '@/lib/blog';
import {
  GraduationCap,
  BookOpen,
  Wallet,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react';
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
    title: `${s.name}: Eligibility, Benefits & How to Apply`,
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

  const stats = [
    { icon: GraduationCap, label: 'Degree level', value: s.level.join(', ') },
    { icon: BookOpen, label: 'Field(s)', value: s.fields.join(', ') },
    { icon: Wallet, label: 'Funding type', value: s.fundingType },
    { icon: CalendarClock, label: 'Deadline', value: s.deadline },
  ];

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
          <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 bg-ink-50 px-2.5 py-1 rounded-full">
            {s.country}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-800 mt-4 mb-2 tracking-tight">{s.name}</h1>
          <p className="text-ink-500">{s.provider}</p>
        </div>
        <div className="flex items-center gap-3">
          {s.fundingType === 'Full' && <PassportStamp label="Full funding" className="text-xs px-3.5 py-2" />}
          <FavoriteButton slug={s.slug} />
        </div>
      </div>

      <p className="text-lg text-ink-600 leading-relaxed mb-10 max-w-3xl">{s.description}</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-white border border-ink-100 rounded-2xl p-5">
            <Icon className="w-4 h-4 text-brass-500 mb-2.5" strokeWidth={2} />
            <p className="text-xs uppercase tracking-wide text-ink-400 mb-1">{label}</p>
            <p className="font-medium text-ink-800 text-sm">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-10 mb-12">
        <div>
          <h2 className="font-display text-xl font-bold text-ink-800 mb-4">What it covers</h2>
          <ul className="space-y-2.5">
            {s.coverage.map((c) => (
              <li key={c} className="flex gap-2.5 text-ink-600 text-sm">
                <CheckCircle2 className="w-4 h-4 text-brass-500 shrink-0 mt-0.5" />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-ink-800 mb-4">Eligibility snapshot</h2>
          <ul className="space-y-2.5 text-sm text-ink-600">
            <li><strong className="text-ink-800">Nationalities:</strong> {s.eligibleNationalities}</li>
            <li><strong className="text-ink-800">Minimum GPA (approx.):</strong> {s.minGPA}/4.0</li>
            <li><strong className="text-ink-800">English requirement:</strong> {s.englishTest}</li>
          </ul>
        </div>
      </div>

      <div className="bg-ink-800 rounded-2xl p-6 sm:p-8 mb-12 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-white font-semibold mb-1">Ready to apply?</p>
          <p className="text-ink-300 text-sm">Always verify current details on the official scholarship website before applying.</p>
        </div>
        <a
          href={s.officialLink}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex items-center gap-2 bg-brass-500 hover:bg-brass-400 text-ink-900 font-semibold px-6 py-3 rounded-full transition-colors whitespace-nowrap"
        >
          Visit official site
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {guide && (
        <div className="mb-12">
          <Link
            href={`/blog/${guide.slug}`}
            className="flex items-center justify-between gap-4 bg-brass-50 border border-brass-200 rounded-2xl p-6 hover:border-brass-400 transition-colors"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brass-700 mb-1">Full guide available</p>
              <p className="font-display text-lg font-bold text-ink-800">{guide.title}</p>
            </div>
            <ArrowUpRight className="w-5 h-5 text-brass-700 shrink-0" />
          </Link>
        </div>
      )}

      {related.length > 0 && (
        <div>
          <h2 className="font-display text-xl font-bold text-ink-800 mb-6">Related scholarships</h2>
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
