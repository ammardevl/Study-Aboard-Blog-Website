'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { getAllScholarships } from '@/lib/scholarships';
import Breadcrumbs from '@/components/Breadcrumbs';

const rows = [
  ['Country', (s) => s.country],
  ['Provider', (s) => s.provider],
  ['Degree Level', (s) => s.level.join(', ')],
  ['Funding Type', (s) => s.fundingType],
  ['Coverage', (s) => s.coverage.join(', ')],
  ['Min. GPA', (s) => `${s.minGPA}/4.0`],
  ['English Test', (s) => s.englishTest],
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
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Compare' }]} />
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-700 mb-3">Compare Scholarships</h1>
      <p className="text-ash max-w-2xl mb-8">Select up to three scholarships to compare side by side.</p>

      <div className="mb-10">
        <select
          onChange={(e) => e.target.value && toggle(e.target.value)}
          value=""
          className="rounded-xl border border-ink-100 px-4 py-2.5 text-sm w-full sm:w-80 focus:outline-none focus:ring-2 focus:ring-gold-400"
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
        <p className="text-ash border border-dashed border-ink-200 rounded-2xl p-12 text-center">
          Choose scholarships above to start comparing.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="text-left p-4 bg-ink-50 rounded-tl-xl w-40">&nbsp;</th>
                {chosen.map((s) => (
                  <th key={s.slug} className="text-left p-4 bg-ink-50 min-w-[220px]">
                    <Link href={`/scholarships/${s.slug}`} className="font-display font-semibold text-ink-700 hover:text-gold-700">
                      {s.name}
                    </Link>
                    <button
                      onClick={() => toggle(s.slug)}
                      className="block text-xs text-ash hover:text-red-500 mt-1"
                    >
                      Remove
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, getValue]) => (
                <tr key={label} className="border-b border-ink-100">
                  <td className="p-4 font-medium text-ink-700 align-top">{label}</td>
                  {chosen.map((s) => (
                    <td key={s.slug} className="p-4 text-ink-600 align-top">{getValue(s)}</td>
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
