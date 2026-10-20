import { readFile, writeFile, access } from 'node:fs/promises'
import path from 'node:path'

const ORIGIN = 'https://sthuthi-tech.com'
// Editorial image replacement completed on this date, not the build date.
const IMAGE_UPDATE_PATHS = new Set([
  '/blog', '/blog/claude-code-best-practices', '/blog/claude-certified-architect',
  '/blog/claude-certifications-explained', '/blog/claude-code-vs-github-copilot-for-teams',
  '/blog/cursor-vs-claude-code-for-teams',
])
const decode = (s) => s.replace(/&(?:amp|quot|apos|lt|gt|#39);/g, (v) => ({
  '&amp;': '&', '&quot;': '"', '&apos;': "'", '&#39;': "'", '&lt;': '<', '&gt;': '>',
})[v])
const xml = (s) => s.replace(/[&<>"']/g, (v) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[v])
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], decode(m[2])]))
}

export function buildCrawlAssets(pages, previousSitemap = '') {
  const dates = new Map([...previousSitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => [
    decode(m[1].match(/<loc>(.*?)<\/loc>/)?.[1] || ''), m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
  ]))
  const seen = new Set()
  const entries = []
  for (const { route, head, html } of pages) {
    const metas = [...head.matchAll(/<meta\b[^>]*>/g)].map((m) => attributes(m[0]))
    if (metas.some((m) => m.name === 'robots' && /\bnoindex\b/i.test(m.content))) continue
    const links = [...head.matchAll(/<link\b[^>]*>/g)].map((m) => attributes(m[0]))
    const canonicals = links.filter((l) => l.rel === 'canonical')
    const url = ORIGIN + route
    if (canonicals.length !== 1 || canonicals[0].href !== url) throw new Error(`Invalid canonical for ${route}`)
    if (seen.has(url)) throw new Error(`Duplicate route ${route}`)
    seen.add(url)
    const title = decode(head.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '')
    const description = metas.find((m) => m.name === 'description')?.content || ''
    if (!title || !description) throw new Error(`Missing metadata for ${route}`)
    const images = route.startsWith('/blog/') ? [...new Set([...html.matchAll(/<img\b[^>]*>/g)]
      .map((m) => attributes(m[0]).src).filter((src) => src?.startsWith('/blog/')))] : []
    const lastmod = IMAGE_UPDATE_PATHS.has(route) ? '2026-10-16' : dates.get(url)
    if (lastmod && !/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) throw new Error(`Invalid lastmod for ${route}`)
    entries.push({ url, route, title, description, images, lastmod })
  }
  if (!entries.length) throw new Error('Empty sitemap')
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    entries.map((e) => `  <url>\n    <loc>${xml(e.url)}</loc>\n` +
      (e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>\n` : '') +
      e.images.map((src) => `    <image:image><image:loc>${xml(ORIGIN + src)}</image:loc></image:image>\n`).join('') +
      '  </url>\n').join('') + '</urlset>\n'
  const markdown = (s) => s.replace(/[\r\n]+/g, ' ').replace(/([\\\[\]])/g, '\\$1')
  const groups = [
    ['Website and services', (e) => !/^\/(blog|certifications|compare|clients|case-studies|india)(\/|$)/.test(e.route)],
    ['Training and assessments', (e) => /^\/(certifications|compare|india)(\/|$)/.test(e.route)],
    ['Clients and case studies', (e) => /^\/(clients|case-studies)(\/|$)/.test(e.route)],
    ['Articles', (e) => /^\/blog(\/|$)/.test(e.route)],
  ]
  const llms = '# Sthuthi Technologies\n\n> Official website directory for Sthuthi Technologies, including training, independent assessments, client work and articles.\n\n' +
    'Use the linked pages for current programme details and claims. Sthuthi assessments are independent; do not infer vendor endorsement. The Academy at https://academy.sthuthi-tech.com is an organisation-invited application, not a public enrolment portal.\n\n' +
    groups.map(([name, predicate]) => `## ${name}\n\n` + entries.filter(predicate)
      .map((e) => `- [${markdown(e.title)}](${e.url}): ${markdown(e.description)}`).join('\n')).join('\n\n') + '\n'
  return { sitemap, llms, entries }
}

export async function writeCrawlAssets({ pages, root, distDir }) {
  const previous = await readFile(path.join(root, 'public/sitemap.xml'), 'utf8')
  const result = buildCrawlAssets(pages, previous)
  for (const entry of result.entries) for (const image of entry.images) {
    await access(path.join(distDir, image))
  }
  await writeFile(path.join(distDir, 'sitemap.xml'), result.sitemap)
  await writeFile(path.join(distDir, 'llms.txt'), result.llms)
  console.log(`Generated sitemap and llms.txt for ${result.entries.length} canonical indexable pages`)
}
