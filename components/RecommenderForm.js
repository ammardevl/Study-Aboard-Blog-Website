'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Circle, Sparkles } from 'lucide-react';
import { recommendScholarships } from '@/lib/recommend';

const fieldOptions = [
  'Any', 'Engineering', 'Computer Science', 'Business', 'Medicine', 'Public Health',
  'Law', 'Social Sciences', 'Education', 'Arts & Humanities', 'Environmental Science',
  'Agriculture', 'Peace & Conflict Studies', 'International Relations',
];

const fieldClass =
  'w-full rounded-xl border border-ink-100 px-4 py-2.5 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-brass-400 focus:border-transparent';
const labelClass = 'block text-sm font-medium text-ink-700 mb-1.5';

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
      <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white border border-ink-100 rounded-2xl p-6 sm:p-8 space-y-5 h-fit lg:sticky lg:top-24">
        <div>
          <label className={labelClass}>Current education level</label>
          <select
            required
            value={profile.educationLevel}
            onChange={(e) => update('educationLevel', e.target.value)}
            className={fieldClass}
          >
            <option value="">Select...</option>
            <option value="High School">High school</option>
            <option value="Bachelor">Bachelor&apos;s degree</option>
            <option value="Master">Master&apos;s degree</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Country of residence</label>
          <input
            type="text"
            placeholder="e.g. Pakistan"
            value={profile.residence}
            onChange={(e) => update('residence', e.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label className={labelClass}>Desired study destination</label>
          <select
            value={profile.destination}
            onChange={(e) => update('destination', e.target.value)}
            className={fieldClass}
          >
            <option value="any">No preference, open to any</option>
            {countries.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Target degree level</label>
          <select
            value={profile.degreeLevel}
            onChange={(e) => update('degreeLevel', e.target.value)}
            className={fieldClass}
          >
            <option value="Bachelor">Bachelor</option>
            <option value="Master">Master</option>
            <option value="PhD">PhD</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Field of study</label>
          <select
            value={profile.field}
            onChange={(e) => update('field', e.target.value)}
            className={fieldClass}
          >
            {fieldOptions.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>GPA / grade</label>
            <input
              type="number"
              step="0.01"
              placeholder="3.5"
              value={profile.gpa}
              onChange={(e) => update('gpa', e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>Scale</label>
            <select
              value={profile.gpaScale}
              onChange={(e) => update('gpaScale', e.target.value)}
              className={fieldClass}
            >
              <option value="4">out of 4.0</option>
              <option value="10">out of 10</option>
              <option value="100">Percentage</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>English proficiency</label>
          <select
            value={profile.english}
            onChange={(e) => update('english', e.target.value)}
            className={fieldClass}
          >
            <option value="yes">I already meet typical requirements (IELTS/TOEFL)</option>
            <option value="planning">Planning to take a test soon</option>
            <option value="no">Not yet started</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Budget</label>
          <select
            value={profile.budget}
            onChange={(e) => update('budget', e.target.value)}
            className={fieldClass}
          >
            <option value="need-full">I need full funding</option>
            <option value="partial-ok">Partial funding is okay</option>
            <option value="flexible">I can self-fund part of my studies</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Years of work experience</label>
          <input
            type="number"
            min="0"
            value={profile.workExperience}
            onChange={(e) => update('workExperience', e.target.value)}
            className={fieldClass}
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-ink-800 hover:bg-brass-500 text-white font-semibold py-3.5 transition-colors"
        >
          <Sparkles className="w-4 h-4" />
          Find my scholarships
        </button>
      </form>

      <div className="lg:col-span-3">
        {!results && (
          <div className="h-full flex items-center justify-center text-center text-ink-500 border border-dashed border-ink-200 rounded-2xl p-12">
            <p>Fill in your profile and we&apos;ll score and rank scholarships from our database, explaining exactly why each one fits (or doesn&apos;t) your situation.</p>
          </div>
        )}
        {results && results.length === 0 && (
          <div className="text-center text-ink-500 border border-dashed border-ink-200 rounded-2xl p-12">
            <p>No strong matches found in our current database for this profile. Try adjusting your destination or budget preferences.</p>
          </div>
        )}
        {results && results.length > 0 && (
          <div className="space-y-5">
            {results.map(({ scholarship, score, reasons, cautions }) => (
              <div key={scholarship.id} className="bg-white border border-ink-100 rounded-2xl p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">{scholarship.country}</span>
                    <h3 className="font-display text-lg font-bold text-ink-800">
                      <Link href={`/scholarships/${scholarship.slug}`} className="hover:text-brass-600 transition-colors">
                        {scholarship.name}
                      </Link>
                    </h3>
                  </div>
                  <div className="shrink-0 text-center">
                    <div className="w-14 h-14 rounded-full border-4 border-brass-400 flex items-center justify-center font-display font-bold text-ink-800">
                      {score}%
                    </div>
                    <span className="text-[10px] text-ink-400">match</span>
                  </div>
                </div>
                {reasons.length > 0 && (
                  <ul className="space-y-1.5 mb-2">
                    {reasons.map((r, i) => (
                      <li key={i} className="text-sm text-ink-600 flex gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brass-500 shrink-0 mt-0.5" />
                        {r}
                      </li>
                    ))}
                  </ul>
                )}
                {cautions.length > 0 && (
                  <ul className="space-y-1.5">
                    {cautions.map((c, i) => (
                      <li key={i} className="text-sm text-ink-500 flex gap-2">
                        <Circle className="w-2 h-2 text-ink-300 shrink-0 mt-1.5" fill="currentColor" />
                        {c}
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
