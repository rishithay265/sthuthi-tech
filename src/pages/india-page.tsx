import { Link, Navigate, useParams } from "react-router-dom"
import { ArrowRight, ArrowUpRight, CheckCircle } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { Reveal } from "@/components/site/reveal"
import { ClosingCta } from "@/components/site/closing-cta"
import { Button } from "@/components/ui/button"
import { trackEvent } from "@/lib/analytics"
import { getIndiaPage } from "@/lib/india-pages"

export function IndiaPageView() {
  const { slug } = useParams()
  const page = getIndiaPage(slug)

  if (!page) return <Navigate to="/india" replace />

  const path = `/india/${page.slug}`

  return (
    <>
      <Seo
        title={page.metaTitle}
        description={page.metaDescription}
        path={path}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: page.metaTitle,
            description: page.metaDescription,
            areaServed: { "@type": "Country", name: "India" },
            provider: { "@type": "Organization", name: "Sthuthi Technologies", url: SITE_URL },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "India", item: `${SITE_URL}/india` },
              { "@type": "ListItem", position: 3, name: page.h1, item: `${SITE_URL}${path}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: page.faq.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          },
        ]}
      />

      <PageHeader kicker={page.kicker} title={page.h1} description={page.intro}>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button
            size="lg"
            className="h-11 bg-brand-orange px-5 text-[13px] font-semibold text-brand-orange-ink hover:bg-brand-orange/90"
            nativeButton={false}
            onClick={() => trackEvent("cta_click", { location: "india_page", page: page.slug })}
            render={<Link to={page.cta.to}>{page.cta.label}</Link>}
          />
          <Link
            to={page.cta.secondary.to}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground underline underline-offset-4"
          >
            {page.cta.secondary.label}
            <ArrowRight weight="bold" className="size-3.5" />
          </Link>
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
          Independent credential · Not issued by Anthropic
        </p>
      </PageHeader>

      <section className="border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
            {page.stats.map((s, i) => (
              <Reveal key={s.label} delayMs={i * 60} className="bg-background p-6">
                <p className="font-heading text-4xl font-extrabold tracking-tight text-brand-orange">{s.value}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{s.label}</p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">Source: {s.source}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-2xl px-5 text-[15px] leading-relaxed text-muted-foreground sm:px-8">
          {page.sections.map((section) => (
            <div key={section.heading} className="mb-10 last:mb-0">
              <h2 className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4">{p}</p>
              ))}
              {section.bullets && (
                <ul className="mt-4 flex flex-col gap-2.5">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[14px]">
                      <CheckCircle weight="fill" className="mt-0.5 size-4 shrink-0 text-brand-orange" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-heading text-lg font-bold tracking-tight">Frequently asked questions</h2>
          <div className="mt-6 flex flex-col gap-6">
            {page.faq.map((item) => (
              <div key={item.question}>
                <h3 className="font-heading text-[15px] font-bold">{item.question}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border py-12 sm:py-16">
        <div className="mx-auto grid max-w-4xl gap-10 px-5 sm:px-8 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-lg font-bold tracking-tight">Related</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {page.related.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-orange">
                    {r.label}
                    <ArrowUpRight weight="bold" className="size-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold tracking-tight">Sources</h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[13px] text-muted-foreground">
              {page.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ClosingCta
        title={page.cta.label}
        description="Tell us how many people and your timeline. We'll scope it and quote on one call, on India Standard Time."
        buttonLabel={page.cta.label}
        to={page.cta.to}
      />
    </>
  )
}
