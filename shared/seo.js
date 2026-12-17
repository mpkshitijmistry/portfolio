export const pages = {
  '/': {
    title: 'Kshitij Mistry — Portfolio',
    description: "Explore Kshitij Mistry's portfolio. Computer science student and creative technologist based in Vadodara, India, exploring web development, data analytics, digital marketing and automation.",
  },
  '/me': {
    title: 'About Me — Kshitij Mistry',
    description: 'Get to know Kshitij Mistry, a computer science student and creative technologist interested in development, design, business analytics, marketing and automation.',
  },
  '/formal': {
    title: 'Resume & Qualifications — Kshitij Mistry',
    description: "Explore Kshitij Mistry's education, technical skills, certifications, projects and professional qualifications. View and download his CV.",
  },
  '/contact': {
    title: 'Contact — Kshitij Mistry',
    description: 'Connect with Kshitij Mistry to discuss website development, software, data analytics, digital marketing, workflow automation or creative projects.',
  },
  '/work': {
    title: 'Selected Work — Kshitij Mistry',
    description: 'Explore selected projects by Kshitij Mistry, including HireSwipe, FitVerse and TaskFlow, spanning recruitment, fitness and productivity.',
    indexable: false,
    sitemap: false,
  },
}

export function pagePath(path) {
  const clean = path.replace(/(?:\/index)?\.html$|\/$/, '') || '/'
  return Object.hasOwn(pages, clean) ? clean : '/'
}

const siteName = 'Kshitij Mistry — Portfolio'
const person = {
  '@type': 'Person',
  name: 'Kshitij Mistry',
  description: 'Computer science student and creative technologist based in Vadodara, Gujarat, India.',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'GSFC University' },
  sameAs: [
    'https://www.linkedin.com/in/kshitij-mistry-2a4741399/',
    'https://github.com/mpkshitijmistry',
  ],
}

function schema(path, origin) {
  const profile = origin ? { ...person, '@id': origin + '/#person', url: origin + '/me' } : person
  const common = { '@context': 'https://schema.org', name: pages[path].title }
  if (origin) common.url = origin + path
  if (path === '/') return { ...common, '@type': 'WebSite', author: profile }
  if (path === '/me') return { ...common, '@type': 'ProfilePage', mainEntity: profile }
  return { ...common, '@type': path === '/contact' ? 'ContactPage' : 'WebPage', about: profile }
}

function escape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
}

// Only fixed portfolio copy and build-approved public URLs are serialized.
export function pageHead(path, origin = '', image = '') {
  const { title, description } = pages[path]
  const tags = {
    description,
    robots: origin && pages[path].indexable !== false ? 'index, follow' : 'noindex, nofollow',
    'og:title': title,
    'og:description': description,
    'og:type': path === '/me' ? 'profile' : 'website',
    'og:site_name': siteName,
    'twitter:card': image ? 'summary_large_image' : 'summary',
    'twitter:title': title,
    'twitter:description': description,
  }
  const head = [`<title data-km>${escape(title)}</title>`]
  if (origin) {
    tags['og:url'] = origin + path
    head.push(`<link data-km rel="canonical" href="${escape(origin + path)}">`)
  }
  if (image) {
    tags['og:image'] = tags['twitter:image'] = image
    tags['og:image:alt'] = tags['twitter:image:alt'] = 'Kshitij Mistry — Portfolio'
    tags['og:image:width'] = '1200'
    tags['og:image:height'] = '630'
  }
  for (const [name, value] of Object.entries(tags)) {
    const key = name.startsWith('og:') ? 'property' : 'name'
    head.push(`<meta data-km ${key}="${name}" content="${escape(value)}">`)
  }
  const json = JSON.stringify(schema(path, origin)).replaceAll('<', '\\u003c')
  head.push(`<script data-km type="application/ld+json">${json}</script>`)
  return head.join('\n    ')
}
