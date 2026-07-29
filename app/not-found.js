import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <p className="text-6xl mb-6">🧭</p>
      <h1 className="font-display text-3xl font-semibold text-ink-700 mb-3">Page not found</h1>
      <p className="text-ash mb-8">The page you're looking for doesn't exist or may have moved.</p>
      <Link href="/" className="inline-flex items-center rounded-full bg-ink-700 hover:bg-gold-600 text-white font-semibold px-6 py-3 transition-colors">
        Back to home
      </Link>
    </div>
  );
}
