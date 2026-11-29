declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    oaiq?: (...args: unknown[]) => void
  }
}

export type PixelEvent = "checkout_started" | "order_created" | "lead_created"

/**
 * Sends an event to the OpenAI Ads pixel (installed in index.html).
 * Amounts are integers in cents. Pass eventId when the server sends the same
 * event too (order_created), so OpenAI counts it once.
 * No-ops if the pixel isn't on the page (e.g. during SSR/prerender).
 */
export function measure(event: PixelEvent, data: Record<string, unknown>, eventId?: string) {
  if (typeof window === "undefined" || typeof window.oaiq !== "function") return
  if (eventId) window.oaiq("measure", event, data, { event_id: eventId })
  else window.oaiq("measure", event, data)
}

/**
 * The pixel's own first-party cookies: __oppref (ad-click ID) and __obref
 * (browser reference). Forwarded to checkout so the server-side order_created
 * event can be attributed to the ad click. Empty when the pixel hasn't set them.
 */
export function pixelRefs(): { oppref?: string; obref?: string } {
  if (typeof document === "undefined") return {}
  const read = (name: string) => {
    try {
      const match = document.cookie.split("; ").find((c) => c.startsWith(`${name}=`))
      const value = match ? decodeURIComponent(match.slice(name.length + 1)) : ""
      return value && value.length <= 512 ? value : undefined
    } catch {
      return undefined
    }
  }
  const refs: { oppref?: string; obref?: string } = {}
  const oppref = read("__oppref")
  const obref = read("__obref")
  if (oppref) refs.oppref = oppref
  if (obref) refs.obref = obref
  return refs
}

// Falls back to the live Sthuthi Technologies GA4 property so analytics work
// out of the box; override with VITE_GA_MEASUREMENT_ID for a different property.
const DEFAULT_MEASUREMENT_ID = "G-FYNBKLSZ47"
const MEASUREMENT_ID =
  (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) || DEFAULT_MEASUREMENT_ID

let initialized = false

/** No-ops with no network calls when MEASUREMENT_ID can't be resolved. */
export function initAnalytics() {
  if (initialized || !MEASUREMENT_ID || typeof document === "undefined") return
  initialized = true

  const script = document.createElement("script")
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args)
  }
  window.gtag("js", new Date())
  window.gtag("config", MEASUREMENT_ID, { send_page_view: false })
}

export function trackPageview(path: string) {
  if (!MEASUREMENT_ID || !window.gtag) return
  window.gtag("event", "page_view", { page_path: path })
}

export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}) {
  if (!MEASUREMENT_ID || !window.gtag) return
  window.gtag("event", name, params)
}
