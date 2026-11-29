import { Link } from "react-router-dom"
import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { Reveal } from "@/components/site/reveal"
import { ClosingCta } from "@/components/site/closing-cta"
import { INDIA_PAGES } from "@/lib/india-pages"

const link = "text-brand-orange underline underline-offset-4"

const FAQ = [
  {
    question: "Where can I learn Claude Code in India?",
    answer:
      "Anthropic's free Claude Code courses are open to anyone in India. For a team or a college batch that needs an assessed, verifiable credential, Sthuthi Technologies runs Claude Code programmes from India, remotely or on-site, scheduled on IST.",
  },
  {
    question: "Is Claude Code certification available in India?",
    answer:
      "Yes. Anthropic's own exams are only bookable by Claude Partner Network organisations. Sthuthi's independent Claude Code certification is open to any Indian company or college, and ends in an assessed task with a credential ID employers can verify.",
  },
  {
    question: "How much does Claude Code training cost in India?",
    answer:
      "List prices are in USD: from $599 per engineer for the Claude Code track and from $99 per student. We also quote in INR per cohort for companies and per batch for colleges, based on headcount and level.",
  },
  {
    question: "Is the training online?",
    answer:
      "Remote by default, in live instructor-led sessions on IST with async modules in between. On-site delivery is available by arrangement, including in-person proctoring of the assessment.",
  },
  {
    question: "Is a Sthuthi credential valid for Indian employers?",
    answer:
      "It's an independent credential, not an Anthropic certification, and we say so on the certificate. Its value is that it's checkable: each one carries a unique ID that an employer's HR team can verify with us, and that candidates can list on their résumé and LinkedIn profile.",
  },
]

export function IndiaIndexPage() {
  return (
    <>
      <Seo
        title="Claude Code Training in India for Teams and Colleges"
        description="India-based Claude Code training and certification for IT services firms and engineering colleges, delivered remotely or on-site and scheduled on IST."
        path="/india"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Claude Code training and certification in India",
            serviceType: "AI coding tool training and certification",
            provider: { "@id": `${SITE_URL}/#organization` },
            areaServed: { "@type": "Country", name: "India" },
            audience: [
              { "@type": "Audience", audienceType: "IT services companies" },
              { "@type": "EducationalAudience", educationalRole: "student" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          },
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
        title="Claude Code training in India, for teams and colleges."
        description="Sthuthi Technologies operates from India. We run Claude Code programmes for IT services companies and engineering colleges, on India Standard Time, ending in an assessed task and a credential employers can verify."
      />

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-2">
          {INDIA_PAGES.map((p, i) => (
            <Reveal key={p.slug} delayMs={i * 60}>
              <Link
                to={`/india/${p.slug}`}
                className="group flex h-full flex-col border border-border bg-card p-6 transition-colors hover:border-brand-orange"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-orange">{p.kicker}</p>
                  <ArrowUpRight
                    weight="bold"
                    className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand-orange"
                  />
                </div>
                <h2 className="mt-3 font-heading text-xl font-bold tracking-tight">{p.h1}</h2>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{p.metaDescription}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
              For IT services companies
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Clients increasingly ask whether delivery teams use AI coding tools safely. A cohort gives your engineers a
              shared way of working with Claude Code, and the credential gives your account teams something checkable to
              show. Programmes run at Practitioner level on real repositories, typically 2 to 4 weeks per cohort.
            </p>
            <Link to="/india/it-services-companies" className={`mt-4 inline-block text-[14px] font-semibold ${link}`}>
              Claude Code certification for IT services companies
            </Link>
          </Reveal>
          <Reveal delayMs={60}>
            <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
              For engineering colleges
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              A Foundations-level programme run with the placement cell, sized for a whole batch, with a lighter
              scenario-based assessment and the same verifiable credential format. It's built to give final-year
              students something concrete to show recruiters.
            </p>
            <Link to="/india/engineering-colleges" className={`mt-4 inline-block text-[14px] font-semibold ${link}`}>
              Claude Code programme for engineering colleges
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
              Claude Code certification in India, assessed on real repos
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Anthropic's own Claude exams can only be booked by Claude Partner Network organisations, which rules out
              most Indian companies and every college. Our{" "}
              <Link to="/certifications/claude-code" className={link}>
                Claude Code certification
              </Link>{" "}
              is independent and open to anyone. Engineers complete a proctored task in a live repository, and a human
              assessor reviews how they scoped it, reviewed the diff and set permissions.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                "Every credential has a unique ID in the format ST-TOOL-YEAR-SEQ.",
                "HR teams can verify any credential instantly at sthuthi-tech.com/verify.",
                "Holders can list the credential and its ID on their résumé and LinkedIn profile.",
                "It's clearly labelled as independent, not an Anthropic certification.",
              ].map((item) => (
                <li key={item} className="flex gap-2.5 text-[14px] leading-relaxed">
                  <CheckCircle weight="fill" className="mt-0.5 size-4 shrink-0 text-brand-orange" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-3">
          <Reveal>
            <h2 className="font-heading text-xl font-bold tracking-tight">Where we deliver</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              Our team is based in India. Cohorts run remotely across the country by default, and we deliver on-site,
              including in-person proctoring, by arrangement. Tell us your city on the scoping call.
            </p>
          </Reveal>
          <Reveal delayMs={60}>
            <h2 className="font-heading text-xl font-bold tracking-tight">Scheduled on IST</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              Live sessions are scheduled on India Standard Time around your working day or the college timetable, with
              async modules in between so engineers aren't pulled off delivery for whole days.
            </p>
          </Reveal>
          <Reveal delayMs={120}>
            <h2 className="font-heading text-xl font-bold tracking-tight">Pricing</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              List prices are in USD and can be booked online: the Claude Code track is from $599 per engineer, and
              student batches are from $99 per student. We also quote in INR per cohort for companies and per batch
              for colleges, based on headcount and level.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-heading text-lg font-bold tracking-tight">Frequently asked questions</h2>
          <div className="mt-6 flex flex-col gap-6">
            {FAQ.map((item) => (
              <div key={item.question}>
                <h3 className="font-heading text-[15px] font-bold">{item.question}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        title="Not sure which programme fits?"
        description="Tell us whether you're training students or employees, and how many. We'll point you to the right one."
      />
    </>
  )
}
