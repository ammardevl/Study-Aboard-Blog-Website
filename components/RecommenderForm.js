'use client';

import { useState } from 'react';
import Link from 'next/link';
import { recommendScholarships } from '@/lib/recommend';

const fieldOptions = [
  'Any', 'Engineering', 'Computer Science', 'Business', 'Medicine', 'Public Health',
  'Law', 'Social Sciences', 'Education', 'Arts & Humanities', 'Environmental Science',
  'Agriculture', 'Peace & Conflict Studies', 'International Relations',
];

export default function RecommenderForm({ scholarships, countries }) {
  const [profile, setProfile] = useState({
    educationLevel: '',
    residence: '',
    destination: 'any',
    degreeLevel: 'Master',
    field: 'Any',
    gpa: '',
    gpaScale: '4',
    english: 'yes',
    budget: 'need-full',
    workExperience: '0',
  });
  const [results, setResults] = useState(null);

  function update(key, value) {
    setProfile((p) => ({ ...p, [key]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const scored = recommendScholarships(scholarships, profile, 8);
    setResults(scored);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
      <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white border border-ink-100 rounded-2xl p-6 sm:p-8 space-y-5 h-fit">
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">Current education level</label>
          <select
            required
            value={profile.educationLevel}
            onChange={(e) => update('educationLevel', e.target.value)}
            className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
          >
            <option value="">Select...</option>
            <option value="High School">High School</option>
            <option value="Bachelor">Bachelor's Degree</option>
            <option value="Master">Master's Degree</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">Country of residence</label>
          <input
            type="text"
            placeholder="e.g. Pakistan"
            value={profile.residence}
            onChange={(e) => update('residence', e.target.value)}
            className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">Desired study destination</label>
          <select
            value={profile.destination}
            onChange={(e) => update('destination', e.target.value)}
            className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
          >
            <option value="any">No preference / Open to any</option>
            {countries.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">Target degree level</label>
          <select
            value={profile.degreeLevel}
            onChange={(e) => update('degreeLevel', e.target.value)}
            className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
          >
            <option value="Bachelor">Bachelor</option>
            <option value="Master">Master</option>
            <option value="PhD">PhD</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">Field of study</label>
          <select
            value={profile.field}
            onChange={(e) => update('field', e.target.value)}
            className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
          >
            {fieldOptions.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1.5">GPA / Grade</label>
            <input
              type="number"
              step="0.01"
              placeholder="3.5"
              value={profile.gpa}
              onChange={(e) => update('gpa', e.target.value)}
              className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1.5">Scale</label>
            <select
              value={profile.gpaScale}
              onChange={(e) => update('gpaScale', e.target.value)}
              className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
            >
              <option value="4">out of 4.0</option>
              <option value="10">out of 10</option>
              <option value="100">Percentage</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">English proficiency</label>
          <select
            value={profile.english}
            onChange={(e) => update('english', e.target.value)}
            className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
          >
            <option value="yes">I already meet typical requirements (IELTS/TOEFL)</option>
            <option value="planning">Planning to take a test soon</option>
            <option value="no">Not yet started</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">Budget</label>
          <select
            value={profile.budget}
            onChange={(e) => update('budget', e.target.value)}
            className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
          >
            <option value="need-full">I need full funding</option>
            <option value="partial-ok">Partial funding is okay</option>
            <option value="flexible">I can self-fund part of my studies</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">Years of work experience</label>
          <input
            type="number"
            min="0"
            value={profile.workExperience}
            onChange={(e) => update('workExperience', e.target.value)}
            className="w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-ink-700 hover:bg-gold-600 text-white font-semibold py-3 transition-colors"
        >
          Find my scholarships
        </button>
      </form>

      <div className="lg:col-span-3">
        {!results && (
          <div className="h-full flex items-center justify-center text-center text-ash border border-dashed border-ink-200 rounded-2xl p-12">
            <p>Fill in your profile and we'll score and rank scholarships from our database, explaining why each one is — or isn't — a strong match for you.</p>
          </div>
        )}
        {results && results.length === 0 && (
          <div className="text-center text-ash border border-dashed border-ink-200 rounded-2xl p-12">
            <p>No strong matches found in our current database for this profile. Try adjusting your destination or budget preferences.</p>
          </div>
        )}
        {results && results.length > 0 && (
          <div className="space-y-5">
            {results.map(({ scholarship, score, reasons, cautions }) => (
              <div key={scholarship.id} className="bg-white border border-ink-100 rounded-2xl p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-gold-700">{scholarship.country}</span>
                    <h3 className="font-display text-lg font-semibold text-ink-700">
                      <Link href={`/scholarships/${scholarship.slug}`} className="hover:text-gold-700">
                        {scholarship.name}
                      </Link>
                    </h3>
                  </div>
                  <div className="shrink-0 text-center">
                    <div className="w-14 h-14 rounded-full border-4 border-gold-400 flex items-center justify-center font-display font-bold text-ink-700">
                      {score}%
                    </div>
                    <span className="text-[10px] text-ash">match</span>
                  </div>
                </div>
                {reasons.length > 0 && (
                  <ul className="space-y-1 mb-2">
                    {reasons.map((r, i) => (
                      <li key={i} className="text-sm text-ink-600 flex gap-2">
                        <span className="text-gold-600">✓</span>{r}
                      </li>
                    ))}
                  </ul>
                )}
                {cautions.length > 0 && (
                  <ul className="space-y-1">
                    {cautions.map((c, i) => (
                      <li key={i} className="text-sm text-ash flex gap-2">
                        <span className="text-ink-300">•</span>{c}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
