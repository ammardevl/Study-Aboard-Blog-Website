import { getAllBlogPosts } from '@/lib/blog';
import BlogCard from '@/components/BlogCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Scholarship & Study Abroad Guides',
  description: 'In-depth, country-by-country guides to scholarships, eligibility, benefits, and application processes for studying abroad.',
  alternates: { canonical: '/blog' },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Guides' }]} />
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-700 mb-3">
        Scholarship & Study Abroad Guides
      </h1>
      <p className="text-ash max-w-2xl mb-10">
        Deep, practical breakdowns of scholarship eligibility, benefits, required documents, and application steps — country by country.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p) => (
          <BlogCard key={p.slug} post={p} />
        ))}
      </div>
    </div>
  );
}
