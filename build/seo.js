import { existsSync, readFileSync } from 'node:fs'
import { pages, pageHead, pagePath } from '../shared/seo.js'

export function productionOrigin(env) {
  if (env.VERCEL_ENV !== 'production' || !env.SITE_ORIGIN) return ''
  const url = new URL(env.SITE_ORIGIN)
  if (url.origin !== env.SITE_ORIGIN || url.protocol !== 'https:' ||
    !url.hostname.includes('.') || /(^|\.)(localhost|local|test|example|invalid)$|^[\d.]+$/.test(url.hostname)) {
    throw new Error('SITE_ORIGIN must be a public HTTPS origin without a path or trailing slash.')
  }
  return url.origin
}

function socialImage(origin) {
  const path = '/images/social-preview.png'
  if (!origin || !existsSync('public' + path)) return ''
  const bytes = readFileSync('public' + path)
  if (bytes.length < 24 || bytes.readUInt32BE(0) !== 0x89504e47 ||
      bytes.readUInt32BE(16) !== 1200 || bytes.readUInt32BE(20) !== 630) {
    throw new Error('Expected a 1200 × 630 PNG at public' + path)
  }
  return origin + path
}

export function seoPlugin(env = process.env) {
  const marker = '<!-- route metadata -->'
  return {
    name: 'portfolio-seo',
    enforce: 'post',
    transformIndexHtml(html, context) {
      if (!context.server) return html
      const path = context.originalUrl?.split('?')[0] || '/'
      return html.replace(marker, pageHead(pagePath(path)))
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const origin = productionOrigin(env)
        const image = socialImage(origin)
        const template = bundle['index.html'].source
        if (!template.includes(marker)) this.error('Missing route metadata marker')
        const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
        const paths = Object.keys(pages)
        for (const path of paths) {
          const html = template.replace(marker, pageHead(path, origin, image))
          if (path === '/') bundle['index.html'].source = html
          else emit(path.slice(1) + '.html', html)
        }
        let robots = 'User-agent: *\nAllow: /\n'
        if (origin) {
          const urls = paths.filter(path => pages[path].sitemap !== false).map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n')
          emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
          robots += `Sitemap: ${origin}/sitemap.xml\n`
        }
        // Allow crawlers to read the noindex directive on non-production pages.
        emit('robots.txt', robots)
      },
    },
  }
}
