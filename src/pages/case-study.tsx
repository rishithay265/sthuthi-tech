import { Link, Navigate, useParams } from "react-router-dom"
import { ArrowRight, CheckCircle, Info, Quotes } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { Reveal } from "@/components/site/reveal"
import { LogoTile } from "@/components/site/logo-tile"
import { ClosingCta } from "@/components/site/closing-cta"
import { getCaseStudy } from "@/lib/case-studies"

const CONTACT = "/contact?reason=book-track&track=Claude%20Code"

export function CaseStudyPage() {
  const { slug } = useParams()
  const study = getCaseStudy(slug)

  if (!study) return <Navigate to="/clients" replace />

  const path = `/case-studies/${study.slug}`

  return (
    <>
      <Seo
        title={study.metaTitle}
        description={study.metaDescription}
        path={path}
        type="article"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: study.headline,
            description: study.metaDescription,
            datePublished: study.publishedAt,
            author: { "@type": "Organization", name: "Sthuthi Technologies" },
            publisher: { "@type": "Organization", name: "Sthuthi Technologies" },
            about: { "@type": "Organization", name: study.clientName, url: study.url },
            mainEntityOfPage: `${SITE_URL}${path}`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Case studies", item: `${SITE_URL}/case-studies` },
              { "@type": "ListItem", position: 3, name: `${study.clientName} case study`, item: `${SITE_URL}${path}` },
            ],
          },
        ]}
      />

      <PageHeader
        kicker={`Case study · ${study.sector}`}
        title={study.headline}
        description={study.summary}
        logo={
          <LogoTile
            src={`/clients/${study.logo}`}
            alt={study.clientName}
            fallback={study.clientName}
            className="h-14 w-14 shrink-0"
            imgClassName="h-3/4 w-3/4"
          />
        }
      />

      <section className="border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
            {study.stats.map((s, i) => (
              <Reveal key={s.label} delayMs={i * 60} className="bg-background p-6">
                <p className="font-heading text-4xl font-extrabold tracking-tight text-brand-orange">{s.value}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {study.disclosure && (
        <section className="border-b border-border py-8">
          <div className="mx-auto flex max-w-4xl gap-3 px-5 sm:px-8">
            <Info weight="duotone" className="mt-0.5 size-5 shrink-0 text-brand-orange" />
            <p className="text-[14px] leading-relaxed text-muted-foreground">{study.disclosure}</p>
          </div>
        </section>
      )}

      {study.quote?.confirmed && (
      <section className="border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal className="border-l-2 border-brand-orange pl-6">
            <Quotes weight="fill" className="size-8 text-brand-orange" />
            <blockquote className="mt-4 font-heading text-lg font-bold leading-relaxed text-foreground sm:text-xl">
              "{study.quote.text}"
            </blockquote>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              {study.quote.name} · {study.quote.title}
            </p>
          </Reveal>
        </div>
      </section>
      )}

      <section className="border-b border-border py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-heading text-2xl font-extrabold tracking-tight">Who took part</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {study.participants.map((p) => (
                <li key={p} className="flex gap-2.5 text-[14px] leading-relaxed">
                  <CheckCircle weight="fill" className="mt-0.5 size-4 shrink-0 text-brand-orange" />
                  <span className="text-muted-foreground">{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[14px] leading-relaxed text-muted-foreground">
              {study.divisionsText}, at the{" "}
              <Link to="/certifications/claude-code" className="text-brand-orange underline underline-offset-4">
                {study.level}
              </Link>
              .
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Focus</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-muted-foreground">
              {study.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delayMs={60}>
            <h2 className="font-heading text-2xl font-extrabold tracking-tight">When</h2>
            <dl className="mt-5 border border-border">
              {study.batches.map((b) => (
                <div key={b.name} className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 text-[13px] last:border-b-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    {b.name} · {b.people} people
                  </dt>
                  <dd className="text-right font-medium">{b.dates}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[14px] leading-relaxed text-muted-foreground">
              Each cohort followed the track's standard format: instructor-led sessions on real code, then a
              proctored, task-based assessment reviewed by a human assessor before a credential was issued.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-heading text-2xl font-extrabold tracking-tight">{study.outcome.heading}</h2>
            {study.outcome.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
            {study.outcome.note && <p className="mt-4 text-[13px] text-muted-foreground">{study.outcome.note}</p>}
            <h2 className="mt-10 font-heading text-2xl font-extrabold tracking-tight">{study.cohortNote.heading}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{study.cohortNote.text}</p>
            <p className="mt-8 text-[13px] text-muted-foreground">{study.excluded}</p>
            <div className="mt-8 flex flex-wrap gap-6">
              <Link to="/certifications/claude-code" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-orange">
                See the Claude Code track
                <ArrowRight weight="bold" className="size-3.5" />
              </Link>
              <Link to="/case-studies" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-muted-foreground hover:text-foreground">
                All case studies
                <ArrowRight weight="bold" className="size-3.5" />
              </Link>
              <Link to={`/clients/${study.clientSlug}`} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-muted-foreground hover:text-foreground">
                {study.clientName} client profile
                <ArrowRight weight="bold" className="size-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ClosingCta
        title="Planning a cohort of your own?"
        description="Tell us how many engineers and which teams. We'll scope a pilot and quote it on one call."
        buttonLabel="Scope a Claude Code pilot"
        to={CONTACT}
      />
    </>
  )
}
