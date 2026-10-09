import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

const EXAM_GUIDE =
  "https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6nizmqk8tpzpfjvt6qmmav7rh%2Fpublic%2F1783542875%2FClaude+Certified+Developer+%E2%80%93+Foundations+Exam+Guide.pdf"

const link = "text-brand-orange underline underline-offset-4"

const DOMAINS: [string, string, string][] = [
  ["Applications and Integration", "33.1%", "Claude API mechanics, application design, software engineering foundations, configuration (including CLAUDE.md and settings.json)"],
  ["Model Selection and Optimization", "16.8%", "LLM fundamentals, model trade-offs, cost and token management"],
  ["Agents and Workflows", "14.7%", "Agent architecture, the Claude Agent SDK, agent patterns and frameworks"],
  ["Prompt and Context Engineering", "11.0%", "Prompting, context management, output handling"],
  ["Tools and MCPs", "10.6%", "Tool implementation, MCP server development, choosing tools vs Skills vs MCPs"],
  ["Security and Safety", "8.1%", "Prompt injection, guardrails, hooks, secrets and key management"],
  ["Claude Code", "3.1%", "Core components, slash commands, headless mode, the CLAUDE.md hierarchy, settings.json"],
  ["Eval, Testing, and Debugging", "2.6%", "Error handling, trace analysis, isolating failures"],
]

export function ClaudeCertifiedDeveloperFoundationsPost() {
  return (
    <>
      <p>
        The Claude Certified Developer – Foundations (CCDV-F) is Anthropic's
        official certification for people who build applications, agents and
        workflows on the Claude platform. According to{" "}
        <a href={EXAM_GUIDE} target="_blank" rel="noreferrer" className={link}>
          Anthropic's exam guide
        </a>{" "}
        (version 1.0, effective July 2026), it's a 53-item, 120-minute
        proctored exam that costs $125, needs a scaled score of 720 to pass,
        and stays valid for 12 months. It's booked through Anthropic's
        partner channel, and only 3.1% of it is about Claude Code itself.
      </p>

      <h2>CCDV-F exam format, domains and cost at a glance</h2>
      <div className="my-6 overflow-x-auto">
        <table className="blog-table">
          <tbody>
            <tr><th>Exam code</th><td>CCDV-F</td></tr>
            <tr><th>Questions</th><td>53 multiple-choice and multiple-response items</td></tr>
            <tr><th>Time limit</th><td>120 minutes</td></tr>
            <tr><th>Delivery</th><td>Proctored, online or at a Pearson VUE test centre</td></tr>
            <tr><th>Passing score</th><td>Scaled score of 720 on a 100–1,000 scale</td></tr>
            <tr><th>Fee</th><td>$125 per attempt (partner-tier discounts may apply at checkout)</td></tr>
            <tr><th>Valid for</th><td>12 months, then a free renewal assessment if renewed on time</td></tr>
            <tr><th>Who can register</th><td>People at organisations in the Claude Partner Network</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-[13px]">
        Source: Anthropic's CCDV-F exam guide, version 1.0, July 2026, and
        Pearson VUE's Claude Certification Program page. Check both before you
        book, because the guide says it can change without notice.
      </p>

      <h2>Who can take the Claude Certified Developer exam?</h2>
      <p>
        Two separate questions matter here: who the exam is designed for, and
        who is allowed to book it.
      </p>
      <p>
        <strong>Who it's for.</strong> The guide describes technical
        professionals who build, integrate and ship production AI
        applications on Claude, mainly AI and machine-learning engineers,
        tech leads and senior software engineers. Its recommended experience
        is one to five years of software engineering, at least six months of
        hands-on work with Claude or a comparable LLM system, and proficiency
        in Python and/or TypeScript. It says plainly that the exam isn't
        meant for non-technical users or for roles limited to prompt writing.
      </p>
      <p>
        <strong>Who can book it.</strong>{" "}
        <a href="https://www.pearsonvue.com/us/en/anthropic.html" target="_blank" rel="noreferrer" className={link}>
          Pearson VUE's Anthropic page
        </a>{" "}
        states that certification is open to organisations in the Claude
        Partner Network, and registration runs through the Anthropic Partner
        Academy. If your employer isn't a partner, you currently can't book
        it yourself.
      </p>

      <BlogImage imageKey="claude-certified-developer-foundations/01-access-and-fit" />
      <h2>What the exam covers: the eight domains</h2>
      <p>
        The blueprint splits the exam into eight weighted domains. The weights
        show roughly what share of the scored items come from each one.
      </p>
      <div className="my-6 overflow-x-auto">
        <table className="blog-table min-w-[560px]">
          <thead>
            <tr><th>Domain</th><th>Weight</th><th>What it covers</th></tr>
          </thead>
          <tbody>
            {DOMAINS.map(([name, weight, covers]) => (
              <tr key={name}>
                <td className="font-semibold text-foreground">{name}</td>
                <td>{weight}</td>
                <td>{covers}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <BlogImage imageKey="claude-certified-developer-foundations/02-eight-domain-blueprint" />
      <p>
        The biggest single domain, Applications and Integration at 33.1%, is
        about building on the Claude API. Together with Model Selection and
        Agents, more than 60% of the exam is about designing and integrating
        Claude applications.
      </p>

      <h2>How much does CCDV-F cost?</h2>
      <p>
        The fee is $125 per attempt, and the fee applies to every retake. The
        guide also notes that the price shown at checkout reflects any
        discount for your partner tier. A few other costs are worth planning
        for:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Retakes.</strong> After a failed attempt you wait 14 days,
          then 30 days after a second, then 90 days after a third. You can sit
          the same exam up to four times in a rolling 12 months.
        </li>
        <li>
          <strong>Missed appointments.</strong> Cancelling or rescheduling
          within 24 hours of the appointment, or not showing up, forfeits the
          fee.
        </li>
        <li>
          <strong>Renewal.</strong> Renewing on time is free, using a
          non-proctored assessment on the Anthropic Partner Academy. If the
          credential lapses, you retake the full exam at the full fee.
        </li>
      </ul>

      <h2>How to prepare for the Claude Certified Developer exam</h2>
      <p>
        Anthropic says there's no single required course and that no resource
        guarantees a pass. Its guide recommends studying the blueprint and
        self-assessing against each objective, reading the official
        documentation for the API, models, prompt engineering, Claude Code,
        Skills and MCP, and building and running at least one Claude
        application that uses the API, at least one tool, basic prompt and
        context engineering, and simple security and evaluation practices.
      </p>
      <p>
        Partners also have a free{" "}
        <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations" target="_blank" rel="noreferrer" className={link}>
          CCDV-F prep course
        </a>{" "}
        on the Partner Academy, with five modules and about 774 minutes of
        content. It recommends completing nine foundational courses first,
        including Claude 101, Claude Code 101 and Claude Platform 101.
      </p>

      <BlogImage imageKey="claude-certified-developer-foundations/03-build-to-prepare" />
      <h2>What CCDV-F doesn't test</h2>
      <p>
        This is the part most exam guides skip. CCDV-F is a good test of
        whether someone understands how to build on the Claude platform. It's
        a weaker test of how a person works with Claude Code day to day.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Claude Code is a small slice.</strong> The Claude Code
          domain is 3.1% of the exam. Related topics appear elsewhere too, such
          as CLAUDE.md and settings.json under Configuration Management (4.1%)
          and hooks under Security (1.0%), but most of the exam is about the
          API, models and agents.
        </li>
        <li>
          <strong>It's a question-based exam.</strong> Multiple-choice and
          multiple-response items can check that someone knows the right
          answer. They can't show how that person scopes a real task, reads
          an agent's diff for scope creep or new dependencies, or decides when
          to stop the agent and take over.
        </li>
        <li>
          <strong>It isn't about your codebase.</strong> The exam is the same
          for everyone, so it says nothing about how an engineer works inside
          your repositories, with your permissions and review rules.
        </li>
      </ul>
      <p>
        None of that is a flaw in the exam. Anthropic designed it to validate
        Claude developers broadly, and it does that. But if what you need to
        know is whether specific engineers use Claude Code safely in your own
        repositories, you need something that watches them do it. That's what
        our{" "}
        <Link to="/certifications/claude-code" className={link}>
          repository-based Claude Code assessment
        </Link>{" "}
        does: a proctored task in a live repository, reviewed by a human
        assessor. It's independent, it isn't issued by Anthropic, and it
        doesn't count toward partner tiers.
      </p>

      <BlogImage imageKey="claude-certified-developer-foundations/04-exam-versus-repository" />
      <p>
        Weighing the Architect exam instead? See{" "}
        <Link to="/blog/claude-certified-architect" className={link}>
          Claude Certified Architect: is it worth it for engineers?
        </Link>
        , or compare{" "}
        <Link to="/blog/claude-certifications-explained" className={link}>
          every Anthropic exam
        </Link>
        .
      </p>

      <h2>Is the Claude Certified Developer exam worth it?</h2>
      <p>It's a strong choice if:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>You work at a Claude Partner Network organisation and build Claude applications or agents.</li>
        <li>Your firm needs certified staff for Anthropic's partner tiers, since only Anthropic's certifications count.</li>
        <li>You want an official, broad credential that covers the API, agents, MCP and model selection.</li>
      </ul>
      <p>It's a poor fit if:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Your employer isn't a partner, because you can't register.</li>
        <li>You mainly use Claude Code to write and review code, and want proof of that specific skill.</li>
        <li>You need evidence of how people work in your own repositories.</li>
      </ul>
      <p>
        For a side-by-side view of every option, see{" "}
        <Link to="/compare/sthuthi-vs-anthropic-claude-certification" className={link}>
          Sthuthi vs Anthropic's Claude certification
        </Link>{" "}
        and{" "}
        <Link to="/compare/claude-code-certification-alternatives" className={link}>
          all Claude Code certification alternatives
        </Link>
        . For the wider picture, read{" "}
        <Link to="/blog/claude-code-certification" className={link}>
          is there a Claude Code certification?
        </Link>
      </p>

      <p className="mt-8 text-[13px] text-muted-foreground">
        Sources:{" "}
        <a href={EXAM_GUIDE} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Claude Certified Developer – Foundations Exam Guide, version 1.0 (Anthropic, July 2026)
        </a>
        ;{" "}
        <a href="https://www.pearsonvue.com/us/en/anthropic.html" target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Claude Certification Program (Pearson VUE)
        </a>
        ;{" "}
        <a href="https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations" target="_blank" rel="noreferrer" className="underline underline-offset-4">
          CCDV-F prep course (Anthropic Partner Academy)
        </a>
        . Checked 6 October 2026.
      </p>
    </>
  )
}
