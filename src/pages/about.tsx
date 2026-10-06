import { Link } from "react-router-dom"
import { ArrowUpRight, InstagramLogo, LinkedinLogo } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { SpotlightMascot } from "@/components/site/spotlight-mascot"
import { Reveal } from "@/components/site/reveal"
import { ClosingCta } from "@/components/site/closing-cta"
import { CEO, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/social"

const PRINCIPLES = [
  {
    title: "The tool changes every quarter. The standard shouldn't.",
    body: "Claude Code, Codex, Copilot and Gemini all ship meaningful updates several times a year. Our syllabi get revised on that cadence; the bar for what counts as 'certified' does not move just because a vendor renamed a feature.",
  },
  {
    title: "An assessor, not an algorithm, signs off",
    body: "Automated grading works for multiple-choice. It doesn't work for judging whether an engineer made a defensible call on an ambiguous diff. Every attempt gets a human reviewer with sign-off responsibility.",
  },
  {
    title: "We'd rather fail someone than dilute the credential",
    body: "A certification that everyone passes stops being useful to the people relying on it — hiring managers, clients, auditors. Pass rates are not a metric we optimise for.",
  },
]

const CEO_BIO = [
  "Shalini founded Sthuthi Technologies in June 2026 after five years working with data, revenue and software across financial services, pharma commercial analytics and enterprise software. Her career has been about one thing: turning messy systems into numbers a leadership team can act on, then automating the work so it doesn't have to be done by hand again.",
  "At Moody's Analytics she owned revenue analytics for a portfolio of more than $40M in annual recurring revenue across 500+ enterprise accounts, built the growth and attrition analysis that flagged over $2M in at-risk renewals, and automated contract reconciliation to cut month-end reporting time by about 30%. Before that, at Axtria, she ran Salesforce data operations and sales-performance analytics for pharma clients supporting more than 10,000 sales representatives, and mentored junior analysts. She started as a software engineer at Capgemini, shipping Java, Angular and SQL applications across 10+ production releases.",
  "That mix is why Sthuthi assesses the way it does. Shalini builds with LLM APIs, AI agents, prompt design and the Model Context Protocol (MCP) herself, including a live AI sales agent that qualifies leads and runs multi-step tasks through connected tools. She knows the difference between someone who can demo an AI tool and someone who can ship with it, check its output and measure the result. Our credential is built to test the second.",
]

const CEO_HIGHLIGHTS = [
  { value: "5 yrs", label: "across financial services, pharma analytics and enterprise software" },
  { value: "$40M+", label: "ARR portfolio analysed at Moody's Analytics, 500+ enterprise accounts" },
  { value: "15+", label: "reporting workflows automated with Python and SQL at Axtria" },
  { value: "10+", label: "production releases shipped as a software engineer at Capgemini" },
]

const CEO_CREDENTIALS = [
  "B.Tech, Information Technology, Vel Tech R&D Institute of Science and Technology, Chennai",
  "Large Language Models (LLMs): Application through Production, Databricks",
  "Bravo Award, Axtria Ingenious Insights, for outstanding contribution to client delivery",
]

export function AboutPage() {
  return (
    <>
      <Seo
        title="About"
        description="Sthuthi Technologies runs enterprise training and proctored certification for AI coding and productivity tools. Here's how the credential stays meaningful as the tools change."
        path="/about"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: `${SITE_URL}/about`,
            about: { "@id": `${SITE_URL}/#organization` },
            mainEntity: { "@id": `${SITE_URL}/about#shalini-tomar` },
          },
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": `${SITE_URL}/about#shalini-tomar`,
            name: CEO.name,
            jobTitle: CEO.title,
            image: `${SITE_URL}${CEO.photo}`,
            url: `${SITE_URL}/about`,
            sameAs: [CEO.linkedin],
            worksFor: {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "Sthuthi Technologies",
              sameAs: [INSTAGRAM_URL],
            },
            alumniOf: {
              "@type": "CollegeOrUniversity",
              name: "Vel Tech R&D Institute of Science and Technology",
            },
            knowsAbout: [
              "Large language models",
              "AI agents",
              "Model Context Protocol",
              "Revenue analytics",
              "SQL",
              "Python",
            ],
          },
        ]}
      />
      <PageHeader
        kicker="About Sthuthi"
        title="A certification body for tools that ship updates monthly."
        description="Most workplace training was built for software that changes once a year. AI tools don't. Sthuthi Technologies exists to keep the syllabus and the assessment current without turning the credential into a participation certificate."
      />

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.8fr] lg:items-start">
          <div className="flex flex-col gap-10">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delayMs={i * 70}>
                <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
                  {p.title}
                </h2>
                <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted-foreground sm:text-[15px]">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={100} className="mx-auto w-full max-w-xs">
            <SpotlightMascot
              src="/art/sthuthi-guide-planning.png"
              alt="Sthuthi Technologies program lead reviewing an upcoming cohort"
              label="Program design"
              className="aspect-[4/5] w-full rotate-[-2deg]"
            />
          </Reveal>
        </div>
      </section>

      <section id="leadership" className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-orange">Leadership</p>
            <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
              Who runs Sthuthi
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <Reveal className="mx-auto w-full max-w-sm">
              <figure>
                <picture>
                  <source srcSet={CEO.photoWebp} type="image/webp" />
                  <img
                    src={CEO.photo}
                    alt="Shalini Tomar, Founder and CEO of Sthuthi Technologies"
                    width={800}
                    height={1066}
                    loading="lazy"
                    className="aspect-[3/4] w-full border border-border object-cover"
                  />
                </picture>
                <figcaption className="mt-4">
                  <p className="font-heading text-xl font-bold tracking-tight">{CEO.name}</p>
                  <p className="text-[13px] text-muted-foreground">{CEO.title}, Sthuthi Technologies</p>
                  <div className="mt-4 flex flex-wrap gap-4">
                    <a
                      href={CEO.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-orange"
                    >
                      <LinkedinLogo weight="bold" className="size-4" />
                      LinkedIn
                      <ArrowUpRight weight="bold" className="size-3" />
                    </a>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-orange"
                    >
                      <InstagramLogo weight="bold" className="size-4" />
                      {INSTAGRAM_HANDLE}
                    </a>
                  </div>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="flex flex-col gap-4 text-[14px] leading-relaxed text-muted-foreground sm:text-[15px]">
                {CEO_BIO.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-px border border-border bg-border">
                {CEO_HIGHLIGHTS.map((h) => (
                  <div key={h.value} className="bg-background p-4">
                    <dt className="font-heading text-2xl font-extrabold tracking-tight text-foreground">{h.value}</dt>
                    <dd className="mt-1 text-[12px] leading-snug text-muted-foreground">{h.label}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Education, certification and recognition
              </h3>
              <ul className="mt-3 flex flex-col gap-2 text-[14px] leading-relaxed">
                {CEO_CREDENTIALS.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 bg-brand-orange" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
              Where we operate
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Cohorts run remotely by default, with on-site delivery available
              for teams who want the assessment proctored in person. Custom
              tracks are scoped over a call before anything is scheduled —
              see{" "}
              <Link to="/custom-certification" className="text-brand-orange underline underline-offset-4">
                how that works
              </Link>
              . For cohort photos, new resources and programme news, follow us on{" "}
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-brand-orange underline underline-offset-4">
                Instagram ({INSTAGRAM_HANDLE})
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <ClosingCta
        title="Want to see the syllabus for a specific tool?"
        description="We'll walk you through what's actually assessed before you commit a cohort to it."
      />
    </>
  )
}
