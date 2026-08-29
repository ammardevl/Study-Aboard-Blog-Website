'use client';

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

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
    <section className="bg-ink-800 rounded-3xl px-6 py-14 sm:px-16 sm:py-20 text-center">
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
        Never miss a scholarship deadline
      </h2>
      <p className="text-ink-300 max-w-lg mx-auto mb-9">
        New guides, deadline reminders, and application tips, sent to your inbox once a month. No noise, no spam.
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
          className="flex-1 rounded-full px-5 py-3.5 text-ink-800 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brass-400"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brass-500 hover:bg-brass-400 text-ink-900 font-semibold px-6 py-3.5 transition-colors"
        >
          Subscribe
          <Send className="w-4 h-4" />
        </button>
      </form>
      {status === 'success' && (
        <p className="text-brass-300 text-sm mt-4 inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" />
          Thanks, please check your inbox to confirm.
        </p>
      )}
      {status === 'error' && (
        <p className="text-red-300 text-sm mt-4 inline-flex items-center gap-1.5">
          <AlertCircle className="w-4 h-4" />
          Please enter a valid email address.
        </p>
      )}
    </section>
  );
}
