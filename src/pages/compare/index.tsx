import { Link } from "react-router-dom"
import { ArrowUpRight } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { Reveal } from "@/components/site/reveal"
import { ClosingCta } from "@/components/site/closing-cta"
import { COMPARE_PAGES, COMPARE_VERIFIED_ON } from "@/lib/compare-data"

export function CompareIndexPage() {
  return (
    <>
      <Seo
        title="Compare Claude Code Certification and Training Options"
        description="Honest, dated comparisons of Claude Code certification and training: Anthropic's courses and exams, course certificates, team workshops and Sthuthi's assessed track."
        path="/compare"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Compare Claude Code certification and training options",
            url: `${SITE_URL}/compare`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE_URL}/compare` },
            ],
          },
        ]}
      />
      <PageHeader
        kicker="Compare"
        title="Claude Code certification and training, compared honestly."
        description={`We name the alternatives, say where they're better than us, and date every competitor fact. Last checked ${COMPARE_VERIFIED_ON}.`}
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {COMPARE_PAGES.map((page, i) => (
              <Reveal key={page.slug} delayMs={i * 60}>
                <Link
                  to={`/compare/${page.slug}`}
                  className="group flex h-full flex-col border border-border bg-card p-6 transition-colors hover:border-brand-orange"
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-orange">{page.kicker}</p>
                    <ArrowUpRight weight="bold" className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand-orange" />
                  </div>
                  <h2 className="mt-3 font-heading text-xl font-bold tracking-tight">{page.h1}</h2>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{page.metaDescription}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ClosingCta
        title="Want a straight answer on which route fits?"
        description="Tell us what you need to prove and to whom. We'll say honestly whether our track or someone else's is the better fit."
      />
    </>
  )
}
