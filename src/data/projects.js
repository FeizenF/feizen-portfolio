import wisataImage from '../assets/project-wisata.webp'
import catalogImage from '../assets/project-catalog.webp'
import portfolioImage from '../assets/project-portfolio.webp'
import forensicsImage from '../assets/digital-forensics.webp'

/**
 * Project entries.
 *
 * The first three are real repositories. The rest are placeholders: `github`
 * and `live` stay `null` until a public destination exists, and the UI hides
 * the action rather than inventing a URL.
 */
export const projects = [
  {
    id: 'sirad',
    number: '01',
    title: 'SIRAD',
    category: 'Web Application',
    technology: 'React / Flask / MySQL',
    stack: ['React', 'Flask', 'MySQL'],
    description:
      'A lecturer assistant recruitment system covering applications, selection stages, and results.',
    image: catalogImage,
    alt: 'Grid of abstract dashboard cards on a dark interface.',
    github: 'https://github.com/FeizenF/sirad',
    live: null,
  },
  {
    id: 'feinance',
    number: '02',
    title: 'FEINANCE',
    category: 'Mobile Application',
    technology: 'Flutter / Drift / Riverpod',
    stack: ['Flutter', 'Drift', 'Riverpod'],
    description:
      'An offline personal finance manager for Android: accounts, transactions, and monthly budgets.',
    image: portfolioImage,
    alt: 'Editorial dark composition with technical rules and a wordmark.',
    github: 'https://github.com/FeizenF/Feinance',
    live: null,
  },
  {
    id: 'feizen-haven-hotel',
    number: '03',
    title: 'FEIZEN HAVEN',
    category: 'Web Application',
    technology: 'Flask / Tailwind / JS',
    stack: ['Flask', 'Tailwind', 'JavaScript'],
    description:
      'A hotel booking flow with room listings, reservation handling, and an admin side.',
    image: wisataImage,
    alt: 'Topographic contour study with a plotted route and waypoints.',
    github: 'https://github.com/FeizenF/feizen-haven-hotel',
    live: null,
  },
  {
    id: 'wisata-magetan',
    number: '04',
    title: 'WISATA MAGETAN',
    category: 'Mobile Application',
    technology: 'Flutter / Dart',
    stack: ['Flutter', 'Dart'],
    description:
      'A mobile guide to tourism destinations in Magetan. Placeholder entry.',
    image: wisataImage,
    alt: 'Topographic contour study with a plotted route and waypoints.',
    github: null,
    live: null,
  },
  {
    id: 'product-catalog',
    number: '05',
    title: 'PRODUCT CATALOG',
    category: 'Application Development',
    technology: 'Flutter / Dart',
    stack: ['Flutter', 'Dart'],
    description:
      'A product catalog with detail views and an ordering flow. Placeholder entry.',
    image: catalogImage,
    alt: 'Grid of abstract product cards on a dark interface.',
    github: null,
    live: null,
  },
  {
    id: 'personal-portfolio',
    number: '06',
    title: 'PERSONAL PORTFOLIO',
    category: 'Frontend Development',
    technology: 'React / Vite',
    stack: ['React', 'Vite'],
    description:
      'This site: an editorial portfolio with a CRT hero and a terminal interface.',
    image: portfolioImage,
    alt: 'Editorial dark composition with technical rules and a wordmark.',
    github: 'https://github.com/FeizenF/feizen-portfolio',
    live: null,
  },
  {
    id: 'digital-forensics',
    number: '07',
    title: 'DIGITAL FORENSICS',
    category: 'Cybersecurity Research',
    technology: 'Digital Forensics / ExifTool',
    stack: ['Digital Forensics', 'ExifTool'],
    description:
      'An exploration of file metadata and hidden data. Placeholder entry.',
    image: forensicsImage,
    alt: 'Layered metadata sheets and a circular analysis lens.',
    github: null,
    live: null,
  },
]
