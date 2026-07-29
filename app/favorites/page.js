'use client';

import { useEffect, useState } from 'react';
import { getAllScholarships } from '@/lib/scholarships';
import { getFavorites } from '@/components/FavoriteButton';
import ScholarshipCard from '@/components/ScholarshipCard';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function FavoritesPage() {
  const [slugs, setSlugs] = useState([]);

  useEffect(() => {
    setSlugs(getFavorites());
    const handler = () => setSlugs(getFavorites());
    window.addEventListener('sp_favorites_changed', handler);
    return () => window.removeEventListener('sp_favorites_changed', handler);
  }, []);

  const all = getAllScholarships();
  const favorites = all.filter((s) => slugs.includes(s.slug));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Breadcrumbs items={[{ label: 'Saved Scholarships' }]} />
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-700 mb-3">Saved Scholarships</h1>
      <p className="text-ash max-w-2xl mb-10">
        Scholarships you've saved on this device. Saved items are stored locally in your browser.
      </p>
      {favorites.length === 0 ? (
        <p className="text-ash border border-dashed border-ink-200 rounded-2xl p-12 text-center">
          You haven't saved any scholarships yet. Browse the <a href="/scholarships" className="text-gold-700 font-semibold">scholarship database</a> and click "Save" on any listing.
        </p>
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
