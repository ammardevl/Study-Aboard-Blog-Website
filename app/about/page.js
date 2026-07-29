import Breadcrumbs from '@/components/Breadcrumbs';
import { site } from '@/lib/site';

export const metadata = {
  title: 'About Us',
  description: `Learn about ${site.name} and our mission to help international students find trustworthy scholarship information.`,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <Breadcrumbs items={[{ label: 'About' }]} />
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-700 mb-6">About {site.name}</h1>
      <div className="prose prose-lg max-w-none text-ink-600">
        <p>
          {site.name} was built for one reason: international students deserve a single, trustworthy place to
          research scholarships — without wading through outdated forum posts, expired links, or vague "guaranteed
          scholarship" spam.
        </p>
        <p>
          We combine structured, verified scholarship data with in-depth country guides and an AI-powered matching
          tool, so you can move from "where do I even start" to a shortlist of scholarships worth your time in
          minutes.
        </p>
        <h2>What we do</h2>
        <ul>
          <li>Maintain a structured database of government, university, and international scholarships</li>
          <li>Publish detailed, plain-language guides covering eligibility, benefits, and application steps</li>
          <li>Link directly to official scholarship and university sources wherever possible</li>
          <li>Offer a free AI-assisted tool to match your profile against our scholarship database</li>
        </ul>
        <h2>What we're not</h2>
        <p>
          We are not a government agency, a university, or a scholarship provider. We don't guarantee admission or
          funding, and we never charge for scholarship applications. Always confirm final details on the official
          scholarship or university website before applying — see our <a href="/disclaimer">disclaimer</a> for more.
        </p>
        <h2>Get in touch</h2>
        <p>
          Have a correction, a scholarship to suggest, or feedback on a guide? Visit our <a href="/contact">contact page</a> — we read every message.
        </p>
      </div>
    </div>
  );
}
