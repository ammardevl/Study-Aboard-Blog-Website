import Link from "next/link";
import {
  getAllScholarships,
  getPopularScholarships,
  getRecentScholarships,
  getAllCountries,
} from "@/lib/scholarships";
import { getAllBlogPosts } from "@/lib/blog";
import ScholarshipCard from "@/components/ScholarshipCard";
import BlogCard from "@/components/BlogCard";
import Newsletter from "@/components/Newsletter";
import PassportStamp from "@/components/PassportStamp";
import { site } from "@/lib/site";

export const metadata = {
  title: `${site.name} — AI-Powered Guidance for Studying Abroad`,
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const popular = getPopularScholarships(6);
  const recent = getRecentScholarships(3);
  const posts = getAllBlogPosts().slice(0, 3);
  const countries = getAllCountries().slice(0, 8);
  const all = getAllScholarships();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${site.url}/scholarships?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <span className="inline-block text-xs font-semibold tracking-wide uppercase text-gold-700 bg-gold-50 px-3 py-1.5 rounded-full mb-6">
                {all.length}+ verified scholarships · AI-powered matching
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink-700 leading-[1.1] mb-6">
                Your trusted passport to studying abroad
              </h1>
              <p className="text-lg text-ash leading-relaxed mb-8 max-w-xl">
                Accurate, up-to-date guidance on scholarships, universities, and
                applications for international students — plus an AI tool that
                matches you to the awards worth your time.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/recommend"
                  className="inline-flex items-center justify-center rounded-full bg-ink-700 hover:bg-gold-600 text-white font-semibold px-7 py-3.5 transition-colors"
                >
                  Get my AI scholarship match
                </Link>
                <Link
                  href="/scholarships"
                  className="inline-flex items-center justify-center rounded-full border border-ink-200 hover:border-gold-400 text-ink-700 font-semibold px-7 py-3.5 transition-colors"
                >
                  Browse all scholarships
                </Link>
              </div>
            </div>
            <div className="relative animate-fade-in hidden lg:block">
              <div className="aspect-square rounded-full bg-gradient-to-br from-ink-700 to-ink-900 relative flex items-center justify-center">
                <div className="absolute inset-6 rounded-full border border-gold-500/30" />
                <div className="absolute inset-14 rounded-full border border-gold-500/20" />
                <img
                  src="/girl.jpg"
                  alt="Girl Image"
                  className="w-[87%] h-[87%] rounded-full object-cover relative z-10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-ink-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            ["20+", "Scholarships tracked"],
            ["11", "Countries covered"],
            ["10+", "In-depth guides"],
            ["100%", "Links to official sources"],
          ].map(([stat, label]) => (
            <div key={label}>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-ink-700">
                {stat}
              </p>
              <p className="text-xs sm:text-sm text-ash">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular scholarships */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-700">
              Popular scholarships
            </h2>
            <p className="text-ash mt-1">
              The most-viewed, fully funded opportunities right now.
            </p>
          </div>
          <Link
            href="/scholarships"
            className="hidden sm:inline text-sm font-semibold text-gold-700 hover:text-gold-800"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popular.map((s) => (
            <ScholarshipCard key={s.id} s={s} />
          ))}
        </div>
      </section>

      {/* Countries */}
      <section className="bg-white border-y border-ink-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-700">
              Explore by destination
            </h2>
            <p className="text-ash mt-1">
              Country-specific guides to funding, eligibility, and applications.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {countries.map((c) => (
              <Link
                key={c.slug}
                href={`/countries/${c.slug}`}
                className="group flex flex-col items-center text-center gap-2 rounded-2xl border border-ink-100 p-6 hover:border-gold-400 hover:shadow-md transition-all"
              >
                <span className="text-4xl">{c.flag}</span>
                <span className="font-medium text-ink-700 group-hover:text-gold-700">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recently added */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-700">
            Recently added
          </h2>
          <p className="text-ash mt-1">
            Newest scholarships added to our database.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recent.map((s) => (
            <ScholarshipCard key={s.id} s={s} />
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="bg-white border-y border-ink-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-700">
                Latest guides
              </h2>
              <p className="text-ash mt-1">
                In-depth, country-by-country scholarship breakdowns.
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden sm:inline text-sm font-semibold text-gold-700 hover:text-gold-800"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <Newsletter />
      </section>
    </>
  );
}
