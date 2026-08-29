import Breadcrumbs from '@/components/Breadcrumbs';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Disclaimer',
  description: `Disclaimer for ${site.name} regarding scholarship and study abroad information.`,
  alternates: { canonical: '/disclaimer' },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <Breadcrumbs items={[{ label: 'Disclaimer' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-8">Disclaimer</h1>
      <div className="prose prose-lg max-w-none">
        <p>
          {site.name} is an independent informational resource. We are <strong>not affiliated with, endorsed by,
          or officially connected to</strong> any government, embassy, university, or scholarship-granting body
          mentioned on this Site, unless explicitly stated otherwise.
        </p>
        <h2>Accuracy of information</h2>
        <p>
          We make reasonable efforts to keep scholarship details, including eligibility, deadlines, benefits, and
          application steps, accurate and current. However, scholarship programmes change their requirements and
          deadlines frequently and without notice. <strong>Always verify details on the official scholarship or
          university website</strong> (linked from each scholarship page) before making any decisions or
          submitting an application.
        </p>
        <h2>Not financial, legal, or immigration advice</h2>
        <p>
          Nothing on this Site constitutes financial, legal, immigration, or visa advice. For guidance specific to
          your situation, consult a licensed immigration adviser, your target university&apos;s international office,
          or the relevant embassy.
        </p>
        <h2>AI recommendation tool</h2>
        <p>
          Our scholarship matching tool uses a rule-based scoring system applied to the information you provide and
          our internal scholarship database. Results are suggestions only, not guarantees of eligibility, admission,
          or funding.
        </p>
        <h2>External links</h2>
        <p>
          This Site links to official third-party scholarship and university websites. We do not control, and are
          not responsible for, the content or availability of external sites.
        </p>
        <h2>No fees for applications</h2>
        <p>
          We never charge users to apply for any scholarship listed on this Site. Be cautious of any third party
          claiming to charge a fee for a &ldquo;guaranteed&rdquo; scholarship placement.
        </p>
      </div>
    </div>
  );
}
