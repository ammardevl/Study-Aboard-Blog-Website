import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { Clock, Calendar, ArrowUpRight, List } from 'lucide-react';
import { getAllBlogSlugs, getBlogPost, getAllBlogPosts } from '@/lib/blog';
import { getScholarshipBySlug } from '@/lib/scholarships';
import { extractHeadings } from '@/lib/toc';
import Breadcrumbs from '@/components/Breadcrumbs';
import FavoriteButton from '@/components/FavoriteButton';
import { site } from '@/lib/site';

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const post = getBlogPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      url: `${site.url}/blog/${post.slug}`,
    },
  };
}

export default function BlogPostPage({ params }) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const scholarship = post.scholarshipSlug ? getScholarshipBySlug(post.scholarshipSlug) : null;
  const headings = extractHeadings(post.content);
  const related = getAllBlogPosts()
    .filter((p) => p.slug !== post.slug && p.countrySlug === post.countrySlug)
    .slice(0, 4);
  const otherPosts = related.length > 0
    ? related
    : getAllBlogPosts().filter((p) => p.slug !== post.slug).slice(0, 4);

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: site.name },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <Breadcrumbs items={[{ label: 'Guides', href: '/blog' }, { label: post.country }]} />

      <div className="max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-brass-600">
          {post.country}
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-800 mt-3 mb-5 leading-[1.1] tracking-tight">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-500 mb-8">
          <span className="font-medium text-ink-700">{post.author}</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_300px] gap-12 items-start">
        <div className="min-w-0 max-w-3xl">
          {scholarship && (
            <div className="flex flex-wrap items-center gap-3 mb-10 bg-ink-50 border border-ink-100 rounded-2xl p-5">
              <p className="text-sm text-ink-700 flex-1">
                Want the full structured profile for <strong>{scholarship.name}</strong>, including comparison
                and match scoring?
              </p>
              <Link
                href={`/scholarships/${scholarship.slug}`}
                className="text-sm font-semibold bg-ink-800 text-white px-4 py-2 rounded-full hover:bg-brass-500 transition-colors whitespace-nowrap"
              >
                View scholarship profile
              </Link>
              <FavoriteButton slug={scholarship.slug} />
            </div>
          )}

          <article className="prose prose-lg prose-headings:font-display max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]}>
              {post.content}
            </ReactMarkdown>
          </article>

          {otherPosts.length > 0 && (
            <div className="mt-16 pt-10 border-t border-ink-100">
              <h2 className="font-display text-xl font-bold text-ink-800 mb-6">Related guides</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {otherPosts.slice(0, 4).map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group flex gap-4 rounded-xl border border-ink-100 p-4 hover:border-ink-800 transition-colors"
                  >
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-ink-100">
                      <Image src={`/${p.flag}`} alt={p.country} fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">{p.country}</span>
                      <h3 className="font-medium text-ink-800 group-hover:text-brass-600 mt-0.5 leading-snug line-clamp-2 transition-colors">
                        {p.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky sidebar */}
        <aside className="hidden lg:block lg:sticky lg:top-24 self-start">
          <div className="rounded-2xl border border-ink-100 bg-white p-6">
            {headings.length > 0 && (
              <>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-400 mb-4">
                  <List className="w-3.5 h-3.5" />
                  On this page
                </p>
                <nav>
                  <ul className="space-y-3 border-l border-ink-100 mb-6">
                    {headings.map((h) => (
                      <li key={h.id} className="pl-4 -ml-px border-l-2 border-transparent hover:border-brass-400">
                        <a
                          href={`#${h.id}`}
                          className="text-sm text-ink-600 hover:text-ink-800 leading-snug transition-colors line-clamp-2"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </>
            )}
            {scholarship && (
              <Link
                href={`/scholarships/${scholarship.slug}`}
                className="flex items-center justify-between gap-2 rounded-xl bg-ink-800 hover:bg-brass-500 text-white text-sm font-semibold px-4 py-3 mb-3 transition-colors"
              >
                Scholarship profile
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </Link>
            )}
            <Link
              href="/recommend"
              className="flex items-center justify-between gap-2 rounded-xl border border-ink-200 hover:border-ink-800 text-ink-800 text-sm font-semibold px-4 py-3 transition-colors"
            >
              Get matched by AI
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
