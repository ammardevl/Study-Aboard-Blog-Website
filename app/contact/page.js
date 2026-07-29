'use client';

import { useState } from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { site } from '@/lib/site';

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
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-700 mb-3">Contact Us</h1>
      <p className="text-ash mb-10">
        Questions, corrections, or scholarship suggestions? Send us a message, or reach us directly at{' '}
        <a href={`mailto:${site.email}`} className="text-gold-700 font-semibold">{site.email}</a>.
      </p>

      {status === 'success' ? (
        <div className="bg-gold-50 border border-gold-200 rounded-2xl p-6 text-ink-700">
          Thanks for reaching out — we'll get back to you soon.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 bg-white border border-ink-100 rounded-2xl p-6 sm:p-8">
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1.5">Name</label>
            <input required type="text" className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1.5">Email</label>
            <input required type="email" className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1.5">Message</label>
            <textarea required rows={5} className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400" />
          </div>
          <button type="submit" className="w-full rounded-full bg-ink-700 hover:bg-gold-600 text-white font-semibold py-3 transition-colors">
            Send message
          </button>
        </form>
      )}
    </div>
  );
}
