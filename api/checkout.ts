import Stripe from "stripe"
import { MAX_SEATS, PRODUCTS, SITE_URL, productBySku } from "../src/lib/products.ts"
import { ATTRIBUTION_KEYS } from "./conversions.ts"

// POST /api/checkout  { sku, quantity }  →  { ok, url }
//
// The browser only names a product and a seat count. The price always comes
// from Stripe (by lookup_key from src/lib/products.ts), never from the request.
//
// The Stripe account is shared with another storefront, so every session is
// tagged metadata.site = "sthuthi-tech"; api/stripe-webhook.ts ignores anything
// without that tag.

export const SITE_TAG = "sthuthi-tech"

const TERMS_URL = `${SITE_URL}/legal/terms-of-service`

export interface CheckoutResult {
  status: number
  body: { ok: true; url: string } | { ok: false; error: string }
}

let stripe: Stripe | undefined
export function stripeClient() {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) return undefined
  stripe ??= new Stripe(key, { maxNetworkRetries: 2, timeout: 10000 })
  return stripe
}

// lookup_key → price ID, cached for the life of the process.
const priceIds = new Map<string, string>()
async function priceIdFor(client: Stripe, lookupKey: string) {
  const cached = priceIds.get(lookupKey)
  if (cached) return cached
  const { data } = await client.prices.list({ lookup_keys: PRODUCTS.map((p) => p.lookupKey), active: true, limit: 100 })
  for (const price of data) if (price.lookup_key) priceIds.set(price.lookup_key, price.id)
  return priceIds.get(lookupKey)
}

function isMissingTermsUrl(err: unknown) {
  return err instanceof Stripe.errors.StripeError && /terms of service/i.test(err.message)
}

export interface CheckoutInput {
  sku?: unknown
  quantity?: unknown
  /** OpenAI pixel cookies (__oppref / __obref), forwarded for server-side attribution. */
  oppref?: unknown
  obref?: unknown
  /** Set by the server from the request, never by the browser body. */
  ip?: string
  userAgent?: string
}

// Stripe metadata values are limited to 500 characters.
const metaValue = (value: unknown) => (typeof value === "string" && value.trim() ? value.trim().slice(0, 500) : undefined)

export async function createCheckout(input: CheckoutInput): Promise<CheckoutResult> {
  const product = typeof input.sku === "string" ? productBySku(input.sku) : undefined
  if (!product) return { status: 400, body: { ok: false, error: "Unknown product." } }

  const quantity = input.quantity ?? 1
  if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1 || quantity > MAX_SEATS) {
    return { status: 400, body: { ok: false, error: `Choose between 1 and ${MAX_SEATS} seats.` } }
  }

  const client = stripeClient()
  if (!client) {
    console.error("checkout api: STRIPE_SECRET_KEY is not set")
    return { status: 503, body: { ok: false, error: "Online checkout isn't available right now. Please contact us to book." } }
  }

  try {
    const price = await priceIdFor(client, product.lookupKey)
    if (!price) {
      console.error("checkout api: no active Stripe price for", product.lookupKey)
      return { status: 503, body: { ok: false, error: "Online checkout isn't available right now. Please contact us to book." } }
    }

    const metadata = { site: SITE_TAG, sku: product.sku }
    // Attribution details for the server-side order_created event (api/conversions.ts).
    const attribution: Record<string, string> = {}
    for (const [key, value] of [
      [ATTRIBUTION_KEYS.oppref, metaValue(input.oppref)],
      [ATTRIBUTION_KEYS.obref, metaValue(input.obref)],
      [ATTRIBUTION_KEYS.ip, metaValue(input.ip)],
      [ATTRIBUTION_KEYS.ua, metaValue(input.userAgent)],
    ] as const) if (value) attribution[key] = value
    const params: Stripe.Checkout.SessionCreateParams = {
      mode: "payment",
      line_items: [
        { price, quantity, adjustable_quantity: { enabled: true, minimum: 1, maximum: MAX_SEATS } },
      ],
      automatic_tax: { enabled: true },
      billing_address_collection: "required",
      customer_creation: "always",
      tax_id_collection: { enabled: true },
      custom_fields: [
        {
          key: "company",
          label: { type: "custom", custom: "Company or institution" },
          type: "text",
          optional: true,
        },
      ],
      allow_promotion_codes: true,
      invoice_creation: { enabled: true, invoice_data: { metadata } },
      payment_intent_data: { statement_descriptor_suffix: "STHUTHI TECH", metadata },
      consent_collection: { terms_of_service: "required" },
      custom_text: {
        terms_of_service_acceptance: {
          message: `I agree to the [Terms of Service](${TERMS_URL}), including the refund policy.`,
        },
      },
      metadata: { ...metadata, ...attribution },
      success_url: `${SITE_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE_URL}${product.path}`,
    }

    let session: Stripe.Checkout.Session
    try {
      session = await client.checkout.sessions.create(params)
    } catch (err) {
      // Requiring the Terms checkbox needs a Terms URL in Stripe → Settings →
      // Public details. Until that's set, show a notice instead of failing.
      if (!isMissingTermsUrl(err)) throw err
      console.error("checkout api: set a Terms of Service URL in Stripe public details to enable the consent checkbox")
      const { consent_collection: _consent, custom_text: _text, ...rest } = params
      session = await client.checkout.sessions.create({
        ...rest,
        custom_text: {
          submit: { message: `By paying you agree to our Terms of Service (${TERMS_URL}), including the refund policy.` },
        },
      })
    }

    if (!session.url) throw new Error("Stripe returned a session without a URL")
    return { status: 200, body: { ok: true, url: session.url } }
  } catch (err) {
    console.error("checkout api: stripe error", err instanceof Error ? err.message : err)
    return { status: 502, body: { ok: false, error: "Couldn't start checkout just now. Please try again shortly." } }
  }
}
