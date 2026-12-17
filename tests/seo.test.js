import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { seoPlugin } from '../build/seo.js'
import { pages, pageHead } from '../shared/seo.js'

// Exercise production-only branches in memory, without publishing test URLs.
const origin = 'https://portfolio.example.org'
function generate(env) {
  const bundle = { 'index.html': { source: readFileSync('index.html', 'utf8') } }
  const context = { emitFile(file) { bundle[file.fileName] = file } }
  seoPlugin(env).generateBundle.handler.call(context, {}, bundle)
  return Object.fromEntries(Object.entries(bundle).map(([key, item]) => [key, item.source]))
}

test('development, preview and unconfigured production stay noindex', () => {
  for (const env of [{}, { VERCEL_ENV: 'preview', SITE_ORIGIN: origin }, { VERCEL_ENV: 'production' }]) {
    const files = generate(env)
    assert.equal(files['sitemap.xml'], undefined)
    assert.doesNotMatch(files['robots.txt'], /Sitemap:/)
    for (const [file, html] of Object.entries(files)) {
      if (!file.endsWith('.html')) continue
      assert.match(html, /noindex, nofollow/)
      assert.doesNotMatch(html, /canonical|og:url|og:image|twitter:image|localhost/)
    }
  }
})

test('production emits one consistent head per public route and only those sitemap URLs', () => {
  const files = generate({ VERCEL_ENV: 'production', SITE_ORIGIN: origin })
  const paths = ['/', '/me', '/formal', '/contact', '/work']
  assert.equal(pages['/work'].title, 'Selected Work \u2014 Kshitij Mistry')
  assert.deepEqual(Object.keys(pages), paths)
  assert.equal(new Set(Object.values(pages).map(page => page.description)).size, paths.length)
  assert.deepEqual([...files['sitemap.xml'].matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]), paths.filter(path => path !== '/work').map(path => origin + path))
  assert.ok(files['robots.txt'].includes('Sitemap: ' + origin + '/sitemap.xml'))
  for (const path of paths) {
    const html = files[(path === '/' ? 'index' : path.slice(1)) + '.html']
    assert.equal(html.match(/<title /g).length, 1)
    assert.equal(html.match(/rel="canonical"/g).length, 1)
    assert.ok(html.includes('href="' + origin + path + '"'))
    assert.ok(html.includes('property="og:url" content="' + origin + path + '"'))
    const schema = JSON.parse(html.match(/type="application\/ld\+json">(.*?)<\/script>/)[1])
    assert.equal(schema.url, origin + path)
    assert.equal(schema.name, pages[path].title)
    const robots = path === '/work' ? 'noindex, nofollow' : 'index, follow'
    assert.ok(html.includes(`name="robots" content="${robots}"`))
    assert.equal(schema['@context'], 'https://schema.org')
    assert.equal((schema.author || schema.mainEntity || schema.about)['@type'], 'Person')
  }
})

test('large social cards require an image and unsafe origins fail closed', () => {
  assert.match(pageHead('/', origin, origin + '/preview.png'), /summary_large_image/)
  assert.doesNotMatch(pageHead('/', origin), /summary_large_image/)
  for (const url of ['https://localhost', 'http://127.0.0.1', origin + '/preview']) {
    assert.throws(() => generate({ VERCEL_ENV: 'production', SITE_ORIGIN: url }))
  }
})
