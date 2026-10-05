// Build-time prerender. Runs after `vite build` (client, into dist/) and
// `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
//
// For every route it renders the real app to HTML and writes dist/<route>/index.html
// with that page's own <title>, description, canonical, Open Graph/Twitter tags and
// JSON-LD, so crawlers, link previews and AI bots get complete HTML without running
// JavaScript. The browser then hydrates the same markup (see src/main.tsx).

import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { pathToFileURL } from "node:url"

const root = process.cwd()
const distDir = path.join(root, "dist")
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js")

const { render, getRoutes, NOT_FOUND_URL } = await import(pathToFileURL(ssrEntry).href)
const template = await readFile(path.join(distDir, "index.html"), "utf8")

// Tags the template ships as a global fallback; each page supplies its own instead.
const FALLBACK_HEAD_TAGS = [
  /<title>[\s\S]*?<\/title>\s*/g,
  /<meta\s+name="description"[\s\S]*?\/>\s*/g,
  /<meta\s+name="robots"[\s\S]*?\/>\s*/g,
  /<link\s+rel="canonical"[^>]*\/>\s*/g,
  /<meta\s+property="og:[^"]*"[\s\S]*?\/>\s*/g,
  /<meta\s+name="twitter:[^"]*"[\s\S]*?\/>\s*/g,
]

function buildPage({ html, head }) {
  let page = template
  for (const pattern of FALLBACK_HEAD_TAGS) page = page.replace(pattern, "")
  if (!page.includes("</head>")) throw new Error("dist/index.html has no </head>")
  page = page.replace("</head>", `    ${head}\n  </head>`)
  const rootMarker = '<div id="root"></div>'
  if (!page.includes(rootMarker)) throw new Error('dist/index.html has no empty <div id="root">')
  return page.replace(rootMarker, `<div id="root">${html}</div>`)
}

function outputPath(route) {
  return route === "/" ? path.join(distDir, "index.html") : path.join(distDir, route, "index.html")
}

const routes = getRoutes()
for (const route of routes) {
  const rendered = render(route)
  if (!rendered.head.includes("<title>")) throw new Error(`No SEO tags were collected for ${route}`)
  const file = outputPath(route)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, buildPage(rendered))
}

const notFound = render(NOT_FOUND_URL)
await writeFile(path.join(distDir, "404.html"), buildPage(notFound))

console.log(`Prerendered ${routes.length} routes + 404.html`)
