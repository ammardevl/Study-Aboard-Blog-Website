import scholarships from '@/data/scholarships.json';
import countries from '@/data/countries.json';

export function getAllScholarships() {
  return scholarships;
}

export function getScholarshipBySlug(slug) {
  return scholarships.find((s) => s.slug === slug) || null;
}

export function getScholarshipsByCountrySlug(countrySlug) {
  return scholarships.filter((s) => s.countrySlug === countrySlug);
}

export function getPopularScholarships(limit = 6) {
  return scholarships.filter((s) => s.popular).slice(0, limit);
}

export function getRecentScholarships(limit = 6) {
  return [...scholarships]
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
    .slice(0, limit);
}

export function getRelatedScholarships(current, limit = 3) {
  return scholarships
    .filter(
      (s) =>
        s.id !== current.id &&
        (s.countrySlug === current.countrySlug ||
          s.level.some((l) => current.level.includes(l)))
    )
    .slice(0, limit);
}

export function getAllCountries() {
  return countries;
}

export function getCountryBySlug(slug) {
  return countries.find((c) => c.slug === slug) || null;
}

export function filterScholarships(all, filters) {
  const { country, level, fundingType, query } = filters;
  return all.filter((s) => {
    if (country && country !== 'all' && s.countrySlug !== country) return false;
    if (level && level !== 'all' && !s.level.includes(level)) return false;
    if (fundingType && fundingType !== 'all' && s.fundingType !== fundingType)
      return false;
    if (query) {
      const q = query.toLowerCase();
      const haystack = `${s.name} ${s.country} ${s.provider} ${s.description}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}
