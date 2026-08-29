import { getAllBlogPosts } from '@/lib/blog';
import BlogCard from '@/components/BlogCard';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Scholarship & Study Abroad Guides',
  description: 'In-depth, country-by-country guides to scholarships, eligibility, benefits, and application processes for studying abroad.',
  alternates: { canonical: '/blog' },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();
  return (
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-14">
      <Breadcrumbs items={[{ label: 'Guides' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-4">
        Guides worth reading twice
      </h1>
      <p className="text-lg text-ink-500 max-w-2xl mb-12 leading-relaxed">
        Practical, unglamorous breakdowns of eligibility, benefits, required documents, and application steps,
        country by country. No filler, no recycled listicles.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p, i) => (
          <BlogCard key={p.slug} post={p} priority={i < 3} />
        ))}
      </div>
    </div>
  );
}
