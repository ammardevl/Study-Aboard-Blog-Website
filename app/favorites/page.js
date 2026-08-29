'use client';

import { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';
import { getAllScholarships } from '@/lib/scholarships';
import { getFavorites } from '@/components/FavoriteButton';
import ScholarshipCard from '@/components/ScholarshipCard';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function FavoritesPage() {
  const [slugs, setSlugs] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setSlugs(getFavorites());
    const handler = () => setSlugs(getFavorites());
    window.addEventListener('sp_favorites_changed', handler);
    return () => window.removeEventListener('sp_favorites_changed', handler);
  }, []);

  const all = getAllScholarships();
  const favorites = all.filter((s) => slugs.includes(s.slug));

  return (
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-14">
      <Breadcrumbs items={[{ label: 'Saved Scholarships' }]} />
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-800 tracking-tight mb-4">Saved scholarships</h1>
      <p className="text-lg text-ink-500 max-w-2xl mb-12 leading-relaxed">
        Scholarships you&apos;ve saved on this device. Saved items are stored locally in your browser.
      </p>
      {!mounted ? null : favorites.length === 0 ? (
        <div className="text-center border border-dashed border-ink-200 rounded-2xl p-14">
          <Bookmark className="w-8 h-8 text-ink-300 mx-auto mb-4" strokeWidth={1.5} />
          <p className="text-ink-500">
            You haven&apos;t saved any scholarships yet. Browse the{' '}
            <a href="/scholarships" className="text-ink-800 font-semibold">scholarship database</a> and tap
            &ldquo;Save&rdquo; on any listing.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((s) => (
            <ScholarshipCard key={s.id} s={s} />
          ))}
        </div>
      )}
    </div>
  );
}
