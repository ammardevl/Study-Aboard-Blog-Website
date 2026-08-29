import Link from 'next/link';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import PassportStamp from './PassportStamp';

export default function ScholarshipCard({ s }) {
  return (
    <Link
      href={`/scholarships/${s.slug}`}
      className="group relative flex flex-col rounded-2xl border border-ink-100 bg-white p-6 hover:border-ink-800 hover:shadow-xl hover:shadow-ink-100/60 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4 gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 bg-ink-50 px-2.5 py-1 rounded-full">
          {s.country}
        </span>
        {s.fundingType === 'Full' && (
          <PassportStamp label="Full funding" className="text-[10px] px-2.5 py-1" />
        )}
      </div>
      <h3 className="font-display text-lg font-bold text-ink-800 mb-2 leading-snug">
        {s.name}
      </h3>
      <p className="text-sm text-ink-500 leading-relaxed mb-5 line-clamp-3">{s.description}</p>
      <div className="mt-auto flex items-center justify-between pt-4 border-t border-ink-50">
        <div className="flex flex-wrap gap-1.5">
          {s.level.map((l) => (
            <span key={l} className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-600 bg-ink-50 px-2 py-1 rounded-md">
              <GraduationCap className="w-3 h-3" />
              {l}
            </span>
          ))}
        </div>
        <ArrowUpRight className="w-4 h-4 text-ink-300 group-hover:text-ink-800 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
      </div>
    </Link>
  );
}
