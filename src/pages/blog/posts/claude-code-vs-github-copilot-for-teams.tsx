import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

const link = "text-brand-orange underline underline-offset-4"
const COPILOT_PLANS = "https://docs.github.com/en/copilot/get-started/plans"
const COPILOT_AGENT = "https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent"
const THIRD_PARTY = "https://docs.github.com/en/copilot/concepts/agents/about-third-party-agents"
const CLAUDE_DOCS = "https://code.claude.com/docs/en/overview"
const CLAUDE_PRICING = "https://claude.com/pricing"

const ROWS: [string, string, string][] = [
  ["Started as", "A pair programmer: suggestions and chat inside the editor", "An agent: hand it a task, review the result"],
  ["Where it runs", "Your IDE, GitHub.com and a cloud agent in an ephemeral environment", "Terminal, VS Code, JetBrains, a desktop app, the web and CI"],
  ["Agent work", "Agent mode in the IDE; a cloud agent that opens pull requests", "Multi-file tasks locally, in the cloud, in CI or on a schedule"],
  ["Models", "A choice of premium models, set by plan and policy", "Anthropic's Claude models"],
  ["Repositories", "The cloud agent works only on GitHub-hosted repositories", "Any Git repository it can reach"],
  ["Team plan list price", "$19 per seat per month (Business), $39 (Enterprise)", "$20 per standard seat per month billed annually (Claude Team)"],
]

export function ClaudeCodeVsGitHubCopilotForTeamsPost() {
  return (
    <>
      <p>
        Claude Code and GitHub Copilot are often compared as rivals, but they started from different jobs.{" "}
        <strong>GitHub Copilot began as a pair programmer</strong>: suggestions and chat while an engineer types.{" "}
        <strong>Claude Code began as an agent</strong>: you describe a task, it plans and makes the change, and you
        review the result. Both have grown towards the middle, and GitHub now lets teams run Claude as an agent inside
        GitHub. So the useful question for a team isn't which one wins, but which job you need done and how the two
        fit together.
      </p>

      <h2>Claude Code vs GitHub Copilot at a glance</h2>
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              <th className="py-2 pr-4"></th>
              <th className="py-2 pr-4">GitHub Copilot</th>
              <th className="py-2">Claude Code</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, copilot, claude]) => (
              <tr key={label} className="border-b border-border align-top">
                <td className="py-2.5 pr-4 font-medium">{label}</td>
                <td className="py-2.5 pr-4">{copilot}</td>
                <td className="py-2.5">{claude}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[13px] text-muted-foreground">
        From GitHub's and Anthropic's documentation and pricing pages, checked 9 October 2026.
      </p>

      <h2>Agent vs pair programmer: what's the difference?</h2>
      <p>
        A pair programmer works at the speed of the person typing. It suggests the next lines, answers questions about
        the code in front of you, and leaves every decision with the engineer. The risk is small and spread out: lots of
        small suggestions, each accepted or rejected in the moment.
      </p>
      <p>
        An agent works on a whole task. It reads the codebase, edits several files, runs tests and comes back with a
        diff. The risk is concentrated: one larger change that someone has to review properly. That changes what your
        team needs to be good at, from judging suggestions to scoping tasks and reviewing diffs.
      </p>
      <p>
        Both tools now do some of each. GitHub's{" "}
        <a href={COPILOT_PLANS} target="_blank" rel="noreferrer" className={link}>
          plan documentation
        </a>{" "}
        lists agent mode and a cloud agent on Copilot Business and Enterprise. The{" "}
        <a href={COPILOT_AGENT} target="_blank" rel="noreferrer" className={link}>
          cloud agent
        </a>{" "}
        researches a repository, plans and implements changes in an ephemeral cloud environment, and can be started
        from an issue or pull request. Claude Code, for its part, runs inside VS Code and JetBrains as well as the
        terminal. But the centre of gravity is still different, and that's what your team will feel day to day.
      </p>
      <BlogImage imageKey="claude-code-vs-github-copilot-for-teams/01-delegation-and-pairing" />

      <h2>Better together: Claude inside GitHub</h2>
      <p>
        According to GitHub's{" "}
        <a href={THIRD_PARTY} target="_blank" rel="noreferrer" className={link}>
          third-party agents documentation
        </a>
        , Copilot Business and Enterprise organisations can enable Anthropic's Claude and OpenAI's Codex as coding
        agents on GitHub. The feature is in public preview. An engineer assigns an issue to the agent or mentions it on a
        pull request, the agent opens a pull request, and the team reviews it like any other. GitHub says the generated
        code is scanned with CodeQL, secret scanning and dependency checks, and the agents use Actions minutes and
        Copilot's AI credits.
      </p>
      <p>
        That gives teams a practical middle path: keep Copilot as the everyday assistant in the editor, and use Claude,
        either through GitHub or through Claude Code directly, for larger tasks that end in a pull request.
      </p>

      <h2>Which fits your team's workflow?</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Choose GitHub Copilot as the standard</strong> if your code lives on GitHub, most engineers want help
          while they type, and you want one vendor for repositories, CI and AI with policies managed in one place.
        </li>
        <li>
          <strong>Choose Claude Code as the standard</strong> if you want to hand off whole tasks, run agents in CI or
          on a schedule, work across several IDEs and the terminal, or your repositories aren't all on GitHub.
        </li>
        <li>
          <strong>Use both</strong> if you want inline help for everyone and agent work for some. It's a common pattern,
          as long as both feed into the same review process.
        </li>
      </ul>

      <h2>What changes for your review process</h2>
      <p>
        Copilot's inline suggestions are reviewed by the engineer who accepts them, in the moment. Agent work, from
        either tool, arrives as a diff for someone else to review. If you adopt agents, your review standard has to
        cover scope creep, new dependencies, weakened tests and permission changes, because those are the ways a
        plausible-looking agent diff goes wrong. Our{" "}
        <Link to="/blog/claude-code-review-checklist" className={link}>
          review checklist for agent-written code
        </Link>{" "}
        covers both.
      </p>
      <BlogImage imageKey="claude-code-vs-github-copilot-for-teams/02-shared-review" />

      <h2>Cost for a team</h2>
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              <th className="py-2 pr-4">Plan</th>
              <th className="py-2">List price, checked 9 October 2026</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["GitHub Copilot Business", "$19 per seat per month, including 1,900 GitHub AI Credits per user"],
              ["GitHub Copilot Enterprise", "$39 per seat per month, including 3,900 GitHub AI Credits per user"],
              ["Claude Team, standard seat", "$20 per month billed annually, or $25 monthly"],
              ["Claude Team, premium seat (5x standard usage)", "$100 per month billed annually, or $125 monthly"],
              ["Claude Enterprise", "$20 per seat per month billed annually, plus usage at API rates"],
            ].map(([plan, price]) => (
              <tr key={plan} className="border-b border-border">
                <td className="py-2.5 pr-4 font-medium">{plan}</td>
                <td className="py-2.5">{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Sources:{" "}
        <a href={COPILOT_PLANS} target="_blank" rel="noreferrer" className={link}>
          GitHub Copilot plans
        </a>{" "}
        and{" "}
        <a href={CLAUDE_PRICING} target="_blank" rel="noreferrer" className={link}>
          Claude pricing
        </a>
        . Copilot Enterprise is designed for GitHub Enterprise Cloud, and GitHub notes Copilot isn't currently available
        for GitHub Enterprise Server. Heavy agent use is metered on both sides, so judge cost after a pilot, not from
        list prices.
      </p>

      <h2>Should we switch from Copilot to Claude Code?</h2>
      <p>
        Usually not as a first step. If Copilot is already rolled out, add agent work alongside it for a pilot group,
        measure what ships and what breaks, and then decide. Switching everyone at once throws away the habits your
        team has already built and makes it hard to tell what changed. Our{" "}
        <Link to="/blog/claude-code-rollout-playbook" className={link}>
          90-day Claude Code rollout playbook
        </Link>{" "}
        walks through a pilot like this.
      </p>

      <h2>Certify the skill, not the subscription</h2>
      <p>
        Whichever you standardise on, a licence doesn't tell you who uses it well. We run{" "}
        <Link to="/certifications/github-copilot" className={link}>
          GitHub Copilot training for teams
        </Link>
        , where engineers justify real calls on Copilot's suggestions, and a{" "}
        <Link to="/certifications/claude-code" className={link}>
          Claude Code certification track
        </Link>{" "}
        ending in a proctored task in a live repository. Comparing Cursor and Codex too? See{" "}
        <Link to="/blog/cursor-vs-claude-code-vs-codex-for-teams" className={link}>
          Claude Code vs Codex vs Cursor for teams
        </Link>
        .
      </p>

      <p className="mt-8 text-[13px] text-muted-foreground">
        Sources:{" "}
        <a href={COPILOT_PLANS} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          GitHub Copilot plans
        </a>
        ;{" "}
        <a href={COPILOT_AGENT} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          About Copilot cloud agent
        </a>
        ;{" "}
        <a href={THIRD_PARTY} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          About third-party agents
        </a>
        ;{" "}
        <a href={CLAUDE_DOCS} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Claude Code overview
        </a>
        ;{" "}
        <a href={CLAUDE_PRICING} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Claude pricing
        </a>
        . Checked 9 October 2026.
      </p>
    </>
  )
}
