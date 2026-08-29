'use client';

import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import ScholarshipCard from './ScholarshipCard';
import { filterScholarships } from '@/lib/scholarships';

const selectClass =
  'rounded-xl border border-ink-100 bg-white px-4 py-2.5 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-brass-400 focus:border-transparent';

export default function SearchFilters({ scholarships, countries }) {
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('all');
  const [level, setLevel] = useState('all');
  const [fundingType, setFundingType] = useState('all');

  const results = useMemo(
    () => filterScholarships(scholarships, { query, country, level, fundingType }),
    [scholarships, query, country, level, fundingType]
  );

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-3 mb-8 bg-white border border-ink-100 rounded-2xl p-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
          <input
            type="text"
            placeholder="Search scholarships..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-ink-100 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brass-400 focus:border-transparent"
          />
        </div>
        <select value={country} onChange={(e) => setCountry(e.target.value)} className={selectClass}>
          <option value="all">All destinations</option>
          {countries.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
        <select value={level} onChange={(e) => setLevel(e.target.value)} className={selectClass}>
          <option value="all">All degree levels</option>
          <option value="Bachelor">Bachelor</option>
          <option value="Master">Master</option>
          <option value="PhD">PhD</option>
        </select>
        <select value={fundingType} onChange={(e) => setFundingType(e.target.value)} className={selectClass}>
          <option value="all">All funding types</option>
          <option value="Full">Fully funded</option>
          <option value="Partial">Partial funding</option>
        </select>
      </div>

      <p className="text-sm text-ink-500 mb-4 inline-flex items-center gap-1.5">
        <SlidersHorizontal className="w-3.5 h-3.5" />
        {results.length} scholarship{results.length !== 1 ? 's' : ''} found
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((s) => (
          <ScholarshipCard key={s.id} s={s} />
        ))}
      </div>
      {results.length === 0 && (
        <p className="text-center text-ink-500 py-16">No scholarships match your filters. Try broadening your search.</p>
      )}
    </div>
  );
}
