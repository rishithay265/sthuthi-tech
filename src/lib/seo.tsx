import { useEffect } from "react"

const SITE_NAME = "Sthuthi Technologies"
const SITE_URL = "https://sthuthi-tech.com"
const DEFAULT_IMAGE = `${SITE_URL}/brand/logo-horizontal.png`

export interface SeoProps {
  title: string
  description: string
  path: string
  /** JSON-LD structured data object(s) for this page */
  structuredData?: object | object[]
  noIndex?: boolean
  image?: string
  imageAlt?: string
  type?: "website" | "article"
}

export interface SeoMeta {
  attr: "name" | "property"
  key: string
  content: string
}

export interface SeoTags {
  title: string
  canonical: string
  metas: SeoMeta[]
  /** meta keys that must not exist for this page (removed on the client) */
  removeKeys: { attr: "name" | "property"; key: string }[]
  jsonLd: object[]
}

/** Attribute on JSON-LD scripts written at build time, so the client can swap them out. */
export const SSR_JSON_LD_ATTR = "data-seo-ssr"

/**
 * Pure function: every page-level head tag in one place. Used by the client
 * effect below and by the build-time prerender (src/entry-server.tsx), so the
 * HTML served to crawlers matches what the browser ends up with.
 */
export function buildSeoTags({
  title,
  description,
  path,
  structuredData,
  noIndex,
  image = DEFAULT_IMAGE,
  imageAlt = SITE_NAME,
  type = "website",
}: SeoProps): SeoTags {
  // Long, keyword-led titles drop the brand suffix so search results don't truncate them.
  const fullTitle =
    title.includes(SITE_NAME) || title.length + SITE_NAME.length + 3 > 65 ? title : `${title} | ${SITE_NAME}`
  const canonical = `${SITE_URL}${path}`

  const metas: SeoMeta[] = [
    { attr: "name", key: "description", content: description },
    { attr: "name", key: "robots", content: noIndex ? "noindex, nofollow" : "index, follow" },
    { attr: "property", key: "og:title", content: fullTitle },
    { attr: "property", key: "og:description", content: description },
    { attr: "property", key: "og:url", content: canonical },
    { attr: "property", key: "og:type", content: type },
    { attr: "property", key: "og:site_name", content: SITE_NAME },
    { attr: "property", key: "og:image", content: image },
    { attr: "property", key: "og:image:alt", content: imageAlt },
    { attr: "name", key: "twitter:card", content: "summary_large_image" },
    { attr: "name", key: "twitter:title", content: fullTitle },
    { attr: "name", key: "twitter:description", content: description },
    { attr: "name", key: "twitter:image", content: image },
    { attr: "name", key: "twitter:image:alt", content: imageAlt },
  ]
  const removeKeys: SeoTags["removeKeys"] = []
  if (type === "article") {
    metas.push(
      { attr: "property", key: "og:image:width", content: "1200" },
      { attr: "property", key: "og:image:height", content: "630" }
    )
  } else {
    removeKeys.push(
      { attr: "property", key: "og:image:width" },
      { attr: "property", key: "og:image:height" }
    )
  }

  const jsonLd = structuredData ? (Array.isArray(structuredData) ? structuredData : [structuredData]) : []

  return { title: fullTitle, canonical, metas, removeKeys, jsonLd }
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

type SeoCollector = (tags: SeoTags) => void

export function Seo(props: SeoProps) {
  // Build-time render: effects don't run, so hand the tags to the prerender script.
  if (typeof document === "undefined") {
    const collect = (globalThis as { __SEO_COLLECT__?: SeoCollector }).__SEO_COLLECT__
    collect?.(buildSeoTags(props))
  }

  const { title, description, path, structuredData, noIndex, image, imageAlt, type } = props

  useEffect(() => {
    const tags = buildSeoTags({ title, description, path, structuredData, noIndex, image, imageAlt, type })

    document.title = tags.title
    for (const meta of tags.metas) setMeta(meta.attr, meta.key, meta.content)
    for (const { attr, key } of tags.removeKeys) {
      document.head.querySelector(`meta[${attr}="${key}"]`)?.remove()
    }

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement("link")
      link.setAttribute("rel", "canonical")
      document.head.appendChild(link)
    }
    link.setAttribute("href", tags.canonical)

    // Drop JSON-LD written at build time before adding this page's own copy.
    document.head.querySelectorAll(`script[${SSR_JSON_LD_ATTR}]`).forEach((s) => s.remove())
    const scripts: HTMLScriptElement[] = []
    for (const item of tags.jsonLd) {
      const script = document.createElement("script")
      script.type = "application/ld+json"
      script.textContent = JSON.stringify(item)
      document.head.appendChild(script)
      scripts.push(script)
    }

    return () => {
      scripts.forEach((s) => s.remove())
    }
  }, [title, description, path, structuredData, noIndex, image, imageAlt, type])

  return null
}

export { SITE_NAME, SITE_URL }
