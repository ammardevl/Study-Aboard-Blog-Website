import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, Globe2, BookOpen, Sparkles } from 'lucide-react';
import {
  getAllScholarships,
  getPopularScholarships,
  getRecentScholarships,
  getAllCountries,
} from '@/lib/scholarships';
import { getAllBlogPosts } from '@/lib/blog';
import ScholarshipCard from '@/components/ScholarshipCard';
import BlogCard from '@/components/BlogCard';
import Newsletter from '@/components/Newsletter';
import { site } from '@/lib/site';
import { countryImage } from '@/lib/images';

export const metadata = {
  title: `${site.name} · AI-Powered Guidance for Studying Abroad`,
  description: site.description,
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const popular = getPopularScholarships(6);
  const recent = getRecentScholarships(3);
  const posts = getAllBlogPosts().slice(0, 3);
  const countries = getAllCountries().slice(0, 8);
  const all = getAllScholarships();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    description: site.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${site.url}/scholarships?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-ink-100">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-brass-700 bg-brass-50 px-3 py-1.5 rounded-full mb-7">
                <Sparkles className="w-3.5 h-3.5" />
                {all.length}+ verified scholarships, matched by AI
              </span>
              <h1 className="font-display text-[2.75rem] sm:text-6xl lg:text-[4.25rem] font-bold text-ink-800 leading-[1.02] tracking-tight mb-6">
                Study abroad, funded properly.
              </h1>
              <p className="text-lg text-ink-500 leading-relaxed mb-9 max-w-xl">
                Skip the outdated forum threads and expired links. Get verified scholarship data, honest country
                guides, and a matching engine that tells you exactly why an award fits, in minutes, not weeks.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/recommend"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink-800 hover:bg-brass-500 text-white font-semibold px-7 py-3.5 transition-colors duration-300"
                >
                  Get my AI scholarship match
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/scholarships"
                  className="inline-flex items-center justify-center rounded-full border border-ink-200 hover:border-ink-800 text-ink-800 font-semibold px-7 py-3.5 transition-colors"
                >
                  Browse all scholarships
                </Link>
              </div>
            </div>
            <div className="relative animate-fade-in hidden lg:block">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-ink-100">
                <Image
                  src="/girl.jpg"
                  alt="International student preparing a scholarship application"
                  fill
                  priority
                  sizes="(max-width: 1024px) 0px, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl shadow-ink-200/40 border border-ink-100 px-5 py-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ink-800 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-brass-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink-800 leading-none mb-1">100% verified</p>
                  <p className="text-xs text-ink-500">Linked to official sources</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-ink-100 bg-white">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            [`${all.length}+`, 'Scholarships tracked'],
            ['11', 'Countries covered'],
            ['10+', 'In-depth guides'],
            ['100%', 'Links to official sources'],
          ].map(([stat, label]) => (
            <div key={label}>
              <p className="font-display text-3xl sm:text-4xl font-bold text-ink-800 tracking-tight">
                {stat}
              </p>
              <p className="text-xs sm:text-sm text-ink-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular scholarships */}
      <section className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-800 tracking-tight">
              Popular right now
            </h2>
            <p className="text-ink-500 mt-2">The most-viewed, fully funded opportunities on the platform.</p>
          </div>
          <Link
            href="/scholarships"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-ink-800 hover:text-brass-600 transition-colors"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popular.map((s) => (
            <ScholarshipCard key={s.id} s={s} />
          ))}
        </div>
      </section>

      {/* Countries */}
      <section className="bg-white border-y border-ink-100 py-20 lg:py-24">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-800 tracking-tight">
                Explore by destination
              </h2>
              <p className="text-ink-500 mt-2">Country-specific guides to funding, eligibility, and applications.</p>
            </div>
            <Link
              href="/countries"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-ink-800 hover:text-brass-600 transition-colors"
            >
              All destinations <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {countries.map((c) => (
              <Link
                key={c.slug}
                href={`/countries/${c.slug}`}
                className="group relative flex flex-col justify-end overflow-hidden rounded-2xl aspect-[4/5] transition-all"
              >
                <Image
                  src={countryImage(c.slug)}
                  alt={c.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/10 to-transparent" />
                <span className="relative p-4 font-display font-semibold text-white flex items-center gap-1 group-hover:gap-2 transition-all">
                  <Globe2 className="w-4 h-4 shrink-0" />
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recently added */}
      <section className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-800 tracking-tight">
            Recently added
          </h2>
          <p className="text-ink-500 mt-2">Newest scholarships added to our database.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recent.map((s) => (
            <ScholarshipCard key={s.id} s={s} />
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="bg-white border-y border-ink-100 py-20 lg:py-24">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-800 tracking-tight">
                Latest guides
              </h2>
              <p className="text-ink-500 mt-2">In-depth, country-by-country scholarship breakdowns.</p>
            </div>
            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-ink-800 hover:text-brass-600 transition-colors"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            {
              icon: ShieldCheck,
              title: 'Verified, not vibes',
              body: 'Every listing links straight to the official source. If we can\u2019t verify it, it doesn\u2019t make the database.',
            },
            {
              icon: Sparkles,
              title: 'Matching you can audit',
              body: 'Our AI matcher shows its work: every point awarded is traceable to a reason, not a black box.',
            },
            {
              icon: BookOpen,
              title: 'Guides that go deep',
              body: 'Real breakdowns of eligibility, benefits, and application steps, written for people actually applying.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-ink-100 bg-white p-7">
              <div className="w-11 h-11 rounded-xl bg-ink-800 flex items-center justify-center mb-5">
                <item.icon className="w-5 h-5 text-brass-400" strokeWidth={1.75} />
              </div>
              <h3 className="font-display text-lg font-bold text-ink-800 mb-2">{item.title}</h3>
              <p className="text-sm text-ink-500 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 pb-20 lg:pb-24">
        <Newsletter />
      </section>
    </>
  );
}
