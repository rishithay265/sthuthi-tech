import { useEffect } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { CheckCircle } from "@phosphor-icons/react"
import { Seo } from "@/lib/seo"
import { Button } from "@/components/ui/button"
import { measure } from "@/lib/analytics"

// Stripe Checkout returns here with ?session_id=cs_... after payment.
// The order itself is fulfilled by api/stripe-webhook.ts, not by this page.
export function CheckoutSuccessPage() {
  const [params] = useSearchParams()
  const sessionId = params.get("session_id") ?? ""

  useEffect(() => {
    if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(sessionId)) return
    // Report order_created once per purchase, even if the page is reloaded.
    // The server sends the same event with the same event ID (the session ID)
    // and OpenAI keeps whichever arrives first, so this one carries the same
    // value, fetched from /api/order-summary.
    const key = `sthuthi-order-${sessionId}`
    try {
      if (sessionStorage.getItem(key)) return
    } catch {
      /* storage unavailable: still report */
    }
    let cancelled = false
    fetch(`/api/order-summary?session_id=${encodeURIComponent(sessionId)}`)
      .then((res) => (res.ok ? res.json() : undefined))
      .then((order?: { ok: boolean; sku: string; name: string; quantity: number; unitAmount: number; amount: number; currency: string }) => {
        if (cancelled || !order?.ok) return
        try {
          sessionStorage.setItem(key, "1")
        } catch {
          /* ignore */
        }
        measure(
          "order_created",
          {
            type: "contents",
            amount: order.amount,
            currency: order.currency,
            contents: [
              { id: order.sku, name: order.name, content_type: "product", quantity: order.quantity, amount: order.unitAmount, currency: order.currency },
            ],
          },
          sessionId,
        )
      })
      .catch(() => {
        /* the server-side event still reports the order */
      })
    return () => {
      cancelled = true
    }
  }, [sessionId])

  return (
    <>
      <Seo
        title="Payment received"
        description="Your Sthuthi Technologies booking is confirmed."
        path="/checkout/success"
        noIndex
      />
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 py-24 text-center">
        <CheckCircle weight="fill" className="size-10 text-brand-orange" />
        <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">Payment received.</h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
          Thanks for booking. Stripe has emailed your receipt, and we'll email you within one business day,
          India Standard Time, to agree levels, cohort dates and your roster.
        </p>
        <p className="mt-3 max-w-md text-[13px] text-muted-foreground">
          Full refund if you cancel 14 or more days before your cohort starts. See the{" "}
          <Link to="/legal/terms-of-service" className="underline underline-offset-4">Terms of Service</Link>.
        </p>
        <Button
          size="lg"
          className="mt-8 h-11 bg-brand-orange px-5 text-[13px] font-semibold text-brand-orange-ink hover:bg-brand-orange/90"
          nativeButton={false}
          render={<Link to="/">Back to the homepage</Link>}
        />
      </section>
    </>
  )
}
