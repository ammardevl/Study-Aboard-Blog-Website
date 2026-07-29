'use client';

import { useMemo, useState } from 'react';
import ScholarshipCard from './ScholarshipCard';
import { filterScholarships } from '@/lib/scholarships';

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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8 bg-white border border-ink-100 rounded-2xl p-4">
        <input
          type="text"
          placeholder="Search scholarships..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
        />
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
        >
          <option value="all">All Destinations</option>
          {countries.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
        >
          <option value="all">All Degree Levels</option>
          <option value="Bachelor">Bachelor</option>
          <option value="Master">Master</option>
          <option value="PhD">PhD</option>
        </select>
        <select
          value={fundingType}
          onChange={(e) => setFundingType(e.target.value)}
          className="rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
        >
          <option value="all">All Funding Types</option>
          <option value="Full">Fully Funded</option>
          <option value="Partial">Partial Funding</option>
        </select>
      </div>

      <p className="text-sm text-ash mb-4">{results.length} scholarship{results.length !== 1 ? 's' : ''} found</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((s) => (
          <ScholarshipCard key={s.id} s={s} />
        ))}
      </div>
      {results.length === 0 && (
        <p className="text-center text-ash py-16">No scholarships match your filters — try broadening your search.</p>
      )}
    </div>
  );
}
