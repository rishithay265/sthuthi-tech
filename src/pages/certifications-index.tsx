import { Link } from "react-router-dom"
import { ArrowUpRight } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { Reveal } from "@/components/site/reveal"
import { LogoTile } from "@/components/site/logo-tile"
import { ClosingCta } from "@/components/site/closing-cta"
import { TRACKS } from "@/lib/site-data"

export function CertificationsIndexPage() {
  return (
    <>
      <Seo
        title="AI Coding Tools Training: 5 Tools, One Assessment Standard"
        description="Claude Code, Codex, Cursor, GitHub Copilot and Gemini training for developers, each ending in the same kind of proctored, human-reviewed assessment."
        path="/certifications"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Certification tracks", item: `${SITE_URL}/certifications` },
          ],
        }}
      />
      <PageHeader
        kicker="Published tracks"
        title="Five tools, one assessment standard."
        description="Every track ends the same way: a task-based assessment inside the real tool, reviewed by a human before a credential is issued. What differs is the syllabus underneath."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {TRACKS.map((track, i) => (
              <Reveal key={track.slug} delayMs={i * 60}>
                <Link
                  to={`/certifications/${track.slug}`}
                  className="group flex h-full flex-col border border-border bg-card p-6 transition-colors hover:border-brand-orange"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <LogoTile src={`/tools/${track.logo}`} alt={track.tool} className="h-9 w-9 shrink-0" />
                      <h2 className="font-heading text-xl font-bold tracking-tight">
                        {track.tool}
                      </h2>
                    </div>
                    <ArrowUpRight
                      weight="bold"
                      className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand-orange"
                    />
                  </div>
                  <p className="mt-2 text-[13px] text-muted-foreground">{track.focus}</p>
                  <p className="mt-4 flex-1 text-[14px] leading-relaxed text-muted-foreground">
                    {track.summary}
                  </p>
                  <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                    <div>
                      <dt className="text-brand-orange">Levels</dt>
                      <dd className="mt-1 normal-case tracking-normal text-foreground/80">
                        {track.levels.split(" → ").length}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-brand-orange">Format</dt>
                      <dd className="mt-1 normal-case tracking-normal text-foreground/80">
                        {track.format}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-brand-orange">Assessed</dt>
                      <dd className="mt-1 normal-case tracking-normal text-foreground/80">
                        In-tool
                      </dd>
                    </div>
                  </dl>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={120} className="mt-12">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">Which track for which role?</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    <th className="py-2 pr-4">Role</th>
                    <th className="py-2 pr-4">Track</th>
                    <th className="py-2">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { role: "Engineers running agents on production repositories", to: "/certifications/claude-code", track: "Claude Code", why: "Task framing, diff review and permissions in a live repository" },
                    { role: "Teams on OpenAI with CI-heavy workflows", to: "/certifications/codex", track: "Codex", why: "Failure triage without weakening tests" },
                    { role: "Engineers who live in the editor", to: "/certifications/cursor", track: "Cursor", why: "Context selection and delegation boundaries in the IDE" },
                    { role: "Teams with GitHub Copilot already switched on", to: "/certifications/github-copilot", track: "GitHub Copilot", why: "Accept, edit or reject: consistent judgment on suggestions" },
                    { role: "Teams working across code, docs and data in Google's stack", to: "/certifications/gemini", track: "Gemini", why: "Mixed-input tasks and source-checking" },
                    { role: "Final-year students and college batches", to: "/certifications/claude-code-students", track: "Claude Code Foundations", why: "A lighter assessed task for a whole batch" },
                  ].map((r) => (
                    <tr key={r.role} className="border-b border-border align-top">
                      <td className="py-2.5 pr-4">{r.role}</td>
                      <td className="py-2.5 pr-4">
                        <Link to={r.to} className="font-semibold text-brand-orange underline underline-offset-4">{r.track}</Link>
                      </td>
                      <td className="py-2.5 text-muted-foreground">{r.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delayMs={160} className="mt-10 grid gap-6 text-[14px] leading-relaxed text-muted-foreground md:grid-cols-2">
            <p>
              Most teams start with{" "}
              <Link to="/certifications/claude-code" className="text-brand-orange underline underline-offset-4">
                Claude Code training for teams
              </Link>
              : a 2 to 4 week cohort on your own repositories that ends in a proctored task.
            </p>
            <p>
              Looking for Microsoft 365 Copilot rather than GitHub Copilot? They're different products with separate
              credentials.{" "}
              <Link to="/blog/github-copilot-certification" className="text-brand-orange underline underline-offset-4">
                Here's which Copilot certification you need
              </Link>
              .
            </p>
          </Reveal>

          <Reveal
            delayMs={200}
            className="mt-6 flex flex-col items-start justify-between gap-4 border border-border bg-secondary/40 p-6 sm:flex-row sm:items-center"
          >
            <div>
              <h2 className="font-heading font-bold">Training students instead of employees?</h2>
              <p className="mt-1 text-[13px] text-muted-foreground">
                There's a Foundations-level Claude Code programme for colleges and universities, with a lighter
                assessment so a whole batch can go through it.
              </p>
            </div>
            <Link
              to="/certifications/claude-code-students"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-brand-orange"
            >
              See the student programme
              <ArrowUpRight weight="bold" className="size-3.5" />
            </Link>
          </Reveal>

          <Reveal
            delayMs={240}
            className="mt-6 flex flex-col items-start justify-between gap-4 border border-dashed border-border p-6 sm:flex-row sm:items-center"
          >
            <div>
              <h2 className="font-heading font-bold">
                Running a tool that isn't on this list?
              </h2>
              <p className="mt-1 text-[13px] text-muted-foreground">
                We write the curriculum and the rubric around your internal
                or unreleased tooling directly.
              </p>
            </div>
            <Link
              to="/custom-certification"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-brand-orange"
            >
              See how custom tracks work
              <ArrowUpRight weight="bold" className="size-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <ClosingCta
        title="Not sure which track fits your team?"
        description="Send us the tool and the headcount — we'll tell you which published track applies, or whether this needs a custom one."
      />
    </>
  )
}
