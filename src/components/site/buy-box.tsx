import { useState } from "react"
import { Link } from "react-router-dom"
import { CheckCircle, Minus, Plus, ShieldCheck, WarningCircle } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { measure, pixelRefs, trackEvent } from "@/lib/analytics"
import { MAX_SEATS, QUOTE_LINE, formatUsd, priceLine, productBySku } from "@/lib/products"

interface BuyBoxProps {
  sku: string
  /** Where the "custom quote" link goes (usually the page's existing contact CTA). */
  quoteHref: string
  /** Analytics location label. */
  location: string
  className?: string
}

/**
 * Price + seat picker + Stripe Checkout button for one product.
 * The price shown comes from src/lib/products.ts, the same catalog the server
 * and the product feed use; the server re-reads the price from Stripe.
 */
export function BuyBox({ sku, quoteHref, location, className = "" }: BuyBoxProps) {
  const product = productBySku(sku)
  const [seats, setSeats] = useState(1)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  if (!product) return null

  const setClamped = (n: number) => setSeats(Math.min(MAX_SEATS, Math.max(1, Math.round(n) || 1)))
  const unitLabel = seats === 1 ? product.unit : `${product.unit}s`

  async function buy() {
    if (!product) return
    setBusy(true)
    setError("")
    trackEvent("begin_checkout", { sku: product.sku, seats, value: (product.unitAmount * seats) / 100, currency: "USD", location })
    measure("checkout_started", {
      type: "contents",
      amount: product.unitAmount * seats,
      currency: "USD",
      contents: [
        { id: product.sku, name: product.title, content_type: "product", quantity: seats, amount: product.unitAmount, currency: "USD" },
      ],
    })
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sku: product.sku, quantity: seats, ...pixelRefs() }),
      })
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; url?: string; error?: string }
      if (!res.ok || !body.ok || !body.url) {
        setError(body.error ?? "Couldn't start checkout just now. Please try again shortly.")
        setBusy(false)
        return
      }
      window.location.assign(body.url)
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.")
      setBusy(false)
    }
  }

  return (
    <div className={`border border-border bg-card p-5 sm:p-6 ${className}`} data-product-sku={product.sku}>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Book online</p>
      <p className="mt-2 font-heading text-3xl font-bold tracking-tight" data-product-price={product.unitAmount}>
        {formatUsd(product.unitAmount)}
        <span className="ml-2 font-sans text-[14px] font-medium tracking-normal text-muted-foreground">per {product.unit}</span>
      </p>
      <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
        {priceLine(product)} {QUOTE_LINE} Plus applicable tax.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center border border-border" role="group" aria-label={`Number of ${product.unit}s`}>
          <button
            type="button"
            className="flex size-10 items-center justify-center hover:bg-muted disabled:opacity-40"
            onClick={() => setClamped(seats - 1)}
            disabled={seats <= 1 || busy}
            aria-label={`One fewer ${product.unit}`}
          >
            <Minus weight="bold" className="size-3.5" />
          </button>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_SEATS}
            value={seats}
            onChange={(e) => setClamped(Number(e.target.value))}
            disabled={busy}
            className="h-10 w-16 border-x border-border bg-transparent text-center text-[14px] font-semibold [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            aria-label={`${product.unit}s`}
          />
          <button
            type="button"
            className="flex size-10 items-center justify-center hover:bg-muted disabled:opacity-40"
            onClick={() => setClamped(seats + 1)}
            disabled={seats >= MAX_SEATS || busy}
            aria-label={`One more ${product.unit}`}
          >
            <Plus weight="bold" className="size-3.5" />
          </button>
        </div>
        <span className="text-[13px] text-muted-foreground">{unitLabel}</span>
      </div>

      <Button
        size="lg"
        className="mt-4 h-11 w-full bg-brand-orange px-5 text-[13px] font-semibold text-brand-orange-ink hover:bg-brand-orange/90"
        onClick={buy}
        disabled={busy}
      >
        {busy ? "Opening secure checkout…" : `Buy ${seats} ${seats === 1 ? "seat" : "seats"} — ${formatUsd(product.unitAmount * seats)}`}
      </Button>

      {error && (
        <p role="alert" className="mt-3 flex items-start gap-1.5 text-[13px] text-destructive">
          <WarningCircle weight="fill" className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      )}

      <p className="mt-3 flex items-center gap-1.5 text-[12px] text-muted-foreground">
        <ShieldCheck weight="fill" className="size-3.5 shrink-0" />
        Secure payment by Stripe. Full refund up to 14 days before your cohort starts.
      </p>
      <Link
        to={quoteHref}
        onClick={() => trackEvent("cta_click", { location: `${location}_quote` })}
        className="mt-3 inline-block text-[13px] font-semibold text-foreground underline underline-offset-4"
      >
        Larger cohort or higher level? Get a custom quote
      </Link>
    </div>
  )
}

interface BookSectionProps extends Omit<BuyBoxProps, "className"> {
  title: string
  points: string[]
}

/** Full-width "Book online" band: what's included on the left, the buy box on the right. Anchor: #book. */
export function BookSection({ title, points, ...buy }: BookSectionProps) {
  return (
    <section id="book" className="scroll-mt-24 border-b border-border py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Pricing</p>
          <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
          <ul className="mt-6 flex flex-col gap-3">
            {points.map((point) => (
              <li key={point} className="flex gap-2.5 text-[14px] leading-relaxed">
                <CheckCircle weight="fill" className="mt-0.5 size-4 shrink-0 text-brand-orange" />
                <span className="text-muted-foreground">{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <BuyBox {...buy} />
      </div>
    </section>
  )
}
