import GithubSlugger from 'github-slugger';

// Extracts H2 headings from raw markdown and generates the same ids that
// rehype-slug assigns when rendering, so in-page anchor links resolve
// correctly.
export function extractHeadings(markdown) {
  const slugger = new GithubSlugger();
  const lines = markdown.split('\n');
  const headings = [];
  for (const line of lines) {
    const match = /^##\s+(.*)/.exec(line.trim());
    if (match) {
      const text = match[1].replace(/[*_`]/g, '').trim();
      headings.push({ text, id: slugger.slug(text) });
    }
  }
  return headings;
}
