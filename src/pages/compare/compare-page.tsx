import { Link, Navigate, useParams } from "react-router-dom"
import { ArrowRight, ArrowUpRight, Info } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { Reveal } from "@/components/site/reveal"
import { ClosingCta } from "@/components/site/closing-cta"
import { Button } from "@/components/ui/button"
import { trackEvent } from "@/lib/analytics"
import { COMPARE_VERIFIED_ON, STHUTHI_LIMITS, getComparePage } from "@/lib/compare-data"

const TEAM_CONTACT = "/contact?reason=book-track&track=Claude%20Code"
const STUDENT_CONTACT = "/contact?reason=book-track&track=Claude%20Code%20(students)"

export function ComparePage() {
  const { slug } = useParams()
  const page = getComparePage(slug)

  if (!page) return <Navigate to="/compare" replace />

  const forStudents = page.slug === "claude-code-courses-for-students"
  const path = `/compare/${page.slug}`

  return (
    <>
      <Seo
        title={page.metaTitle}
        description={page.metaDescription}
        path={path}
        type="article"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: page.h1,
            description: page.metaDescription,
            datePublished: "2026-10-06",
            dateModified: "2026-10-06",
            author: { "@type": "Organization", name: "Sthuthi Technologies" },
            publisher: { "@type": "Organization", name: "Sthuthi Technologies" },
            mainEntityOfPage: `${SITE_URL}${path}`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE_URL}/compare` },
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

      <PageHeader kicker={page.kicker} title={page.h1}>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
          Competitor facts checked {COMPARE_VERIFIED_ON}
        </p>
      </PageHeader>

      <section className="border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal className="border border-brand-orange bg-secondary/40 p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-orange">The short version</p>
            <p className="mt-3 text-[15px] leading-relaxed">{page.tldr}</p>
          </Reveal>

          <Reveal delayMs={60} className="prose-content mt-10 overflow-x-auto">
            {page.table.heading && (
              <h2 className="mb-4 font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {page.table.heading}
              </h2>
            )}
            <table className="blog-table min-w-[640px]">
              <thead>
                <tr>
                  {page.table.headers.map((h, i) => (
                    <th key={`${h}-${i}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={`${row[0]}-${i}`} className={i === 0 ? "font-semibold text-foreground" : undefined}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {page.table.caption && (
              <p className="mt-2 text-[12px] text-muted-foreground">{page.table.caption}</p>
            )}
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border py-12 sm:py-16">
        <div className="prose-content mx-auto max-w-2xl px-5 text-[15px] leading-relaxed text-muted-foreground sm:px-8">
          {page.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-5">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">Who each option is best for</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {page.bestFor.map((b, i) => (
              <Reveal key={b.who} delayMs={i * 60} className="border border-border p-6">
                <h3 className="font-heading font-bold">{b.who}</h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-muted-foreground">
                  {b.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex gap-4 border border-dashed border-border p-6">
            <Info weight="duotone" className="mt-0.5 size-6 shrink-0 text-brand-orange" />
            <div>
              <h3 className="font-heading font-bold">What to know about us before you compare</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-muted-foreground">
                {STHUTHI_LIMITS.map((limit) => (
                  <li key={limit}>{limit}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              size="lg"
              className="h-11 bg-brand-orange px-5 text-[13px] font-semibold text-brand-orange-ink hover:bg-brand-orange/90"
              nativeButton={false}
              onClick={() => trackEvent("cta_click", { location: "compare_page", page: page.slug })}
              render={
                <Link to={forStudents ? STUDENT_CONTACT : TEAM_CONTACT}>
                  {forStudents ? "Plan a batch for your students" : "Scope a Claude Code pilot"}
                </Link>
              }
            />
            <Link
              to={forStudents ? "/certifications/claude-code-students" : "/certifications/claude-code"}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-orange"
            >
              {forStudents ? "See the student programme" : "See the team programme"}
              <ArrowRight weight="bold" className="size-3.5" />
            </Link>
          </div>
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
              <li>
                <Link to="/compare" className="text-[13px] text-muted-foreground underline underline-offset-4 hover:text-foreground">
                  All comparisons
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold tracking-tight">Sources</h2>
            <p className="mt-2 text-[12px] text-muted-foreground">Checked on {COMPARE_VERIFIED_ON}. Details can change, so confirm with each provider.</p>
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
        title={forStudents ? "Planning a Claude Code programme for your students?" : "Not sure which route fits your team?"}
        description={
          forStudents
            ? "Tell us the batch size and the semester you're aiming for. We'll scope it and quote on one call."
            : "Tell us how many engineers and what you need to prove. We'll say honestly whether our track, Anthropic's, or something else fits."
        }
        buttonLabel={forStudents ? "Plan a batch for your students" : "Talk to a program lead"}
        to={forStudents ? STUDENT_CONTACT : TEAM_CONTACT}
      />
    </>
  )
}
