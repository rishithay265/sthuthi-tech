import { Link } from "react-router-dom"
import { ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, CheckCircle, Warning } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { ProgrammeIllustration } from "@/components/site/programme-illustration"
import { claudeProgrammeImages } from "@/lib/claude-programme-images"
import { Reveal } from "@/components/site/reveal"
import { LogoTile } from "@/components/site/logo-tile"
import { CohortProof } from "@/components/site/cohort-proof"
import { ClosingCta } from "@/components/site/closing-cta"
import { Button } from "@/components/ui/button"
import { trackEvent } from "@/lib/analytics"
import { BookSection } from "@/components/site/buy-box"
import { productBySku, productJsonLd } from "@/lib/products"

const CONTACT = "/contact?reason=book-track&track=Claude%20Code%20(students)"
const PRODUCT = productBySku("STH-CLAUDE-CODE-STUDENTS")!

type WhyLink = { label: string; to: string } | { label: string; href: string }

const WHY: { title: string; body: string; link?: WhyLink }[] = [
  {
    title: "Employers are asking for AI skills",
    body: "NACE's spring 2026 employer survey found AI skills in 16.5% of entry-level job descriptions, up from 10.5% in its fall survey.",
    link: {
      href: "https://www.naceweb.org/about-us/press/2026/ready-or-reluctant-employer-expectations-for-ai-skills-meet-student-skepticism",
      label: "NACE survey",
    },
  },
  {
    title: "A badge doesn't prove anything",
    body: "Most Claude Code credentials a student can get today are course-completion badges. Recruiters know they show attendance, not judgment.",
  },
  {
    title: "Entry-level hiring is tight",
    body: "Stanford's latest analysis finds early-career employment in highly AI-exposed jobs about 19% below trend, mostly through reduced hiring. Students need evidence they can direct and check AI, not just use it.",
    link: { to: "/blog/claude-code-certification-class-of-2027", label: "Read the full picture" },
  },
]

const LEARN = [
  { title: "Task framing", body: "Writing a clear, scoped request for Claude Code, and spotting when a task is too vague to hand to an agent." },
  { title: "Reading a diff", body: "Checking an agent's change for correctness, unwanted edits and new dependencies before accepting it." },
  { title: "Guardrails", body: "Deciding what the tool is allowed to touch, and what a person should always do." },
  { title: "Explaining decisions", body: "Being able to say what you asked, what you checked and what you fixed, which is what an interviewer will ask." },
]

const COMPARE = [
  { name: "Free Anthropic courses", note: "Learning only. A completion badge with no proctor.", step: "Start here" },
  { name: "Sthuthi Foundations assessment", note: "An assessed, verifiable credential in a lighter format than our team track.", step: "Prove it", highlight: true },
  { name: "Anthropic's partner exam", note: "Official and broader, but booked through partner organisations rather than students directly.", step: "Later, if you need it" },
]

const FAQ = [
  {
    question: "Is this an Anthropic certification?",
    answer:
      "No. It is Sthuthi Technologies' independent credential and Anthropic does not issue it. Students should list it as \"Claude Code Foundations, Sthuthi Technologies\" and never as \"Anthropic certified\".",
  },
  {
    question: "Will it get my students a job?",
    answer:
      "It can help them stand out, mainly as proof they can explain and defend their work. We don't claim placement or salary outcomes, and no published data shows how much any Claude Code credential improves hiring. It works best next to a real project and strong fundamentals.",
  },
  {
    question: "How is the student assessment different from the team one?",
    answer:
      "Engineering teams complete a live repository task reviewed by a human assessor. The student programme uses a lighter, scenario-based assessed task at Foundations level, so a whole batch can be assessed without losing the point of the test.",
  },
  {
    question: "How long does it run and how much does it cost?",
    answer:
      "From $99 per student, including training, the proctored assessment and the certificate, plus applicable tax. Institutions can book student seats online on this page. Final price is quoted per cohort based on group size and level, and the schedule is agreed with each institution to fit your academic calendar.",
  },
  {
    question: "Can individual students sign up on their own?",
    answer:
      "Not at the moment. The programme is offered to institutions and organisations in batches. In the meantime, Anthropic's free Claude Code courses are a good place for an individual student to start.",
  },
  {
    question: "Which students is it for?",
    answer:
      "Computer science and engineering students who will write or review code, ideally in their final or pre-final year so the credential is ready for placement season.",
  },
]

export function ClaudeCodeStudentsPage() {
  return (
    <>
      <Seo
        title="Claude Code for Students: A Credential Recruiters Can Verify"
        description="A Foundations Claude Code programme for college batches: task framing, reading diffs, guardrails and explaining choices, ending in a credential with an ID."
        path="/certifications/claude-code-students"
        image={`${SITE_URL}${claudeProgrammeImages["students-hero"].src}`}
        imageAlt={claudeProgrammeImages["students-hero"].alt}
        structuredData={[
          productJsonLd(PRODUCT),
          {
            "@context": "https://schema.org",
            "@type": "Course",
            name: "Claude Code Foundations for Students",
            image: `${SITE_URL}${claudeProgrammeImages["students-hero"].src}`,
            description:
              "A Foundations-level Claude Code programme for students, ending in an assessed task and a verifiable credential.",
            provider: { "@type": "Organization", name: "Sthuthi Technologies", sameAs: SITE_URL },
            audience: { "@type": "EducationalAudience", educationalRole: "student" },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Certification tracks", item: `${SITE_URL}/certifications` },
              { "@type": "ListItem", position: 3, name: "Claude Code for students", item: `${SITE_URL}/certifications/claude-code-students` },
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
        illustration={<ProgrammeIllustration name="students-hero" priority />}
        kicker="Claude Code · For colleges and universities"
        title="Give your graduating batch Claude Code skills they can prove."
        description="A Foundations-level programme that teaches students to direct Claude Code, check its work and explain their decisions, ending in an assessed, verifiable credential."
        logo={<LogoTile src="/tools/claude-code-logo.png" alt="Claude Code" className="h-14 w-14 shrink-0" />}
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button
            size="lg"
            className="h-11 bg-brand-orange px-5 text-[13px] font-semibold text-brand-orange-ink hover:bg-brand-orange/90"
            nativeButton={false}
            onClick={() => trackEvent("cta_click", { location: "claude_code_students_hero", track: "Claude Code (students)" })}
            render={<Link to={CONTACT}>Plan a batch for your students</Link>}
          />
          <a
            href="#programme"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground underline underline-offset-4"
          >
            See what students learn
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
      <BookSection
        sku={PRODUCT.sku}
        quoteHref={CONTACT}
        location="claude_code_students_book"
        title="Book student seats for your batch."
        points={[
          "Booked by the institution or placement cell for its students; individual students can't sign up on their own.",
          "Training, the assessed task and the verifiable credential are included in the per-student price.",
          "Foundations level, with a lighter, scenario-based assessed task so a whole batch can go through it.",
          "After payment we agree the batch, timetable and assessment plan with your institution before the programme begins.",
        ]}
      />

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Why a placement cell should care.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Students can already use AI tools. What recruiters can't easily tell is who can use them well.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delayMs={i * 60} className="bg-background p-6">
                <h3 className="font-heading font-bold">{w.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{w.body}</p>
                {w.link &&
                  ("to" in w.link ? (
                    <Link
                      to={w.link.to}
                      className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-orange"
                    >
                      {w.link.label}
                      <ArrowUpRight weight="bold" className="size-3.5" />
                    </Link>
                  ) : (
                    <a
                      href={w.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-orange"
                    >
                      {w.link.label}
                      <ArrowUpRight weight="bold" className="size-3.5" />
                    </a>
                  ))}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="programme" className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              What students learn and are assessed on.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              The same judgment skills as our engineering-team track, taught at Foundations level and assessed with a
              lighter scenario-based task, so a whole batch can go through it.
            </p>
            <dl className="mt-8 border border-border">
              {[
                ["Level", "Foundations"],
                ["Format", "Delivered in cohorts, agreed with your institution"],
                ["Assessment", "Lighter, scenario-based assessed task"],
                ["Credential", "Verifiable ID, issued by Sthuthi"],
              ].map(([term, desc]) => (
                <div
                  key={term}
                  className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 text-[13px] last:border-b-0"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{term}</dt>
                  <dd className="text-right font-medium">{desc}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <ol className="flex flex-col gap-6 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {LEARN.map((item, i) => (
              <Reveal key={item.title} delayMs={i * 60} className="flex gap-4">
                <span className="font-mono text-sm text-brand-orange">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-heading font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <ProgrammeIllustration name="students-assessment" className="lg:col-span-2" />
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Where this fits next to what's free.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              We'd rather students use Anthropic's free courses for learning. This programme is for proving it.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {COMPARE.map((c, i) => (
              <Reveal
                key={c.name}
                delayMs={i * 60}
                className={`flex flex-col border p-6 ${c.highlight ? "border-brand-orange" : "border-border"}`}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-orange">{c.step}</p>
                <h3 className="mt-3 font-heading font-bold">{c.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{c.note}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-[14px] leading-relaxed text-muted-foreground">
            More options, with sources:{" "}
            <Link to="/compare/claude-code-courses-for-students" className="text-brand-orange underline underline-offset-4">Claude Code courses for students, compared</Link>.
          </p>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-2">
          <ProgrammeIllustration name="students-batch" className="md:col-span-2" />
          <Reveal className="border border-border p-6 sm:p-8">
            <Warning weight="duotone" className="size-7 text-brand-orange" />
            <h2 className="mt-4 font-heading text-xl font-bold tracking-tight">What it is, and what it isn't.</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {[
                "It is an independent credential from Sthuthi Technologies, not an Anthropic certification.",
                "It does not guarantee a job, an interview or a salary.",
                "It's strongest alongside a real project and solid programming fundamentals.",
              ].map((point) => (
                <li key={point} className="flex gap-2.5 text-[14px] leading-relaxed text-muted-foreground">
                  <CheckCircle weight="fill" className="mt-0.5 size-4 shrink-0 text-brand-orange" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delayMs={60} className="border border-border p-6 sm:p-8">
            <Briefcase weight="duotone" className="size-7 text-brand-orange" />
            <h2 className="mt-4 font-heading text-xl font-bold tracking-tight">Be one of our first institutions.</h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
              Our cohort record so far is with companies. If you'd like to run the student programme with a pilot
              batch, we'll scope it with you and agree what success looks like before it starts.
            </p>
            <Button
              size="lg"
              className="mt-6 h-11 bg-brand-orange px-5 text-[13px] font-semibold text-brand-orange-ink hover:bg-brand-orange/90"
              nativeButton={false}
              onClick={() => trackEvent("cta_click", { location: "claude_code_students_pilot", track: "Claude Code (students)" })}
              render={<Link to={CONTACT}>Scope a pilot batch</Link>}
            />
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="flex flex-col gap-4 border border-border bg-secondary/40 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-heading text-lg font-bold tracking-tight">Training employees, not students?</h2>
              <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
                Our team track assesses engineers in a live repository. In India? See our page for{" "}
                <Link to="/india/engineering-colleges" className="text-brand-orange underline underline-offset-4">engineering colleges</Link>.
              </p>
            </div>
            <Link
              to="/certifications/claude-code"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-brand-orange"
            >
              See the team programme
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
        title="Get your 2027 batch ready for placement season."
        description="Tell us the size of the batch and the semester you're aiming for. We'll scope it and quote on one call."
        buttonLabel="Plan a batch for your students"
        to={CONTACT}
      />
    </>
  )
}
