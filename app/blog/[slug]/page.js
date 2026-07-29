import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getAllBlogSlugs, getBlogPost, getAllBlogPosts } from '@/lib/blog';
import { getScholarshipBySlug } from '@/lib/scholarships';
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
  const related = getAllBlogPosts()
    .filter((p) => p.slug !== post.slug && p.countrySlug === post.countrySlug)
    .slice(0, 3);
  const otherPosts = related.length > 0
    ? related
    : getAllBlogPosts().filter((p) => p.slug !== post.slug).slice(0, 3);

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
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <Breadcrumbs items={[{ label: 'Guides', href: '/blog' }, { label: post.country }]} />

      <span className="text-xs font-semibold uppercase tracking-wide text-gold-700">
        {post.flag} {post.country}
      </span>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-700 mt-2 mb-4 leading-tight">
        {post.title}
      </h1>
      <div className="flex items-center gap-4 text-sm text-ash mb-8">
        <span>{post.author}</span>
        <span>·</span>
        <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        <span>·</span>
        <span>{post.readTime}</span>
      </div>

      {scholarship && (
        <div className="flex flex-wrap items-center gap-3 mb-10 bg-ink-50 border border-ink-100 rounded-2xl p-5">
          <p className="text-sm text-ink-700 flex-1">
            Want the full structured profile for <strong>{scholarship.name}</strong>, including comparison and match scoring?
          </p>
          <Link
            href={`/scholarships/${scholarship.slug}`}
            className="text-sm font-semibold bg-ink-700 text-white px-4 py-2 rounded-full hover:bg-gold-600 transition-colors whitespace-nowrap"
          >
            View scholarship profile
          </Link>
          <FavoriteButton slug={scholarship.slug} />
        </div>
      )}

      <article className="prose prose-lg prose-headings:font-display prose-headings:text-ink-700 prose-a:text-gold-700 prose-a:no-underline hover:prose-a:underline prose-strong:text-ink-700 max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </article>

      {otherPosts.length > 0 && (
        <div className="mt-16 pt-10 border-t border-ink-100">
          <h2 className="font-display text-xl font-semibold text-ink-700 mb-6">Related guides</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {otherPosts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
                <span className="text-2xl">{p.flag}</span>
                <h3 className="font-medium text-ink-700 group-hover:text-gold-700 mt-2 leading-snug">{p.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
