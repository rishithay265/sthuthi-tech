import { Link } from "react-router-dom"
import { ArrowRight, Buildings, GraduationCap } from "@phosphor-icons/react"
import { Reveal } from "@/components/site/reveal"
import { LogoTile } from "@/components/site/logo-tile"

const PATHS = [
  {
    to: "/certifications/claude-code",
    icon: Buildings,
    audience: "For engineering teams",
    title: "Claude Code for your engineers",
    body: "Cohort training that ends in a proctored task in a live repository, reviewed by a human assessor. Independent credential with a verifiable ID.",
    cta: "See the team programme",
    guide: { to: "/blog/should-companies-certify-claude-code-teams", label: "Should companies certify their teams?" },
  },
  {
    to: "/certifications/claude-code-students",
    icon: GraduationCap,
    audience: "For colleges and universities",
    title: "Claude Code for your students",
    body: "A Foundations-level programme with a lighter assessed task, so a whole batch can leave with a credential they can show recruiters.",
    cta: "See the student programme",
    guide: { to: "/blog/claude-code-certification-class-of-2027", label: "Will it help the Class of 2027 get hired?" },
  },
]

export function ClaudeCodePaths() {
  return (
    <section id="claude-code" className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex items-center gap-4">
          <LogoTile src="/tools/claude-code-logo.png" alt="Claude Code" className="h-12 w-12 shrink-0" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Claude Code certification
            </p>
            <h2 className="mt-1 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              One tool, two programmes.
            </h2>
          </div>
        </Reveal>
        <Reveal delayMs={60}>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            Whether you're certifying an engineering team or preparing a graduating batch, pick the programme built
            for them.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PATHS.map((path, i) => (
            <Reveal key={path.to} delayMs={i * 80}>
              <div className="flex h-full flex-col border border-border bg-card p-6 transition-colors hover:border-brand-orange sm:p-8">
                <path.icon weight="duotone" className="size-8 text-brand-orange" />
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-brand-orange">
                  {path.audience}
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold tracking-tight">{path.title}</h3>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted-foreground">{path.body}</p>
                <Link
                  to={path.to}
                  className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-orange"
                >
                  {path.cta}
                  <ArrowRight weight="bold" className="size-3.5" />
                </Link>
                <Link
                  to={path.guide.to}
                  className="mt-3 text-[13px] text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                  {path.guide.label}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
