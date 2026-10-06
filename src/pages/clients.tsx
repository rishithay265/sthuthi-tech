import { Link } from "react-router-dom"
import { ArrowUpRight } from "@phosphor-icons/react"
import { Seo } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { LogoTile } from "@/components/site/logo-tile"
import { Reveal } from "@/components/site/reveal"
import { ClosingCta } from "@/components/site/closing-cta"
import { CLIENTS } from "@/lib/site-data"
import { getCaseStudyForClient } from "@/lib/case-studies"

export function ClientsPage() {
  return (
    <>
      <Seo
        title="Clients"
        description="Organisations running an active or completed AI-tool certification cohort with Sthuthi Technologies."
        path="/clients"
      />
      <PageHeader
        kicker="On record"
        title="Who's run a cohort with us."
        description="Four organisations, 405 employees certified on Claude Code. Read the supplied client testimonials, cohort sizes, training dates and case studies. Commercial terms and pricing remain confidential."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {CLIENTS.map((client, i) => (
              <Reveal key={client.name} delayMs={i * 60}>
                <Link
                  to={`/clients/${client.slug}`}
                  className="group flex h-full flex-col gap-5 border border-border bg-card p-6 transition-colors hover:border-brand-orange"
                >
                  <div className="flex items-start justify-between gap-4">
                    <LogoTile
                      src={`/clients/${client.file}`}
                      alt={client.name}
                      fallback={client.name}
                      className="h-14 w-14 shrink-0"
                      imgClassName="h-3/4 w-3/4"
                    />
                    <ArrowUpRight
                      weight="bold"
                      className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand-orange"
                    />
                  </div>

                  <div className="flex-1">
                    <p className="font-heading text-lg font-bold tracking-tight">
                      {client.name}
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                      {client.description}
                    </p>
                    {getCaseStudyForClient(client.slug) && (
                      <p className="mt-4 text-sm font-semibold">
                        {getCaseStudyForClient(client.slug)!.batches.reduce((total, batch) => total + batch.people, 0)} employees certified on Claude Code
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    <span className="text-brand-orange">{getCaseStudyForClient(client.slug) ? "Profile & case study" : "View profile & certificate"}</span>
                    <span>{new URL(client.url).hostname.replace("www.", "")}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={CLIENTS.length * 60} className="mt-10 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
            Company descriptions are drawn from each organisation's own site. Programme details and
            testimonials are published from the supplied client brief. Reported outcomes are attributed
            to the client, and are not guarantees. Commercial arrangements remain private.
          </Reveal>
        </div>
      </section>

      <ClosingCta
        title="Want a fuller reference?"
        description="Cohort size, track, or a direct introduction to the team that ran it — ask, and we'll check with the client first."
      />
    </>
  )
}
