'use client';

import { useEffect, useState } from 'react';

const KEY = 'sp_favorites';

export function getFavorites() {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

function setFavorites(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event('sp_favorites_changed'));
}

export default function FavoriteButton({ slug, className = '' }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(getFavorites().includes(slug));
    const handler = () => setSaved(getFavorites().includes(slug));
    window.addEventListener('sp_favorites_changed', handler);
    return () => window.removeEventListener('sp_favorites_changed', handler);
  }, [slug]);

  function toggle() {
    const current = getFavorites();
    const next = current.includes(slug)
      ? current.filter((s) => s !== slug)
      : [...current, slug];
    setFavorites(next);
    setSaved(next.includes(slug));
  }

  return (
    <button
      onClick={toggle}
      aria-pressed={saved}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
        saved
          ? 'bg-gold-500 border-gold-500 text-ink-900'
          : 'bg-white border-ink-200 text-ink-700 hover:border-gold-400'
      } ${className}`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
        <path d="M12 21s-6.5-4.35-9.3-8.3C1 10 1.5 6.5 4.5 5a5 5 0 016.5 1.5A5 5 0 0117.5 5c3 1.5 3.5 5 1.8 7.7C18.5 16.65 12 21 12 21z" strokeLinejoin="round" />
      </svg>
      {saved ? 'Saved' : 'Save'}
    </button>
  );
}
