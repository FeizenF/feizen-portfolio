/**
 * Project entries.
 *
 * The first three are real repositories. The rest are placeholders: `github`
 * and `demo` stay `null` until a public destination exists, and the UI hides
 * the action rather than inventing a URL.
 *
 * `stack` holds `brandIcons` keys. Each key renders as its brand mark, so the
 * card shows the languages instead of a text list.
 */
export const projects = [
  {
    id: 'sirad',
    number: '01',
    title: 'SIRAD',
    category: 'Web Application',
    stack: ['react', 'flask', 'mysql'],
    description:
      'A lecturer assistant recruitment system covering applications, selection stages, and results.',
    github: 'https://github.com/FeizenF/sirad',
    demo: null,
  },
  {
    id: 'feinance',
    number: '02',
    title: 'FEINANCE',
    category: 'Mobile Application',
    stack: ['flutter', 'dart'],
    description:
      'An offline personal finance manager for Android: accounts, transactions, and monthly budgets.',
    github: 'https://github.com/FeizenF/Feinance',
    demo: null,
  },
  {
    id: 'feizen-haven-hotel',
    number: '03',
    title: 'FEIZEN HAVEN',
    category: 'Web Application',
    stack: ['flask', 'tailwind', 'javascript'],
    description:
      'A hotel booking flow with room listings, reservation handling, and an admin side.',
    github: 'https://github.com/FeizenF/feizen-haven-hotel',
    demo: null,
  },
  {
    id: 'wisata-magetan',
    number: '04',
    title: 'WISATA MAGETAN',
    category: 'Mobile Application',
    stack: ['flutter', 'dart'],
    description:
      'A mobile guide to tourism destinations in Magetan. Placeholder entry.',
    github: null,
    demo: null,
  },
  {
    id: 'product-catalog',
    number: '05',
    title: 'PRODUCT CATALOG',
    category: 'Application Development',
    stack: ['flutter', 'dart'],
    description:
      'A product catalog with detail views and an ordering flow. Placeholder entry.',
    github: null,
    demo: null,
  },
  {
    id: 'personal-portfolio',
    number: '06',
    title: 'PERSONAL PORTFOLIO',
    category: 'Frontend Development',
    stack: ['react', 'vite'],
    description:
      'This site: an editorial portfolio with a CRT hero and a terminal interface.',
    github: 'https://github.com/FeizenF/feizen-portfolio',
    demo: null,
  },
  {
    id: 'digital-forensics',
    number: '07',
    title: 'DIGITAL FORENSICS',
    category: 'Cybersecurity Research',
    stack: ['python'],
    description:
      'An exploration of file metadata and hidden data. Placeholder entry.',
    github: null,
    demo: null,
  },
]
