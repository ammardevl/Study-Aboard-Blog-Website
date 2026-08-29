# Scholar Passport , AI-Powered Study Abroad Blog & Scholarship Platform

A production-ready Next.js 14 (App Router) site for international students researching
scholarships, universities, and study-abroad applications, with a built-in AI-style
scholarship recommendation engine.

## ✅ What's included

- **Full Next.js 14 App Router codebase** , responsive, SEO-optimized, fast
- **20 scholarships** in a structured JSON database (`data/scholarships.json`) covering
  every award listed in the project brief (Fulbright, Chevening, Erasmus Mundus, DAAD,
  CSC, GKS, MEXT, Australia Awards, NZ Govt, Commonwealth, Gates Cambridge, Rhodes,
  Knight-Hennessy, Pearson, Clarendon, Reach Oxford, Adelaide GAES, Sydney Intl Stipend,
  Swiss Govt Excellence, Rotary Peace Fellowship)
- **11 in-depth blog guides** (Markdown, in `content/blog/`) covering the 10 government
  scholarships by country (USA, UK, Germany, Europe, China, South Korea, Japan,
  Australia, New Zealand, Switzerland) plus one evergreen "how to write a winning
  motivation letter" guide , each with eligibility, benefits, documents, process,
  deadlines, official links, tips, and FAQs
- **Lightweight rule-based AI recommendation engine** (`lib/recommend.js`) , scores
  every scholarship against a user's profile (education level, destination, degree
  level, field, GPA, English proficiency, budget, work experience) and explains *why*
  each recommendation matched or didn't
- **Search & filters, comparison tool, save-favorites (localStorage), country pages,
  university directory, newsletter, contact form, breadcrumbs, related/popular/recent
  scholarship sections**
- **SEO**: per-page metadata, Open Graph tags, JSON-LD structured data (WebSite,
  Article, EducationalOccupationalCredential), canonical URLs, auto-generated
  `sitemap.xml` and `robots.txt`, semantic HTML, next/image-ready image config
- **Performance**: static generation (SSG) for every scholarship/blog/country page,
  automatic font optimization, code splitting, image optimization config, minimal
  client JS (interactive widgets are isolated client components)

## 🧩 Extending the blog to 15–20+ posts

The remaining scholarships (Gates Cambridge, Rhodes, Knight-Hennessy, Pearson,
Clarendon, Reach Oxford, Adelaide GAES, Sydney Intl Stipend, Rotary Peace Fellowship)
are already fully in the scholarship database and have live detail pages , they just
don't have a matching long-form blog post yet. To add one:

1. Copy any file in `content/blog/` as a template
2. Update the frontmatter (`title`, `description`, `excerpt`, `date`, `countrySlug`,
   `country`, `scholarshipSlug`, `flag`, `readTime`)
3. Write the body following the same section structure (Eligibility → Benefits →
   Required Documents → Application Process → Deadlines → Official Link → Tips → FAQs)
4. Save it in `content/blog/your-slug.md` , it's automatically picked up, added to the
   sitemap, and linked from its scholarship's detail page (if `scholarshipSlug` matches)

## 🚀 Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

To build for production:

```bash
npm run build
npm start
```

## ⚙️ Before you launch

1. **`lib/site.js`** , replace `url`, `email`, and `twitter` with your real domain/handles
2. **`data/scholarships.json`** , replace any `officialLink` placeholders you want to
   double check, and add more scholarships as needed (each entry directly powers
   search, filters, comparison, and the AI recommender , no extra code required)
3. **Newsletter form** (`components/Newsletter.js`) and **contact form**
   (`app/contact/page.js`) , currently client-side only; wire up to a real email
   service (Mailchimp, ConvertKit, Formspree, Resend, etc.)
4. **Legal pages** (`privacy-policy`, `terms-and-conditions`) , fill in the `[DATE]`
   placeholders and have them reviewed, especially before enabling Google AdSense
5. **Add a real favicon/OG image** in `/public`
6. **Google Search Console / AdSense**: once deployed, submit `sitemap.xml`, and add
   your AdSense verification snippet/`ads.txt` per Google's current instructions

## 🗂 Project structure

```
app/                  Routes (App Router)
  blog/[slug]/         Blog post detail
  scholarships/[slug]/ Scholarship detail
  countries/[slug]/    Country hub pages
  recommend/           AI scholarship matcher
  compare/             Side-by-side comparison
  favorites/           Saved scholarships (localStorage)
  sitemap.js, robots.js
components/           Reusable UI (Header, Footer, cards, forms, etc.)
lib/                  Data access + the recommendation engine
data/                 scholarships.json, countries.json
content/blog/         Markdown blog posts
```

## 🎨 Design system

- Colors: deep indigo/navy (`ink`) for trust + warm gold (`gold`) for achievement, on
  a warm paper background , defined in `tailwind.config.js`
- Typography: Fraunces (serif, display/headings) + Inter (sans, body/UI), loaded via
  `next/font/google` for automatic self-hosting and zero layout shift
- Signature motif: a circular "passport stamp" badge used across funding badges and
  the homepage hero
