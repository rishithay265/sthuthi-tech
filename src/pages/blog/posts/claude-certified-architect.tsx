import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

const link = "text-brand-orange underline underline-offset-4"
const PEARSON = "https://www.pearsonvue.com/us/en/anthropic.html"
const CCARP_GUIDE =
  "https://everpath-course-content.s3-accelerate.amazonaws.com/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1783542810/Claude+Certified+Architect+%E2%80%93+Professional+Exam+Guide.pdf"

const FOUNDATIONS_DOMAINS: [string, string][] = [
  ["Agentic architecture and orchestration", "27%"],
  ["Claude Code configuration and workflows", "20%"],
  ["Prompt engineering and structured output", "20%"],
  ["Tool design and MCP integration", "18%"],
  ["Context management and reliability", "15%"],
]

const PROFESSIONAL_DOMAINS: [string, string][] = [
  ["Integration", "19%"],
  ["Solution design and architecture", "17%"],
  ["Evaluation, testing and optimisation", "16%"],
  ["Governance, safety and risk management", "14%"],
  ["Stakeholder communication and lifecycle management", "14%"],
  ["Claude models, prompting and context engineering", "13%"],
  ["Developer productivity and operational enablement", "7%"],
]

function DomainTable({ rows }: { rows: [string, string][] }) {
  return (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-[14px]">
        <tbody>
          {rows.map(([name, weight]) => (
            <tr key={name} className="border-b border-border">
              <td className="py-2.5 pr-4">{name}</td>
              <td className="py-2.5 text-right font-mono text-[13px]">{weight}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ClaudeCertifiedArchitectPost() {
  return (
    <>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        Last verified: 9 October 2026
      </p>
      <p>
        <strong>Is the Claude Certified Architect exam worth it?</strong> For someone at a Claude partner firm who
        designs Claude systems for clients, yes: it's Anthropic's flagship credential and it tests real design judgment
        through production scenarios. For an engineer who mainly needs to show they can ship with Claude Code, it's a
        poor fit. It's a knowledge exam, most of it isn't about Claude Code, and you can only book it through the Claude
        Partner Network.
      </p>

      <h2>What is the Claude Certified Architect exam?</h2>
      <p>
        It's two exams. <strong>Foundations (CCAR-F)</strong> launched in March 2026 alongside the Claude Partner
        Network and was Anthropic's first certification. <strong>Professional (CCAR-P)</strong> is the advanced track.
        Both are proctored by Pearson VUE, online or at a test centre, and both are listed on{" "}
        <a href={PEARSON} target="_blank" rel="noreferrer" className={link}>
          Pearson VUE's Anthropic page
        </a>
        . You'll often see Foundations written as "CCA-F" online; Pearson VUE's code is CCAR-F.
      </p>

      <h2>Foundations vs Professional</h2>
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              <th className="py-2 pr-4"></th>
              <th className="py-2 pr-4">Foundations (CCAR-F)</th>
              <th className="py-2">Professional (CCAR-P)</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Built for", "Solution architects building production apps with Claude", "Mid- to senior-level architects who own Claude systems end to end"],
              ["Recommended experience", "6+ months building with the Claude API, Agent SDK, Claude Code and MCP", "3+ years in systems architecture or platform engineering, 6+ months with LLMs in production"],
              ["Format", "60 scenario-based items, 120 minutes*", "63 items, 120 minutes"],
              ["Pass mark", "Scaled 720 of 1,000", "Scaled 720 of 1,000"],
              ["Fee", "$125*", "$175"],
              ["Valid for", "12 months", "12 months"],
            ].map(([label, f, p]) => (
              <tr key={label} className="border-b border-border align-top">
                <td className="py-2.5 pr-4 font-medium">{label}</td>
                <td className="py-2.5 pr-4">{f}</td>
                <td className="py-2.5">{p}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[13px] text-muted-foreground">
        Professional details from{" "}
        <a href={CCARP_GUIDE} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Anthropic's CCAR-P exam guide
        </a>{" "}
        (v1.0, July 2026). *Foundations item count and fee as reported by prep providers citing Anthropic's July 2026
        guide; domains and scenarios from Anthropic's Foundations guide.
      </p>

      <h2>What the Foundations exam covers</h2>
      <p>Anthropic's Foundations guide splits the exam into five weighted domains:</p>
      <DomainTable rows={FOUNDATIONS_DOMAINS} />
      <p>
        The questions are grouped into realistic production scenarios. Four are drawn at random from a bank of six: a
        customer support resolution agent, code generation with Claude Code, a multi-agent research system, developer
        productivity tools, Claude Code in continuous integration, and structured data extraction. The guide stresses
        practical judgment about architecture, configuration and trade-offs, not just definitions.
      </p>
      <BlogImage imageKey="claude-certified-architect/01-architecture-domains" />

      <h2>What the Professional exam covers</h2>
      <p>The Professional guide lists seven domains:</p>
      <DomainTable rows={PROFESSIONAL_DOMAINS} />
      <p>
        It's broader and more senior than Foundations: designing RAG pipelines, evaluation frameworks, governance and
        compliance, and communicating architectural decisions to stakeholders. The guide says it isn't for entry-level
        developers or for roles limited to prompt writing.
      </p>

      <h2>How hard is the Claude Certified Architect exam?</h2>
      <p>
        Anthropic calls Foundations a test of "practical judgment", and the scenario format means you can't pass on
        memorised definitions. Every option is designed to look plausible to someone with incomplete experience. The
        recommended six months of hands-on work across the API, Agent SDK, Claude Code and MCP is the realistic bar.
        Professional asks for years of architecture experience on top.
      </p>

      <h2>How to prepare</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Read the exam guide for your level in full, and self-assess against every task statement.</li>
        <li>
          Build something for each scenario type you're weakest on: an agent loop with tools, a coordinator with
          subagents, Claude Code configured with CLAUDE.md, skills and MCP, and a CI review job.
        </li>
        <li>Use the free Anthropic Academy courses, such as Claude Code 101 and Claude Code in Action, as a base.</li>
        <li>Partners get prep material through the Anthropic Partner Academy, where you also register.</li>
      </ul>

      <h2>What the Architect exam doesn't test</h2>
      <p>
        It tests whether you know how a Claude system should be designed and configured. It doesn't watch you direct
        Claude Code through a change in a real repository, review the diff it produces, or catch the scope creep and
        weakened tests that make agent-written code risky. Claude Code configuration is 20% of Foundations, and it's
        tested through multiple-choice questions, not hands-on work.
      </p>
      <p>
        That's the same gap we found in the{" "}
        <Link to="/blog/claude-certified-developer-foundations" className={link}>
          Claude Certified Developer exam
        </Link>
        . If your goal is proof that engineers can work safely with Claude Code on your codebase, a{" "}
        <Link to="/certifications/claude-code" className={link}>
          repository-based Claude Code assessment
        </Link>{" "}
        answers that directly, and it isn't limited to partner organisations.
      </p>

      <BlogImage imageKey="claude-certified-architect/02-knowledge-and-practice" />

      <h2>Is it worth it?</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Worth it</strong> if you work at a Claude partner, design Claude systems for clients, and want the
          official credential for your profile and your firm's partner standing.
        </li>
        <li>
          <strong>Not the right tool</strong> if you're an engineer outside the partner network, or a lead who needs to
          know how your team works in its own repositories.
        </li>
      </ul>
      <p>
        For all four Anthropic exams side by side, with costs and eligibility, see{" "}
        <Link to="/blog/claude-certifications-explained" className={link}>
          every Anthropic exam explained
        </Link>
        .
      </p>

      <p className="mt-8 text-[13px] text-muted-foreground">
        Sources:{" "}
        <a href={PEARSON} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Pearson VUE, Anthropic Claude Certification Program
        </a>
        ;{" "}
        <a href={CCARP_GUIDE} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          CCAR-P exam guide
        </a>
        ; Anthropic's Claude Certified Architect – Foundations exam guide. Last verified 9 October 2026.
      </p>
    </>
  )
}
