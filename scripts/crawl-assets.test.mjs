import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildCrawlAssets } from './crawl-assets.mjs'

const page = (route = '/', extra = '') => ({ route, head: `<title>Training &amp; assessments</title><meta name="description" content="Real programmes"/><link rel="canonical" href="https://sthuthi-tech.com${route}"/>${extra}`, html: '' })
test('canonical pages only; noindex remains excluded', () => {
  const result = buildCrawlAssets([page(), page('/legal/privacy-policy', '<meta name="robots" content="noindex,nofollow"/>')])
  assert.equal(result.entries.length, 1)
  assert.doesNotMatch(result.sitemap, /legal|priority|changefreq|lastmod/)
  assert.match(result.llms, /Training & assessments/)
})
test('fails on canonical mismatches and duplicate routes', () => {
  assert.throws(() => buildCrawlAssets([{ ...page(), route: '/wrong' }]), /Invalid canonical/)
  assert.throws(() => buildCrawlAssets([page(), page()]), /Duplicate/)
})
test('escapes image URLs, keeps real dates, records editorial update', () => {
  const p = page('/blog/claude-code-best-practices')
  p.html = '<img src="/blog/a.png?x=1&amp;y=2"/><img src="/blog/a.png?x=1&amp;y=2"/>'
  const result = buildCrawlAssets([p, page()], '<url><loc>https://sthuthi-tech.com/</loc><lastmod>2026-09-18</lastmod></url>')
  assert.match(result.sitemap, /2026-10-16/)
  assert.match(result.sitemap, /2026-09-18/)
  assert.match(result.sitemap, /x=1&amp;y=2/)
  assert.equal(result.entries[0].images.length, 1)
})
