import { Link } from "react-router-dom"
import { ArrowUpRight } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { Reveal } from "@/components/site/reveal"
import { LogoTile } from "@/components/site/logo-tile"
import { ClosingCta } from "@/components/site/closing-cta"
import { CASE_STUDIES } from "@/lib/case-studies"

export function CaseStudiesIndexPage() {
  const studies = [...CASE_STUDIES].sort((a, b) => a.order - b.order)

  return (
    <>
      <Seo
        title="Claude Code Certification Case Studies"
        description="How ShelVey AI, Amro Agentic AI, Kenect AI and The Payzon certified their engineers on Claude Code with Sthuthi: cohort sizes, dates, focus and outcomes."
        path="/case-studies"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Claude Code certification case studies",
            url: `${SITE_URL}/case-studies`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Case studies", item: `${SITE_URL}/case-studies` },
            ],
          },
        ]}
      />
      <PageHeader
        kicker="Case studies"
        title="Four organisations, 405 people certified on Claude Code."
        description="Every cohort we've run so far, in the order they happened. Details are published with each client's written consent; commercial terms are not."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {studies.map((s, i) => (
              <Reveal key={s.slug} delayMs={i * 60}>
                <Link
                  to={`/case-studies/${s.slug}`}
                  className="group flex h-full flex-col gap-4 border border-border bg-card p-6 transition-colors hover:border-brand-orange"
                >
                  <div className="flex items-start justify-between gap-4">
                    <LogoTile
                      src={`/clients/${s.logo}`}
                      alt={s.clientName}
                      fallback={s.clientName}
                      className="h-14 w-14 shrink-0"
                      imgClassName="h-3/4 w-3/4"
                    />
                    <ArrowUpRight weight="bold" className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand-orange" />
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-orange">{s.sector}</p>
                  <h2 className="font-heading text-xl font-bold tracking-tight">{s.headline}</h2>
                  <p className="text-[14px] leading-relaxed text-muted-foreground">
                    {s.batches.reduce((n, b) => n + b.people, 0)} people · {s.batches.length === 1 ? "1 cohort" : `${s.batches.length} cohorts`} · {s.batches[0].dates.split("–")[0].trim()}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ClosingCta
        title="Planning a cohort of your own?"
        description="Tell us how many engineers and which teams. We'll scope a pilot and quote it on one call."
        buttonLabel="Scope a Claude Code pilot"
        to="/contact?reason=book-track&track=Claude%20Code"
      />
    </>
  )
}
