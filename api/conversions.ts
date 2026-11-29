import { createHash } from "node:crypto"
import type Stripe from "stripe"
import { SITE_URL, productBySku } from "../src/lib/products.ts"

// OpenAI Ads Conversions API (https://developers.openai.com/ads/conversions-api).
// Server-side twin of the browser pixel events in src/lib/analytics.ts.
//
// No-ops unless OPENAI_CONVERSIONS_API_KEY is set, and never throws, so a
// tracking failure can't break a purchase.

const OPENAI_PIXEL_ID = "S1axMatireAqTJQi6HRtGy"

export interface ConversionUser {
  emails_sha256?: string[]
  countries?: string[]
  regions?: string[]
  cities?: string[]
  postal_codes?: string[]
  obref?: string
  ip_address?: string
  user_agent?: string
}

export interface ConversionEvent {
  /** Shared with the browser pixel's event_id so OpenAI counts the conversion once. */
  id: string
  type: "order_created" | "checkout_started" | "lead_created"
  timestamp_ms: number
  source_url: string
  action_source: "web"
  /** Ad-click identifier from the pixel's __oppref cookie; event-level, unmodified. */
  oppref?: string
  user?: ConversionUser
  data: Record<string, unknown>
}

/** Trim + lowercase, then SHA-256 as lowercase hex (per OpenAI's normalisation rules). */
export function sha256Email(email: string) {
  return createHash("sha256").update(email.trim().toLowerCase(), "utf8").digest("hex")
}

const present = (value: string | null | undefined) => (value && value.trim() ? value.trim() : undefined)
const list = (value: string | null | undefined) => (present(value) ? [present(value)!] : undefined)

/** Metadata keys api/checkout.ts stores on the Checkout Session for attribution. */
export const ATTRIBUTION_KEYS = { oppref: "oai_oppref", obref: "oai_obref", ip: "oai_ip", ua: "oai_ua" } as const

/**
 * The server-side `order_created` event for a paid Checkout Session.
 * Pure: no network, so it's unit-tested directly.
 */
export function buildOrderEvent(
  session: Pick<Stripe.Checkout.Session, "id" | "created" | "amount_total" | "currency" | "metadata" | "customer_details" | "total_details">,
  lineItems: { quantity: number | null; price: { unit_amount: number | null } | null }[],
): ConversionEvent {
  const meta = session.metadata ?? {}
  const product = productBySku(meta.sku ?? "")
  const quantity = lineItems.reduce((sum, item) => sum + (item.quantity ?? 0), 0)
  const unitAmount = lineItems[0]?.price?.unit_amount ?? product?.unitAmount ?? 0
  // Value of the order excluding tax, after any discount, in cents.
  const amount = Math.max(0, (session.amount_total ?? 0) - (session.total_details?.amount_tax ?? 0))
  const currency = (session.currency ?? "usd").toUpperCase()

  const details = session.customer_details
  const address = details?.address
  const user: ConversionUser = {
    emails_sha256: details?.email ? [sha256Email(details.email)] : undefined,
    countries: list(address?.country),
    regions: list(address?.state),
    cities: list(address?.city),
    postal_codes: list(address?.postal_code),
    obref: present(meta[ATTRIBUTION_KEYS.obref]),
    ip_address: present(meta[ATTRIBUTION_KEYS.ip]),
    user_agent: present(meta[ATTRIBUTION_KEYS.ua]),
  }
  for (const key of Object.keys(user) as (keyof ConversionUser)[]) if (user[key] === undefined) delete user[key]

  return {
    id: session.id,
    type: "order_created",
    timestamp_ms: session.created * 1000,
    source_url: `${SITE_URL}${product?.path ?? "/"}`,
    action_source: "web",
    ...(present(meta[ATTRIBUTION_KEYS.oppref]) ? { oppref: present(meta[ATTRIBUTION_KEYS.oppref]) } : {}),
    ...(Object.keys(user).length ? { user } : {}),
    data: {
      type: "contents",
      amount,
      currency,
      contents: [
        {
          id: meta.sku ?? "unknown",
          name: product?.title ?? meta.sku ?? "Unknown product",
          content_type: "product",
          quantity,
          amount: unitAmount,
          currency,
        },
      ],
    },
  }
}

export async function sendConversion(event: ConversionEvent, { validateOnly = false } = {}) {
  const apiKey = process.env.OPENAI_CONVERSIONS_API_KEY
  if (!apiKey) return undefined

  try {
    const res = await fetch(`https://bzr.openai.com/v1/events?pid=${OPENAI_PIXEL_ID}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ validate_only: validateOnly, events: [event] }),
      signal: AbortSignal.timeout(3000),
    })
    if (!res.ok) console.error("conversions api: responded", res.status, (await res.text()).slice(0, 300))
    return res.status
  } catch (err) {
    console.error("conversions api: error", err)
    return undefined
  }
}
