import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { LogoTile } from "@/components/site/logo-tile"
import { CASE_STUDIES, type CaseStudy } from "@/lib/case-studies"

export function ClientTestimonial({ study }: { study: CaseStudy }) {
  if (!study.quote?.confirmed) return null
  const people = study.batches.reduce((total, batch) => total + batch.people, 0)
  return (
    <article className="grid gap-7 border-t border-border py-8 sm:py-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12">
      <div>
        <div className="flex items-center gap-4">
          <LogoTile src={`/clients/${study.logo}`} alt={study.clientName}
            fallback={study.clientName} className="h-16 w-16 shrink-0" imgClassName="h-3/4 w-3/4" />
          <h3 className="font-heading text-xl font-bold tracking-tight">{study.clientName}</h3>
        </div>
        <p className="mt-5 text-sm font-semibold">{people} employees certified · {study.batches.length === 1 ? "One cohort" : "Two cohorts"}</p>
        <dl className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
          {study.batches.map(batch => (
            <div key={batch.name}>
              <dt className="font-medium text-foreground">{batch.name} · {batch.people} employees</dt>
              <dd>{batch.dates}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Claude Code Certified Practitioner<br />Independent credential issued by Sthuthi Technologies.
        </p>
        <Button variant="link" nativeButton={false} className="mt-4 h-auto justify-start p-0 text-brand-orange underline"
          render={<Link to={`/case-studies/${study.slug}`}>Read the {study.clientName} case study</Link>} />
      </div>
      <figure className="min-w-0 border-l-2 border-brand-orange pl-5 sm:pl-7">
        <blockquote className="text-[15px] leading-relaxed text-foreground sm:text-base">
          <p>“{study.quote.text}”</p>
        </blockquote>
        <figcaption className="mt-5 text-sm leading-relaxed">
          <span className="block font-semibold">{study.quote.name}</span>
          <span className="block text-muted-foreground">{study.quote.title}</span>
        </figcaption>
        {study.outcome.note && (
          <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            Payzon reported a 35% reduction in code review turnaround time and increased test coverage within
            30 days of its first cohort. {study.outcome.note}
          </p>
        )}
        {study.disclosure && <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{study.disclosure}</p>}
      </figure>
    </article>
  )
}

export function ClientTestimonials() {
  const studies = CASE_STUDIES.filter(study => study.quote?.confirmed)
  const employees = studies.reduce((total, study) =>
    total + study.batches.reduce((count, batch) => count + batch.people, 0), 0)
  const cohorts = studies.reduce((total, study) => total + study.batches.length, 0)
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="border-b border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 id="testimonials-heading" className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            What client teams said about the programme.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            {studies.length} organisations, {employees} employees certified on Claude Code across {cohorts} cohorts, from January to June
            2026. Client accounts below describe their own experience, not guaranteed outcomes for another team.
          </p>
        </div>
        {studies.map(study => <ClientTestimonial key={study.slug} study={study} />)}
      </div>
    </section>
  )
}
