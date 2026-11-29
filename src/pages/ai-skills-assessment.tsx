import { Link } from "react-router-dom"
import { CheckCircle } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { Reveal } from "@/components/site/reveal"
import { ClosingCta } from "@/components/site/closing-cta"
import { CohortProof } from "@/components/site/cohort-proof"
import { TRACKS } from "@/lib/site-data"
import { BookSection } from "@/components/site/buy-box"
import { productBySku, productJsonLd } from "@/lib/products"

const link = "text-brand-orange underline underline-offset-4"
const WORKERA =
  "https://www.prnewswire.com/news-releases/only-13-of-enterprise-employees-possess-the-critical-skills-to-understand-and-work-with-ai-agents-workera-report-finds-302777709.html"
const CONTACT = "/contact?reason=book-track"
const PRODUCT = productBySku("STH-AI-SKILLS-ASSESSMENT")!

const METHOD = [
  { title: "A real task in the real tool", body: "Each person works inside the AI tool they use at work, on a scoped task built around their role, not a multiple-choice quiz about the tool." },
  { title: "Watched, not self-reported", body: "The attempt is proctored, so the result reflects what the person did, not what they believe they can do." },
  { title: "Reviewed by a human assessor", body: "An assessor reviews every attempt, pass or fail, and judges the decisions that matter: how the task was framed, what was accepted, what was checked." },
  { title: "Levelled by role", body: "Foundations, Practitioner and Expert map to different responsibilities, so a new hire and a senior engineer aren't held to the same bar." },
]

const CHECKS = [
  { title: "Is it proctored?", body: "If nobody observes the attempt, you're measuring effort and honesty, not skill." },
  { title: "Is the task realistic?", body: "A task inside the actual tool, close to the person's real work, tells you more than questions about the tool." },
  { title: "Does a human review it?", body: "Automated scoring handles right answers. Judgment calls, like whether a change quietly widened its scope, need a person." },
  { title: "Are there levels?", body: "One pass mark for everyone either fails new hires or flatters senior staff. Look for levels tied to roles." },
  { title: "Can a third party verify it?", body: "A credential should carry an ID that an employer, client or auditor can check with the issuer." },
  { title: "How often is it refreshed?", body: "AI tools change every few months. Ask how often the syllabus and the assessment are revised." },
]

const FAQ = [
  {
    question: "What is an AI skills assessment?",
    answer:
      "A way of checking whether someone can actually use an AI tool well at work. The most reliable versions observe the person doing a realistic task in the tool, rather than asking them to rate themselves or answer questions about it.",
  },
  {
    question: "How do you assess employees' AI skills?",
    answer:
      "Give each person a scoped task in the AI tool they use, observe the attempt, and have an assessor review the decisions they made. Self-assessments are unreliable: Workera's 2026 benchmark found only 11% of employees rate their own skill level accurately.",
  },
  {
    question: "Which tools can you assess?",
    answer:
      "Claude Code, OpenAI Codex, GitHub Copilot, Gemini and Cursor have published tracks. We also build custom assessments for internal or proprietary AI tools.",
  },
  {
    question: "What do we get at the end?",
    answer:
      "A result for each person, a credential with a unique ID for each pass, and a team summary you can compare against your rollout goals. We share a sample on the scoping call.",
  },
  {
    question: "How much does it cost?",
    answer: "From $199 per person assessed, plus applicable tax, and you can book online on this page. Final price is quoted per cohort based on headcount, tools and levels, so for a larger group we give you a number on the scoping call.",
  },
]

export function AiSkillsAssessmentPage() {
  return (
    <>
      <Seo
        title="AI Skills Assessment for Employees: Only 11% Self-Rate Right"
        description="Most employees misjudge their own AI skills. How a task-based, proctored AI skills assessment shows who can really use the tools, by role and level."
        path="/ai-skills-assessment"
        structuredData={[
          productJsonLd(PRODUCT),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "AI skills assessment for employees",
            serviceType: "Proctored, task-based AI tool skills assessment",
            provider: { "@id": `${SITE_URL}/#organization` },
            audience: { "@type": "Audience", audienceType: "Employers and engineering teams" },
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
              { "@type": "ListItem", position: 2, name: "AI skills assessment", item: `${SITE_URL}/ai-skills-assessment` },
            ],
          },
        ]}
      />
      <PageHeader
        kicker="AI skills assessment for employees"
        title="Find out who can really use the AI tools, not who says they can."
        description="A task-based, proctored assessment inside the tools your people already use, reviewed by a human assessor. Watched, not quizzed, and levelled by role."
      />

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
              Self-assessment doesn't work for AI skills
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Workera's{" "}
              <a href={WORKERA} target="_blank" rel="noreferrer" className={link}>
                2026 AI Skills Enterprise Benchmark Report
              </a>
              , based on 88,753 assessments across 32,422 people, found that only 11% of employees can accurately assess
              their own skill level. Yet 85% of L&D leaders say they're confident in the self-reported data they collect.
              The same report found only 13% of employees tested as "Accomplished" in agentic AI skills before any
              upskilling.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Usage dashboards have the same blind spot: they show who opened the tool, not who uses it well. We wrote
              about both problems in{" "}
              <Link to="/blog/self-assessment-accuracy" className={link}>
                why self-assessment fails
              </Link>{" "}
              and{" "}
              <Link to="/blog/usage-vs-proficiency" className={link}>
                usage vs proficiency
              </Link>
              .
            </p>
          </Reveal>
          <Reveal delayMs={80} className="grid content-start gap-px overflow-hidden border border-border bg-border">
            {[
              ["11%", "of employees rate their own skill level accurately"],
              ["85%", "of L&D leaders trust their self-reported skills data"],
              ["13%", "of employees tested Accomplished in agentic AI skills"],
            ].map(([value, label]) => (
              <div key={value} className="bg-background p-5">
                <p className="font-heading text-4xl font-extrabold tracking-tight text-brand-orange">{value}</p>
                <p className="mt-1 text-[14px] text-muted-foreground">{label}</p>
              </div>
            ))}
            <p className="bg-background px-5 pb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              Source: Workera, 2026
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">How the assessment works</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              The same method sits behind every track we run, whichever tool your team uses.
            </p>
          </Reveal>
          <ol className="mt-10 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
            {METHOD.map((m, i) => (
              <li key={m.title} className="bg-background">
                <Reveal delayMs={i * 60} className="h-full p-6">
                  <span className="font-mono text-sm text-brand-orange">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-heading font-bold">{m.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{m.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[14px] leading-relaxed text-muted-foreground">
            Tools with published tracks:{" "}
            {TRACKS.map((t, i) => (
              <span key={t.slug}>
                <Link to={`/certifications/${t.slug}`} className={link}>
                  {t.tool}
                </Link>
                {i < TRACKS.length - 1 ? ", " : ". "}
              </span>
            ))}
            Using an internal tool?{" "}
            <Link to="/custom-certification" className={link}>
              We build custom assessments
            </Link>
            .
          </p>
        </div>
      </section>

      <CohortProof />
      <BookSection
        sku={PRODUCT.sku}
        quoteHref={CONTACT}
        location="ai_skills_assessment_book"
        title="Book AI skills assessments online."
        points={[
          "Each person does a proctored, role-based task inside the AI tool they already use, reviewed by a human assessor.",
          "Claude Code, Codex, GitHub Copilot, Gemini and Cursor have published tracks; custom internal tools are scoped separately.",
          "You get a result for each person, a credential with a unique ID for each pass, and a team summary.",
          "After payment we agree tools, roles and levels with you before anyone is assessed.",
        ]}
      />

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
              Choosing an AI certification program for employees: 6 checks
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Whoever you buy from, ask these six questions before you pay. They separate evidence of skill from a
              certificate of attendance.
            </p>
          </Reveal>
          <ol className="mt-8 flex flex-col gap-4">
            {CHECKS.map((c, i) => (
              <li key={c.title} className="flex gap-3">
                <CheckCircle weight="fill" className="mt-0.5 size-5 shrink-0 text-brand-orange" />
                <div>
                  <p className="font-heading font-bold">
                    {i + 1}. {c.title}
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">{c.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[14px] leading-relaxed text-muted-foreground">
            Building the internal case for this? See{" "}
            <Link to="/blog/business-case-for-certification" className={link}>
              how to make the business case for certification
            </Link>
            .
          </p>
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
        title="See what your team can actually do with AI tools."
        description="Tell us the tools and the headcount. We'll scope an assessment and show you a sample report on one call."
        buttonLabel="Scope an assessment"
        to={CONTACT}
      />
    </>
  )
}
