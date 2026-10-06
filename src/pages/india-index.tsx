import { Link } from "react-router-dom"
import { ArrowUpRight } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { Reveal } from "@/components/site/reveal"
import { ClosingCta } from "@/components/site/closing-cta"
import { INDIA_PAGES } from "@/lib/india-pages"

export function IndiaIndexPage() {
  return (
    <>
      <Seo
        title="Claude Code Certification in India"
        description="Claude Code certification from an India-based provider, for engineering colleges and IT services companies. Proctored, verifiable, scheduled on IST."
        path="/india"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "India", item: `${SITE_URL}/india` },
            ],
          },
        ]}
      />
      <PageHeader
        kicker="India"
        title="Claude Code certification in India."
        description="Sthuthi Technologies operates from India. We run Claude Code programmes for engineering colleges and for IT services companies, on India Standard Time."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 sm:px-8">
          {INDIA_PAGES.map((p, i) => (
            <Reveal key={p.slug} delayMs={i * 60}>
              <Link
                to={`/india/${p.slug}`}
                className="group flex h-full flex-col border border-border bg-card p-6 transition-colors hover:border-brand-orange"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-orange">{p.kicker}</p>
                  <ArrowUpRight weight="bold" className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand-orange" />
                </div>
                <h2 className="mt-3 font-heading text-xl font-bold tracking-tight">{p.h1}</h2>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{p.metaDescription}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <ClosingCta
        title="Not sure which programme fits?"
        description="Tell us whether you're training students or employees, and how many. We'll point you to the right one."
      />
    </>
  )
}
