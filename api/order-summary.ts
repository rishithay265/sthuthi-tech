import { SITE_TAG, stripeClient } from "./checkout.ts"
import { productBySku } from "../src/lib/products.ts"

// GET /api/order-summary?session_id=cs_...
//
// Lets /checkout/success send the browser `order_created` event with the same
// value as the server-side event (OpenAI keeps whichever duplicate arrives
// first). Returns only product, seats and amounts: no names, emails or
// addresses, and only for paid sessions created by this site.

export interface OrderSummaryResult {
  status: number
  body:
    | { ok: true; sku: string; name: string; quantity: number; unitAmount: number; amount: number; currency: string }
    | { ok: false; error?: string }
}

const SESSION_ID = /^cs_(live|test)_[A-Za-z0-9]{10,200}$/

export async function getOrderSummary(sessionId: string | null | undefined): Promise<OrderSummaryResult> {
  if (!sessionId || !SESSION_ID.test(sessionId)) return { status: 400, body: { ok: false } }
  const client = stripeClient()
  if (!client) return { status: 503, body: { ok: false } }

  try {
    const session = await client.checkout.sessions.retrieve(sessionId)
    if (session.metadata?.site !== SITE_TAG) return { status: 404, body: { ok: false } }
    if (session.payment_status === "unpaid") return { status: 409, body: { ok: false, error: "Payment not complete." } }

    const items = await client.checkout.sessions.listLineItems(sessionId, { limit: 10 })
    const quantity = items.data.reduce((sum, item) => sum + (item.quantity ?? 0), 0)
    const sku = session.metadata?.sku ?? "unknown"
    const product = productBySku(sku)
    return {
      status: 200,
      body: {
        ok: true,
        sku,
        name: product?.title ?? sku,
        quantity,
        unitAmount: items.data[0]?.price?.unit_amount ?? product?.unitAmount ?? 0,
        // Excluding tax, after discounts: matches buildOrderEvent in api/conversions.ts.
        amount: Math.max(0, (session.amount_total ?? 0) - (session.total_details?.amount_tax ?? 0)),
        currency: (session.currency ?? "usd").toUpperCase(),
      },
    }
  } catch (err) {
    const missing = err instanceof Error && /No such checkout\.session/i.test(err.message)
    if (!missing) console.error("order summary: stripe error", err instanceof Error ? err.message : err)
    return { status: missing ? 404 : 502, body: { ok: false } }
  }
}
