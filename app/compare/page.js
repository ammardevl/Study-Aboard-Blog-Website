'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { X, Plus } from 'lucide-react';
import { getAllScholarships } from '@/lib/scholarships';
import Breadcrumbs from '@/components/Breadcrumbs';

const rows = [
  ['Country', (s) => s.country],
  ['Provider', (s) => s.provider],
  ['Degree level', (s) => s.level.join(', ')],
  ['Funding type', (s) => s.fundingType],
  ['Coverage', (s) => s.coverage.join(', ')],
  ['Min. GPA', (s) => `${s.minGPA}/4.0`],
  ['English test', (s) => s.englishTest],
  ['Deadline', (s) => s.deadline],
];

export default function ComparePage() {
  const all = useMemo(() => getAllScholarships(), []);
  const [selected, setSelected] = useState([]);

  function toggle(slug) {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length < 3 ? [...prev, slug] : prev
    );
  }

  const chosen = all.filter((s) => selected.includes(s.slug));

  return (
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-14">
      <Breadcrumbs items={[{ label: 'Compare' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-4">Compare scholarships</h1>
      <p className="text-lg text-ink-500 max-w-2xl mb-8 leading-relaxed">Select up to three scholarships to compare side by side.</p>

      <div className="mb-10 relative w-full sm:w-96">
        <Plus className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400 pointer-events-none" />
        <select
          onChange={(e) => e.target.value && toggle(e.target.value)}
          value=""
          className="w-full rounded-xl border border-ink-100 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brass-400 focus:border-transparent bg-white"
        >
          <option value="">Add a scholarship to compare...</option>
          {all.map((s) => (
            <option key={s.slug} value={s.slug} disabled={selected.includes(s.slug)}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {chosen.length === 0 ? (
        <p className="text-ink-500 border border-dashed border-ink-200 rounded-2xl p-14 text-center">
          Choose scholarships above to start comparing.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-ink-100">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="text-left p-4 bg-ink-50 w-40">&nbsp;</th>
                {chosen.map((s) => (
                  <th key={s.slug} className="text-left p-4 bg-ink-50 min-w-[220px] align-top">
                    <Link href={`/scholarships/${s.slug}`} className="font-display font-bold text-ink-800 hover:text-brass-600 transition-colors">
                      {s.name}
                    </Link>
                    <button
                      onClick={() => toggle(s.slug)}
                      className="flex items-center gap-1 text-xs text-ink-400 hover:text-red-500 mt-1.5 transition-colors"
                    >
                      <X className="w-3 h-3" />
                      Remove
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, getValue]) => (
                <tr key={label} className="border-t border-ink-100">
                  <td className="p-4 font-medium text-ink-800 align-top bg-white">{label}</td>
                  {chosen.map((s) => (
                    <td key={s.slug} className="p-4 text-ink-600 align-top bg-white">{getValue(s)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
