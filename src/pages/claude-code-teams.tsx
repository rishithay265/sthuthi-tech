import { Link } from "react-router-dom"
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle, GraduationCap } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { ClientTestimonial } from "@/components/site/client-testimonials"
import { getCaseStudyForClient } from "@/lib/case-studies"
import { ProgrammeIllustration } from "@/components/site/programme-illustration"
import { claudeProgrammeImages } from "@/lib/claude-programme-images"
import { Reveal } from "@/components/site/reveal"
import { LogoTile } from "@/components/site/logo-tile"
import { CohortProof } from "@/components/site/cohort-proof"
import { ClosingCta } from "@/components/site/closing-cta"
import { Button } from "@/components/ui/button"
import { trackEvent } from "@/lib/analytics"

const CONTACT = "/contact?reason=book-track&track=Claude%20Code"
const PAYZON_STUDY = getCaseStudyForClient("the-payzon")

const PROBLEMS = [
  {
    title: "A licence is not a skill",
    body: "Seat counts and prompt volumes show who opened the tool. They don't show who would catch a diff that quietly widens scope or pulls in a new dependency.",
  },
  {
    title: "More code is not more shipped",
    body: "Google's 2025 DORA research links AI adoption to higher delivery throughput but lower stability. The gain depends on review, testing and rollback discipline.",
    link: { to: "/blog/should-companies-certify-claude-code-teams", label: "Read the evidence" },
  },
  {
    title: "Anthropic's exam isn't open to most teams",
    body: "Anthropic's own certification is booked through its partner programme and covers the wider Claude platform, not a repository-level check of your engineers.",
    link: { to: "/blog/claude-code-certification", label: "What actually exists" },
  },
]

const ASSESSED = [
  { title: "Task framing", body: "Writing a scope Claude Code can execute without babysitting, and recognising when a task is too ambiguous to hand off." },
  { title: "Diff review", body: "Reading an agent-authored diff for correctness, scope creep and quietly introduced dependencies." },
  { title: "Guardrails and permissions", body: "Setting what the agent can touch, including file scope, command execution and network access, before it runs unattended." },
  { title: "A live repository task", body: "The engineer directs Claude Code to ship a scoped change, then walks a human assessor through their review before it merges." },
]

const LEVELS = [
  { level: "Foundations", who: "New hires and engineers being onboarded onto an AI-enabled codebase." },
  { level: "Practitioner", who: "Engineers who will run Claude Code against production repositories, and tech leads reviewing AI-authored diffs." },
  { level: "Expert", who: "Senior engineers and platform teams standardising how the tool is used across a codebase." },
]

const STEPS = [
  { n: "01", title: "Scope the roster", body: "Tell us who is being certified, which repositories they work in and which level fits each role." },
  { n: "02", title: "Run the cohort", body: "Instructor-led sessions on real code plus async modules for the parts that don't need a room." },
  { n: "03", title: "Proctored assessment", body: "A task-based assessment inside the actual tool. A human assessor reviews every attempt, pass or fail." },
  { n: "04", title: "Credential and verification", body: "Each pass gets a dated certificate with a unique ID that an employer or client can check with us." },
]

const COMPARE = [
  {
    name: "Anthropic's free courses",
    points: ["Claude Code 101, Claude Code in Action", "Self-paced, no proctor", "Ends in a completion badge"],
    cta: "Good first step",
  },
  {
    name: "Anthropic's CCDV-F exam",
    points: ["Official, proctored, $125", "Booked through the Claude Partner Network", "Covers API, Agent SDK and MCP, not only Claude Code"],
    cta: "Counts toward Anthropic partner tiers",
  },
  {
    name: "Sthuthi Claude Code track",
    points: ["Independent, proctored, human-reviewed", "Live task in your engineers' own workflow", "Open to any company, no partner status needed"],
    cta: "Not issued by Anthropic",
    highlight: true,
  },
]

const FAQ = [
  {
    question: "Is this an official Anthropic certification?",
    answer:
      "No. It is Sthuthi Technologies' independent, proctored assessment, and Anthropic does not issue or endorse it. Describe it as \"certified through Sthuthi Technologies' Claude Code programme\", not \"Anthropic certified\".",
  },
  {
    question: "Does it count toward Anthropic's Claude Partner Network tiers?",
    answer:
      "No. Only Anthropic's own certifications count toward partner tiers. If your goal is partner status, take Anthropic's exams; if your goal is to verify what your own engineers can do in a repository, this track is built for that.",
  },
  {
    question: "Will it make our engineers faster?",
    answer:
      "We don't promise that. Research on AI coding tools is mixed, with some strong gains and some slowdowns for experienced developers. We recommend recording a baseline before the cohort, such as review time, rework and cycle time, and comparing after. Our guide for CTOs shows how.",
  },
  {
    question: "What does it cost?",
    answer:
      "We quote per cohort, based on roster size and the levels involved, and give you a number on the scoping call. There's no obligation to go further after that call.",
  },
  {
    question: "Can new hires and senior engineers go through the same track?",
    answer:
      "Yes. The track is levelled Foundations, Practitioner and Expert, so a new hire and a five-year engineer aren't assessed against the same bar.",
  },
  {
    question: "How do we verify a credential?",
    answer:
      "Every certificate carries a unique credential ID. Send it to us through the contact form and we'll confirm it against our record.",
  },
]

export function ClaudeCodeTeamsPage() {
  return (
    <>
      <Seo
        title="Claude Code Certification Training for Engineering Teams"
        description="Cohort training and a proctored, human-reviewed repository assessment for engineers using Claude Code. Independent credential with a verifiable ID, open to any company."
        path="/certifications/claude-code"
        image={`${SITE_URL}${claudeProgrammeImages["teams-hero"].src}`}
        imageAlt={claudeProgrammeImages["teams-hero"].alt}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Course",
            name: "Claude Code Certification for Engineering Teams",
            image: `${SITE_URL}${claudeProgrammeImages["teams-hero"].src}`,
            description:
              "Cohort-based Claude Code training with a proctored in-repository assessment and a verifiable credential.",
            provider: { "@type": "Organization", name: "Sthuthi Technologies", sameAs: SITE_URL },
            audience: { "@type": "Audience", audienceType: "Software engineering teams" },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Certification tracks", item: `${SITE_URL}/certifications` },
              { "@type": "ListItem", position: 3, name: "Claude Code", item: `${SITE_URL}/certifications/claude-code` },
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
        ]}
      />

      <PageHeader
        illustration={<ProgrammeIllustration name="teams-hero" priority />}
        kicker="Claude Code · For engineering teams"
        title="Prove your engineers can run Claude Code on real repositories."
        description="Cohort training that ends in a proctored, human-reviewed task in a live repository. An independent credential with a verifiable ID, open to any company with no partner status needed."
        logo={<LogoTile src="/tools/claude-code-logo.png" alt="Claude Code" className="h-14 w-14 shrink-0" />}
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button
            size="lg"
            className="h-11 bg-brand-orange px-5 text-[13px] font-semibold text-brand-orange-ink hover:bg-brand-orange/90"
            nativeButton={false}
            onClick={() => trackEvent("cta_click", { location: "claude_code_teams_hero", track: "Claude Code" })}
            render={<Link to={CONTACT}>Scope a Claude Code pilot</Link>}
          />
          <a
            href="#assessment"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground underline underline-offset-4"
          >
            See what we assess
            <ArrowRight weight="bold" className="size-3.5" />
          </a>
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
          Independent credential · Not issued by Anthropic
        </p>
        <Link
          to="/certifications"
          className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft weight="bold" className="size-3" />
          All certification tracks
        </Link>
      </PageHeader>

      <CohortProof />
      {PAYZON_STUDY && (
        <section aria-labelledby="team-testimonial-heading" className="border-b border-border py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 id="team-testimonial-heading" className="mb-8 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Why Payzon booked a second cohort.
            </h2>
            <ClientTestimonial study={PAYZON_STUDY} />
          </div>
        </section>
      )}

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Rolling out the tool was the easy part.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              The harder question is whether the people using it can be trusted with your repositories.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
            {PROBLEMS.map((p, i) => (
              <Reveal key={p.title} delayMs={i * 60} className="bg-background p-6">
                <h3 className="font-heading font-bold">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{p.body}</p>
                {p.link && (
                  <Link
                    to={p.link.to}
                    className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-orange"
                  >
                    {p.link.label}
                    <ArrowUpRight weight="bold" className="size-3.5" />
                  </Link>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="assessment" className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              What the assessment checks.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Judgment calls, not a quiz about the tool. Each engineer works in a real repository while an assessor
              watches how they scope, review and control the agent. Want to practise first? Use our{" "}
              <Link to="/blog/claude-code-review-checklist" className="text-brand-orange underline underline-offset-4">
                Claude Code review checklist
              </Link>
              .
            </p>

            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Three levels
            </p>
            <ul className="mt-4 flex flex-col gap-4">
              {LEVELS.map((l) => (
                <li key={l.level} className="flex gap-2.5 text-[14px] leading-relaxed">
                  <CheckCircle weight="fill" className="mt-0.5 size-4 shrink-0 text-brand-orange" />
                  <span>
                    <strong className="font-heading">{l.level}.</strong>{" "}
                    <span className="text-muted-foreground">{l.who}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <ol className="flex flex-col gap-6 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {ASSESSED.map((item, i) => (
              <Reveal key={item.title} delayMs={i * 60} className="flex gap-4">
                <span className="font-mono text-sm text-brand-orange">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-heading font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <ProgrammeIllustration name="teams-assessment" className="lg:col-span-2" />
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Start with a pilot, not a company-wide commitment.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              We suggest 10 to 20 engineers who already work in live repositories, with a baseline recorded first so
              you can see what changed.{" "}
              <Link to="/blog/should-companies-certify-claude-code-teams" className="text-brand-orange underline underline-offset-4">
                Here's how we'd measure it
              </Link>
              .
            </p>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delayMs={i * 60} className="bg-background p-6">
                <span className="font-mono text-sm text-brand-orange">{s.n}</span>
                <h3 className="mt-2 font-heading font-bold">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{s.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <ProgrammeIllustration name="teams-pilot" className="mb-8" />
            <Button
              size="lg"
              className="h-11 bg-brand-orange px-5 text-[13px] font-semibold text-brand-orange-ink hover:bg-brand-orange/90"
              nativeButton={false}
              onClick={() => trackEvent("cta_click", { location: "claude_code_teams_steps", track: "Claude Code" })}
              render={<Link to={CONTACT}>Get a quote for your team</Link>}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Which Claude Code credential do you actually need?
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Three real options. They answer different questions, so pick by the question you're asking.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {COMPARE.map((c, i) => (
              <Reveal
                key={c.name}
                delayMs={i * 60}
                className={`flex flex-col border p-6 ${c.highlight ? "border-brand-orange" : "border-border"}`}
              >
                <h3 className="font-heading font-bold">{c.name}</h3>
                <ul className="mt-4 flex flex-1 flex-col gap-2.5">
                  {c.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[14px] leading-relaxed text-muted-foreground">
                      <CheckCircle weight="fill" className="mt-0.5 size-4 shrink-0 text-brand-orange" />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-border pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {c.cta}
                </p>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-[14px] leading-relaxed text-muted-foreground">
            Want the full picture? See{" "}
            <Link to="/compare/sthuthi-vs-anthropic-claude-certification" className="text-brand-orange underline underline-offset-4">Sthuthi vs Anthropic's certification</Link>,{" "}
            <Link to="/compare/assessed-certification-vs-claude-code-workshops" className="text-brand-orange underline underline-offset-4">assessed certification vs workshops</Link>, or{" "}
            <Link to="/compare/claude-code-certification-alternatives" className="text-brand-orange underline underline-offset-4">all Claude Code certification alternatives</Link>.
          </p>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <Reveal className="border border-dashed border-border p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-orange">The credential</p>
            <h2 className="mt-3 font-heading text-xl font-bold tracking-tight sm:text-2xl">
              A credential ID someone else can check.
            </h2>
            <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-muted-foreground">
              Every certificate carries a unique ID in the format ST-TOOL-YEAR-SEQ, and the assessor who reviewed the
              attempt signs off on the record. A client or hiring manager can ask us to verify it.
            </p>
            <Link
              to="/contact?reason=verify-credential"
              className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-orange"
            >
              Verify a credential
              <ArrowUpRight weight="bold" className="size-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="flex flex-col gap-4 border border-border bg-secondary/40 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex gap-4">
              <GraduationCap weight="duotone" className="mt-1 size-8 shrink-0 text-brand-orange" />
              <div>
                <h2 className="font-heading text-lg font-bold tracking-tight">Training students, not employees?</h2>
                <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
                  There's a separate Foundations programme for colleges and universities. In India? See our page for{" "}
                  <Link to="/india/it-services-companies" className="text-brand-orange underline underline-offset-4">IT services companies</Link>.
                </p>
              </div>
            </div>
            <Link
              to="/certifications/claude-code-students"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-brand-orange"
            >
              See the student programme
              <ArrowRight weight="bold" className="size-3.5" />
            </Link>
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
        title="Find out what your team can do in a repository."
        description="Tell us how many engineers and which repositories. We'll scope a pilot and quote it on one call."
        buttonLabel="Scope a Claude Code pilot"
        to={CONTACT}
      />
    </>
  )
}
