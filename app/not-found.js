import Link from 'next/link';
import { Compass, ArrowRight, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-32 sm:py-40 text-center">
      <div className="w-16 h-16 rounded-2xl bg-ink-800 flex items-center justify-center mx-auto mb-8">
        <Compass className="w-7 h-7 text-paper" strokeWidth={1.75} />
      </div>
      <p className="font-display text-sm font-semibold uppercase tracking-widest text-brass-600 mb-3">
        404 error
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 mb-4 tracking-tight">
        You&apos;ve wandered off the map
      </h1>
      <p className="text-ink-500 mb-10 text-lg leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you back on course.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-800 hover:bg-brass-500 text-white font-semibold px-7 py-3.5 transition-colors"
        >
          Back to home
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/scholarships"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-200 hover:border-ink-800 text-ink-800 font-semibold px-7 py-3.5 transition-colors"
        >
          <Search className="w-4 h-4" />
          Browse scholarships
        </Link>
      </div>
    </div>
  );
}
