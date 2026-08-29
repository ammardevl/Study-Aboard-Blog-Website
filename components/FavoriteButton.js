'use client';

import { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';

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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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
      suppressHydrationWarning
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
        mounted && saved
          ? 'bg-ink-800 border-ink-800 text-paper'
          : 'bg-white border-ink-200 text-ink-700 hover:border-brass-400'
      } ${className}`}
    >
      <Bookmark className="w-4 h-4" fill={mounted && saved ? 'currentColor' : 'none'} strokeWidth={2} />
      {mounted && saved ? 'Saved' : 'Save'}
    </button>
  );
}
