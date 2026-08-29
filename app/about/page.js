import { ShieldCheck, BookOpen, Sparkles, Link2, Mail } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { site } from '@/lib/site';

export const metadata = {
  title: 'About Us',
  description: `Learn about ${site.name} and our mission to help international students find trustworthy scholarship information.`,
  alternates: { canonical: '/about' },
};

const pillars = [
  { icon: ShieldCheck, text: 'Maintain a structured database of government, university, and international scholarships' },
  { icon: BookOpen, text: 'Publish detailed, plain-language guides covering eligibility, benefits, and application steps' },
  { icon: Link2, text: 'Link directly to official scholarship and university sources wherever possible' },
  { icon: Sparkles, text: 'Offer a free AI-assisted tool to match your profile against our scholarship database' },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <Breadcrumbs items={[{ label: 'About' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-8">About {site.name}</h1>
      <div className="prose prose-lg max-w-none">
        <p>
          {site.name} exists for one reason: international students deserve a single, trustworthy place to
          research scholarships, without wading through outdated forum posts, expired links, or vague
          &ldquo;guaranteed scholarship&rdquo; spam.
        </p>
        <p>
          We combine structured, verified scholarship data with in-depth country guides and an AI-powered
          matching tool, so you can move from &ldquo;where do I even start&rdquo; to a shortlist worth your time in minutes.
        </p>
      </div>

      <h2 className="font-display text-2xl font-bold text-ink-800 mt-12 mb-6">What we do</h2>
      <ul className="space-y-4">
        {pillars.map(({ icon: Icon, text }) => (
          <li key={text} className="flex gap-3.5 items-start">
            <span className="w-9 h-9 rounded-lg bg-ink-800 flex items-center justify-center shrink-0">
              <Icon className="w-[18px] h-[18px] text-brass-400" strokeWidth={1.75} />
            </span>
            <p className="text-ink-600 leading-relaxed pt-1.5">{text}</p>
          </li>
        ))}
      </ul>

      <div className="prose prose-lg max-w-none mt-10">
        <h2>What we&apos;re not</h2>
        <p>
          We are not a government agency, a university, or a scholarship provider. We don&apos;t guarantee
          admission or funding, and we never charge for scholarship applications. Always confirm final details
          on the official scholarship or university website before applying, see our <a href="/disclaimer">disclaimer</a> for more.
        </p>
        <h2>Get in touch</h2>
        <p>
          Have a correction, a scholarship to suggest, or feedback on a guide? Visit our <a href="/contact">contact page</a>, we read every message.
        </p>
      </div>
    </div>
  );
}
