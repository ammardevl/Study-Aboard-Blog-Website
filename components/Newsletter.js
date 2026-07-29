'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.includes('@')) {
      setStatus('error');
      return;
    }
    // TODO: wire this up to your email provider (Mailchimp, ConvertKit, etc.)
    setStatus('success');
    setEmail('');
  }

  return (
    <section className="bg-ink-700 rounded-3xl px-6 py-12 sm:px-12 sm:py-16 text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,white,transparent_35%),radial-gradient(circle_at_80%_60%,white,transparent_35%)]" />
      <div className="relative">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-3">
          Never miss a scholarship deadline
        </h2>
        <p className="text-ink-100 max-w-lg mx-auto mb-8">
          Get new scholarship guides, deadline reminders, and application tips delivered to your inbox monthly.
        </p>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 rounded-full px-5 py-3 text-ink-700 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-gold-500"
          />
          <button
            type="submit"
            className="rounded-full bg-gold-500 hover:bg-gold-600 text-ink-900 font-semibold px-6 py-3 transition-colors"
          >
            Subscribe
          </button>
        </form>
        {status === 'success' && (
          <p className="text-gold-300 text-sm mt-3">Thanks — please check your inbox to confirm.</p>
        )}
        {status === 'error' && (
          <p className="text-red-300 text-sm mt-3">Please enter a valid email address.</p>
        )}
      </div>
    </section>
  );
}
