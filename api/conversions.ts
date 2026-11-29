// OpenAI Ads Conversions API: server-side twin of the browser pixel's
// "subscription_created" conversion (see src/lib/analytics.ts trackConversion).
//
// No-ops unless OPENAI_CONVERSIONS_API_KEY is set, and never throws, so a
// tracking failure can't break a purchase or a form.

const OPENAI_PIXEL_ID = "S1axMatireAqTJQi6HRtGy"

export async function sendEnrollmentConversion({
  eventId,
  sourceUrl,
  timestampMs = Date.now(),
}: {
  /** Shared with the browser pixel so the two reports deduplicate (we use the Stripe Checkout Session ID). */
  eventId: string
  sourceUrl: string
  timestampMs?: number
}) {
  const apiKey = process.env.OPENAI_CONVERSIONS_API_KEY
  if (!apiKey) return

  try {
    const res = await fetch(`https://bzr.openai.com/v1/events?pid=${OPENAI_PIXEL_ID}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        validate_only: false,
        events: [
          {
            id: eventId,
            type: "subscription_created",
            timestamp_ms: timestampMs,
            source_url: sourceUrl,
            action_source: "web",
            data: { type: "plan_enrollment" },
          },
        ],
      }),
      signal: AbortSignal.timeout(3000),
    })
    if (!res.ok) console.error("conversions api: responded", res.status)
  } catch (err) {
    console.error("conversions api: error", err)
  }
}
