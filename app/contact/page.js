'use client';

import { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { site } from '@/lib/site';

const fieldClass =
  'w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brass-400 focus:border-transparent';

export default function ContactPage() {
  const [status, setStatus] = useState('idle');

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: wire this up to your email service or form backend (e.g. Formspree, Resend)
    setStatus('success');
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-16">
      <Breadcrumbs items={[{ label: 'Contact' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-4">Contact us</h1>
      <p className="text-lg text-ink-500 mb-10 leading-relaxed">
        Questions, corrections, or scholarship suggestions? Send a message, or reach us directly at{' '}
        <a href={`mailto:${site.email}`} className="text-ink-800 font-semibold inline-flex items-center gap-1">
          <Mail className="w-4 h-4" />
          {site.email}
        </a>.
      </p>

      {status === 'success' ? (
        <div className="bg-brass-50 border border-brass-200 rounded-2xl p-6 text-ink-800 inline-flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-brass-600 shrink-0" />
          Thanks for reaching out, we&apos;ll get back to you soon.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 bg-white border border-ink-100 rounded-2xl p-6 sm:p-8">
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1.5">Name</label>
            <input required type="text" className={fieldClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1.5">Email</label>
            <input required type="email" className={fieldClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1.5">Message</label>
            <textarea required rows={5} className={fieldClass} />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-ink-800 hover:bg-brass-500 text-white font-semibold py-3.5 transition-colors"
          >
            Send message
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}
