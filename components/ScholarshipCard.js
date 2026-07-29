import Link from 'next/link';
import PassportStamp from './PassportStamp';

export default function ScholarshipCard({ s }) {
  return (
    <Link
      href={`/scholarships/${s.slug}`}
      className="group relative flex flex-col rounded-2xl border border-ink-100 bg-white p-6 hover:border-gold-400 hover:shadow-lg hover:shadow-gold-100 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-gold-700 bg-gold-50 px-2.5 py-1 rounded-full">
          {s.country}
        </span>
        {s.fundingType === 'Full' && (
          <PassportStamp label="Full Funding" className="text-[9px] px-2 py-1 border" />
        )}
      </div>
      <h3 className="font-display text-lg font-semibold text-ink-700 mb-2 group-hover:text-gold-700 transition-colors">
        {s.name}
      </h3>
      <p className="text-sm text-ash leading-relaxed mb-4 line-clamp-3">{s.description}</p>
      <div className="mt-auto flex flex-wrap gap-2 text-xs text-ink-500">
        {s.level.map((l) => (
          <span key={l} className="bg-ink-50 px-2 py-1 rounded-md">{l}</span>
        ))}
      </div>
    </Link>
  );
}
