import type Stripe from "stripe"
import { Resend } from "resend"
import { SITE_TAG, stripeClient } from "./checkout.ts"
import { sendEnrollmentConversion } from "./conversions.ts"
import { SITE_URL, formatUsd, productBySku } from "../src/lib/products.ts"

// POST /api/stripe-webhook (raw body + Stripe-Signature header)
//
// Fulfils a paid Checkout Session: emails the team and the buyer, and reports
// the enrollment conversion server-side (event ID = session ID, matching the
// browser pixel on /checkout/success). Sessions not tagged
// metadata.site = "sthuthi-tech" belong to the other storefront on this Stripe
// account and are acknowledged without doing anything.

export interface WebhookResult {
  status: number
  body: { ok: boolean; error?: string; ignored?: string }
}

// Stripe retries until it gets a 2xx, and can deliver the same event twice.
const handled = new Set<string>()
function remember(id: string) {
  handled.add(id)
  if (handled.size > 2000) handled.delete(handled.values().next().value as string)
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

export async function handleStripeWebhook({
  rawBody,
  signature,
}: {
  rawBody: Buffer
  signature: string | undefined
}): Promise<WebhookResult> {
  const client = stripeClient()
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!client || !secret) {
    console.error("stripe webhook: STRIPE_SECRET_KEY or STRIPE_WEBHOOK_SECRET is not set")
    return { status: 503, body: { ok: false } }
  }
  if (!signature) return { status: 400, body: { ok: false, error: "Missing signature." } }

  let event: Stripe.Event
  try {
    event = await client.webhooks.constructEventAsync(rawBody, signature, secret)
  } catch {
    return { status: 400, body: { ok: false, error: "Invalid signature." } }
  }

  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") {
    return { status: 200, body: { ok: true, ignored: event.type } }
  }

  const session = event.data.object as Stripe.Checkout.Session
  if (session.metadata?.site !== SITE_TAG) return { status: 200, body: { ok: true, ignored: "other site" } }
  // Card payments arrive paid; delayed methods arrive "unpaid" and are fulfilled
  // on async_payment_succeeded. A 100%-off promotion code is "no_payment_required".
  if (session.payment_status === "unpaid") return { status: 200, body: { ok: true, ignored: "awaiting payment" } }
  if (handled.has(session.id)) return { status: 200, body: { ok: true, ignored: "duplicate" } }

  try {
    await fulfil(client, session)
    remember(session.id)
    return { status: 200, body: { ok: true } }
  } catch (err) {
    console.error("stripe webhook: fulfilment failed", session.id, err instanceof Error ? err.message : err)
    // Non-2xx makes Stripe retry later.
    return { status: 500, body: { ok: false } }
  }
}

async function fulfil(client: Stripe, session: Stripe.Checkout.Session) {
  const product = productBySku(session.metadata?.sku ?? "")
  const items = await client.checkout.sessions.listLineItems(session.id, { limit: 10 })
  const seats = items.data.reduce((sum, item) => sum + (item.quantity ?? 0), 0)

  const buyer = session.customer_details
  const company = session.custom_fields?.find((f) => f.key === "company")?.text?.value ?? ""
  const total = formatUsd(session.amount_total ?? 0)
  const name = product?.title ?? session.metadata?.sku ?? "Unknown product"
  const unit = product?.unit ?? "seat"

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  const team = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !from || !team) throw new Error("Email configuration is missing")
  const resend = new Resend(apiKey)

  const teamEmail = await resend.emails.send({
    from,
    to: team,
    ...(buyer?.email ? { replyTo: buyer.email } : {}),
    subject: `[Sthuthi order] ${seats} × ${name} — ${total}`,
    html: `
      <p><strong>New online order.</strong> Get in touch with the buyer to schedule the cohort.</p>
      <p><strong>Product:</strong> ${escapeHtml(name)}</p>
      <p><strong>Seats:</strong> ${seats} ${escapeHtml(unit)}${seats === 1 ? "" : "s"}</p>
      <p><strong>Total paid:</strong> ${escapeHtml(total)} (incl. any tax)</p>
      <p><strong>Buyer:</strong> ${escapeHtml(buyer?.name ?? "")} &lt;${escapeHtml(buyer?.email ?? "")}&gt;</p>
      ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ""}
      <p><strong>Stripe session:</strong> ${escapeHtml(session.id)}</p>
    `,
  })
  if (teamEmail.error) throw new Error(`Team email failed: ${teamEmail.error.message}`)

  if (buyer?.email) {
    const buyerEmail = await resend.emails.send({
      from,
      to: buyer.email,
      replyTo: team,
      subject: `Your Sthuthi Technologies booking: ${name}`,
      html: `
        <p>Hi${buyer.name ? ` ${escapeHtml(buyer.name.split(" ")[0])}` : ""},</p>
        <p>Thanks for booking <strong>${seats} ${escapeHtml(unit)} seat${seats === 1 ? "" : "s"}</strong> for
        <strong>${escapeHtml(name)}</strong> (${escapeHtml(total)}). Stripe will email your receipt separately.</p>
        <p>We'll be in touch within one business day to agree the level, cohort dates and roster.
        Reply to this email if you have questions in the meantime.</p>
        <p>Refunds: full refund if you cancel 14 or more days before your cohort starts; after that, one free
        transfer to the next cohort. Details in our <a href="${SITE_URL}/legal/terms-of-service">Terms of Service</a>.</p>
        <p>— Sthuthi Technologies</p>
      `,
    })
    // The team already has the order; don't make Stripe retry and re-send it.
    if (buyerEmail.error) console.error("stripe webhook: buyer email failed", buyerEmail.error.message)
  }

  await sendEnrollmentConversion({
    eventId: session.id,
    sourceUrl: `${SITE_URL}${product?.path ?? "/"}`,
    timestampMs: session.created * 1000,
  })
}
