import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

const link = "text-brand-orange underline underline-offset-4"
const DOCS = "https://code.claude.com/docs/en"

const PRACTICES = [
  "Frame the task before you hand it over",
  "Explore and plan before anything changes",
  "Give Claude a way to check its own work",
  "Keep project rules short, shared and in git",
  "Set permissions before it runs unattended",
  "Review the real diff for scope creep",
  "Check the usual security failure modes",
  "Manage context and course-correct early",
  "Stay accountable for every change",
]

export function ClaudeCodeBestPracticesPost() {
  return (
    <>
      <p>
        Most Claude Code advice is written for one developer getting more out of the tool. This guide is for teams. It
        follows the same things our assessors check when an engineer directs Claude Code through a real task: how the
        task was framed, whether the change stayed in scope, what was verified, which permissions were set, and whether
        the engineer can explain the result. Each practice is grounded in{" "}
        <a href={`${DOCS}/best-practices`} target="_blank" rel="noreferrer" className={link}>
          Anthropic's own Claude Code best practices
        </a>
        .
      </p>

      <div className="my-8 border border-border bg-card p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-orange">
          Claude Code best practices for teams
        </p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px]">
          {PRACTICES.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
      </div>

      <h2>1. Frame the task before you hand it over</h2>
      <p>
        Anthropic's guidance is blunt: "The more precise your instructions, the fewer corrections you'll need." Name
        the files involved, the constraint that matters, an existing pattern to follow, and what "done" looks like. "Fix
        the login bug" invites guesswork. "Login fails after session timeout; check the token refresh in src/auth/,
        write a failing test that reproduces it, then fix it" doesn't.
      </p>
      <p>
        The skill underneath is knowing when a task is too vague to delegate at all. If you can't say what the finished
        change should look like, the agent can't either. That judgment is the first thing an assessor looks at.
      </p>

      <h2>2. Explore and plan before anything changes</h2>
      <p>
        Anthropic recommends four phases: explore, plan, implement, commit. In{" "}
        <a href={`${DOCS}/permission-modes`} target="_blank" rel="noreferrer" className={link}>
          plan mode
        </a>{" "}
        Claude reads files and answers questions without editing anything, so you can check its understanding and edit
        the plan before code moves. Skip it for small, obvious changes: Anthropic's own rule of thumb is that if you can
        describe the diff in one sentence, you don't need a plan.
      </p>
      <BlogImage imageKey="claude-code-best-practices/01-plan-before-change" />

      <h2>3. Give Claude a way to check its own work</h2>
      <p>
        "Claude stops when the work looks done," Anthropic's docs note. Without a test, a build or a script it can run,
        you become the verification loop. Ask it to run the check and iterate until it passes, and ask for evidence,
        such as the command it ran and the output, rather than a summary that says "tests pass". Watch for the opposite
        failure too: a change that makes tests pass by deleting or loosening them.
      </p>

      <h2>4. Keep project rules short, shared and in git</h2>
      <p>
        <a href={`${DOCS}/memory`} target="_blank" rel="noreferrer" className={link}>
          CLAUDE.md
        </a>{" "}
        is read at the start of every session, so put in it what Claude can't work out from the code: build and test
        commands, style rules that differ from the defaults, repository conventions and known gotchas. Anthropic warns
        that a bloated file gets ignored, and suggests asking of every line whether removing it would cause mistakes.
        Check it into git so the whole team works from the same rules, and move occasional workflows into skills. If
        your repository already has an AGENTS.md for other tools, Claude Code can read it.
      </p>

      <h2>5. Set permissions before it runs unattended</h2>
      <p>
        Decide what the agent may touch before it runs on its own: which commands are allowed, which folders are off
        limits, and whether it can reach the network. Claude Code supports permission rules, OS-level{" "}
        <a href={`${DOCS}/sandboxing`} target="_blank" rel="noreferrer" className={link}>
          sandboxing
        </a>{" "}
        and, for organisations, managed settings that individual users can't override. For anything that must happen
        every time, use a hook rather than an instruction: Anthropic describes CLAUDE.md as advisory and hooks as
        deterministic.
      </p>

      <h2>6. Review the real diff for scope creep</h2>
      <p>
        Agent-written diffs fail in recognisable ways: files changed that weren't part of the task, renames and
        reformatting that hide the real change, new dependencies nobody chose, and edits to configuration or CI. Review
        the actual diff, including changes made through shell commands, not the agent's summary of it. Our{" "}
        <Link to="/blog/claude-code-review-checklist" className={link}>
          Claude Code review checklist
        </Link>{" "}
        turns this into ten checks you can paste into a pull request template.
      </p>
      <BlogImage imageKey="claude-code-best-practices/02-review-evidence" />

      <h2>7. Check the usual security failure modes</h2>
      <p>
        AI-generated code tends to fail security checks in the same places. Veracode's testing found cross-site
        scripting and log injection especially weak, and hardcoded secrets are a growing problem across all code. A
        reviewer who knows where to look catches most of it. See{" "}
        <Link to="/blog/ai-code-vulnerabilities" className={link}>
          AI-generated code security risks
        </Link>{" "}
        for the data and what a review process needs to catch.
      </p>

      <h2>8. Manage context and course-correct early</h2>
      <p>
        Anthropic calls the context window "the most important resource to manage". Use /clear between unrelated tasks,
        stop and redirect as soon as the agent drifts, and if you've corrected it twice on the same thing, start a fresh
        session with a better prompt. Checkpoints let you rewind Claude's own edits, but Anthropic is clear they're not a
        replacement for git, because changes made through shell commands aren't captured.
      </p>

      <h2>9. Stay accountable for every change</h2>
      <p>
        The final test is simple: can the engineer explain every line of the change without asking the agent? If not,
        it isn't ready to merge, however clean it looks. This is the habit our clients cared about most. Hemant Joshi,
        Founder and Chief Cloud and AI Architect at Agentic AI AMRO, put it this way:
      </p>
      <blockquote>
        "I liked that the certification treated the engineer as accountable for the outcome. That is exactly how these
        tools need to be adopted in serious technical environments."
      </blockquote>

      <BlogImage imageKey="claude-code-best-practices/03-context-and-accountability" />

      <h2>Making these a team standard</h2>
      <p>
        Individually, these are habits. Across a team, they need to be shared rules, or every engineer ends up using
        Claude Code differently. David Burggraaf, Chief Technology Officer at Kenect, described what mattered when 129 of
        their engineers went through the programme:
      </p>
      <blockquote>
        "There was a strong emphasis on understanding the codebase first, planning before changing things, testing the
        output and keeping the engineer in control."
      </blockquote>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Roll out in stages.</strong> Our{" "}
          <Link to="/blog/claude-code-rollout-playbook" className={link}>
            90-day rollout playbook
          </Link>{" "}
          starts with guardrails and a baseline, then a pilot, then an assessment checkpoint before you scale.
        </li>
        <li>
          <strong>Measure outcomes, not usage.</strong> See{" "}
          <Link to="/blog/measure-claude-code-impact" className={link}>
            how to measure Claude Code impact
          </Link>
          .
        </li>
        <li>
          <strong>Know the cost of skipping it.</strong> Read{" "}
          <Link to="/blog/vibe-coding-tax" className={link}>
            the vibe coding tax
          </Link>{" "}
          for what loose habits cost later.
        </li>
      </ul>

      <h2>How we check these in an assessment</h2>
      <p>
        Reading best practices is easy. Applying them under time pressure is the skill. In our{" "}
        <Link to="/certifications/claude-code" className={link}>
          Claude Code certification
        </Link>
        , each engineer directs Claude Code through a scoped task in a live repository, then walks a human assessor
        through their review. The assessor checks the practices above: framing, scope, verification, permissions and
        whether the engineer can explain the result.
      </p>

      <p className="mt-8 text-[13px] text-muted-foreground">
        Sources:{" "}
        <a href={`${DOCS}/best-practices`} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Claude Code best practices
        </a>
        ;{" "}
        <a href={`${DOCS}/memory`} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          CLAUDE.md and memory
        </a>
        ;{" "}
        <a href={`${DOCS}/permission-modes`} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Permission modes
        </a>
        ;{" "}
        <a href={`${DOCS}/sandboxing`} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Sandboxing
        </a>
        . Client quotes published with written approval. Checked 9 October 2026.
      </p>
    </>
  )
}
