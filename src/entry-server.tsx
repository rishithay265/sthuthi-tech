import { renderToString } from "react-dom/server"
import { StaticRouter } from "react-router-dom"
import App from "./App"
import { SSR_JSON_LD_ATTR, type SeoTags } from "@/lib/seo"
import { CLIENTS, TRACKS } from "@/lib/site-data"
import { BLOG_POSTS } from "@/lib/blog-data"
import { COMPARE_SLUGS } from "@/lib/compare-data"
import { CASE_STUDIES } from "@/lib/case-studies"
import { INDIA_PAGES } from "@/lib/india-pages"

/** Every URL the site serves. Mirrors the <Routes> in App.tsx. */
export function getRoutes(): string[] {
  return [
    "/",
    "/certifications",
    "/certifications/claude-code-students",
    ...TRACKS.map((t) => `/certifications/${t.slug}`),
    "/custom-certification",
    "/ai-skills-assessment",
    "/verify",
    "/india",
    ...INDIA_PAGES.map((p) => `/india/${p.slug}`),
    "/compare",
    ...COMPARE_SLUGS.map((s) => `/compare/${s}`),
    "/about",
    "/resources",
    "/clients",
    ...CLIENTS.map((c) => `/clients/${c.slug}`),
    "/case-studies",
    ...CASE_STUDIES.map((c) => `/case-studies/${c.slug}`),
    "/contact",
    "/checkout/success",
    "/blog",
    ...BLOG_POSTS.map((p) => `/blog/${p.slug}`),
    "/legal/privacy-policy",
    "/legal/terms-of-service",
    "/legal/cookie-policy",
  ]
}

/** A path no route matches, rendered to produce 404.html. */
export const NOT_FOUND_URL = "/__not-found__"

function escapeAttr(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function escapeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function headToHtml(tags: SeoTags): string {
  const lines = [`<title>${escapeText(tags.title)}</title>`]
  for (const meta of tags.metas) {
    lines.push(`<meta ${meta.attr}="${escapeAttr(meta.key)}" content="${escapeAttr(meta.content)}" />`)
  }
  lines.push(`<link rel="canonical" href="${escapeAttr(tags.canonical)}" />`)
  for (const item of tags.jsonLd) {
    // "<" is escaped so a stray "</script>" in page data can't end the block early.
    const json = JSON.stringify(item).replace(/</g, "\\u003c")
    lines.push(`<script type="application/ld+json" ${SSR_JSON_LD_ATTR}>${json}</script>`)
  }
  return lines.join("\n    ")
}

export function render(url: string): { html: string; head: string } {
  const g = globalThis as { __SEO_COLLECT__?: (tags: SeoTags) => void }
  let collected: SeoTags | undefined
  g.__SEO_COLLECT__ = (tags) => {
    collected = tags
  }
  try {
    const html = renderToString(
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    )
    return { html, head: collected ? headToHtml(collected) : "" }
  } finally {
    delete g.__SEO_COLLECT__
  }
}
