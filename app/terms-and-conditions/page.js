import Breadcrumbs from '@/components/Breadcrumbs';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Terms & Conditions',
  description: `Terms and Conditions for using ${site.name}.`,
  alternates: { canonical: '/terms-and-conditions' },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-3">Terms & Conditions</h1>
      <p className="text-sm text-ink-500 mb-10">Last updated: [DATE, update before publishing]</p>
      <div className="prose prose-lg max-w-none">
        <p>
          By accessing and using {site.name} (&ldquo;the Site&rdquo;), you agree to the following terms. This is a starter
          template; please have it reviewed by a qualified professional before publishing.
        </p>
        <h2>Use of content</h2>
        <p>
          Content on this Site, including scholarship guides and the AI recommendation tool, is provided for
          general informational purposes only and does not constitute professional admissions, immigration, visa,
          financial, or legal advice.
        </p>
        <h2>No guarantee of outcomes</h2>
        <p>
          We do not guarantee admission, scholarship award, or visa approval for any user. Scholarship details,
          including deadlines, eligibility, and funding amounts, may change without notice; always verify current
          information on the official scholarship or university website before relying on it or applying.
        </p>
        <h2>AI recommendation tool</h2>
        <p>
          Our AI/rule-based scholarship matching tool provides suggestions based on the information you enter and a
          scoring model applied to our internal database. It is a decision-support tool, not a guarantee of
          eligibility or acceptance.
        </p>
        <h2>Intellectual property</h2>
        <p>
          Unless otherwise noted, content on this Site is owned by {site.name} and may not be reproduced without
          permission, except for personal, non-commercial use.
        </p>
        <h2>Limitation of liability</h2>
        <p>
          {site.name} is not liable for any loss or damage arising from your use of, or reliance on, information
          provided on this Site.
        </p>
        <h2>Changes to these terms</h2>
        <p>We may update these Terms from time to time. Continued use of the Site after changes constitutes acceptance of the revised Terms.</p>
        <h2>Contact</h2>
        <p>Questions? Contact us at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    </div>
  );
}
