// Maps a country slug to an available photo in /public. Falls back to a
// generic destination photo when a dedicated image hasn't been added yet
// (for example, Canada currently has no source photo in /public).
const COUNTRY_IMAGES = {
  'united-states': '/usa.jpg',
  'united-kingdom': '/uk.jpg',
  germany: '/germany.jpg',
  europe: '/europe.jpg',
  china: '/china.jpg',
  'south-korea': '/southkorea.jpg',
  japan: '/japan.jpg',
  australia: '/australia.jpg',
  'new-zealand': '/newzealand.jpg',
  switzerland: '/switzerland.jpg',
};

export function countryImage(slug) {
  return COUNTRY_IMAGES[slug] || '/global.jpg';
}
