import Breadcrumbs from '@/components/Breadcrumbs';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${site.name}.`,
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-3">Privacy Policy</h1>
      <p className="text-sm text-ink-500 mb-10">Last updated: [DATE, update before publishing]</p>
      <div className="prose prose-lg max-w-none">
        <p>
          This Privacy Policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, and protects information when
          you use our website. This is a starter template; please review it with a qualified professional before
          publishing, particularly if you plan to run advertising (e.g. Google AdSense) or collect user accounts.
        </p>
        <h2>Information we collect</h2>
        <ul>
          <li><strong>Newsletter signups:</strong> your email address, if you subscribe voluntarily.</li>
          <li><strong>Contact form submissions:</strong> your name, email, and message content.</li>
          <li><strong>Usage data:</strong> standard analytics data such as pages visited, browser type, and device type.</li>
          <li><strong>Locally stored data:</strong> your &ldquo;saved scholarships&rdquo; list, stored only in your browser&apos;s local storage, never sent to our servers.</li>
        </ul>
        <h2>Cookies and advertising</h2>
        <p>
          [TODO: If you enable Google AdSense or another ad network, disclose here that third-party vendors,
          including Google, use cookies to serve ads based on prior visits, and link to Google&apos;s advertising
          policies and any opt-out mechanisms you support.]
        </p>
        <h2>How we use information</h2>
        <p>
          We use collected information to operate the website, respond to inquiries, send newsletter updates (only
          to subscribers who opt in), and improve our content based on aggregate usage patterns.
        </p>
        <h2>Third-party links</h2>
        <p>
          Our site links to official scholarship and university websites. We are not responsible for the privacy
          practices of these third-party sites.
        </p>
        <h2>Your choices</h2>
        <p>
          You can unsubscribe from our newsletter at any time via the link in any email. You can clear your saved
          scholarships by clearing your browser&apos;s local storage for this site.
        </p>
        <h2>Contact</h2>
        <p>Questions about this policy? Contact us at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    </div>
  );
}
