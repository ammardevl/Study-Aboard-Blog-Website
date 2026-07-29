import { getAllScholarships, getAllCountries } from '@/lib/scholarships';
import { getAllBlogSlugs } from '@/lib/blog';
import { site } from '@/lib/site';

export default function sitemap() {
  const staticRoutes = [
    '', '/blog', '/scholarships', '/countries', '/universities',
    '/recommend', '/compare', '/favorites', '/about', '/contact',
    '/privacy-policy', '/terms-and-conditions', '/disclaimer',
  ].map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : 0.7,
  }));

  const scholarshipRoutes = getAllScholarships().map((s) => ({
    url: `${site.url}/scholarships/${s.slug}`,
    lastModified: new Date(s.dateAdded),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const countryRoutes = getAllCountries().map((c) => ({
    url: `${site.url}/countries/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const blogRoutes = getAllBlogSlugs().map((slug) => ({
    url: `${site.url}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...scholarshipRoutes, ...countryRoutes, ...blogRoutes];
}
