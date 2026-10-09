import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

const link = "text-brand-orange underline underline-offset-4"
const CURSOR_DOCS = "https://cursor.com/docs"
const CURSOR_PRICING = "https://cursor.com/pricing"
const CLAUDE_DOCS = "https://code.claude.com/docs/en/overview"
const CLAUDE_PRICING = "https://claude.com/pricing"

const ROWS: [string, string, string][] = [
  ["What it is", "An AI code editor with a built-in coding agent", "An agentic coding tool from Anthropic"],
  ["Where engineers use it", "The Cursor editor, plus a CLI and cloud agents", "Terminal, VS Code, JetBrains, a desktop app and the web, including as an extension inside Cursor"],
  ["Models", "Several providers, including Anthropic, OpenAI and Google", "Anthropic's Claude models"],
  ["Project instructions", "Cursor rules", "CLAUDE.md, and it can read an existing AGENTS.md"],
  ["Extending it", "Plugins, skills, MCP and rules", "MCP, skills, hooks, plugins and subagents"],
  ["Automation", "Cloud agents and automations", "GitHub Actions, GitLab CI/CD, scheduled routines and the Agent SDK"],
  ["Team plan list price", "$40 per user per month (Teams)", "$20 per standard seat per month billed annually, $25 monthly (Team)"],
]

const QUESTIONS = [
  "Where do your engineers spend the day: inside one editor, or across the terminal, CI and several IDEs?",
  "Do you want to switch between model providers, or have you standardised on Anthropic?",
  "Which controls does your security team need on day one: SSO only, or audit logs, SCIM and per-repository access?",
  "How much work will run unattended, in CI or on a schedule, rather than with an engineer watching?",
  "Who will review agent-written changes, and against what standard?",
]

export function CursorVsClaudeCodeForTeamsPost() {
  return (
    <>
      <p>
        Cursor and Claude Code can both plan and make multi-file changes, so for a team the real difference is
        shape, not raw ability. <strong>Cursor is editor-first:</strong> an AI code editor where the agent lives
        next to the code your engineers already have open. <strong>Claude Code is agent-first:</strong> one engine
        that runs in the terminal, IDEs, a desktop app, the web and CI. Most comparisons are written for a solo
        developer choosing a tool. This one is for a lead choosing a standard for a team.
      </p>

      <div className="my-8 border border-brand-orange bg-card p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-orange">The short verdict</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px]">
          <li>
            <strong>Standardise on Cursor</strong> if your team lives in one editor, wants to switch between model
            providers, and values inline, visual review of each change.
          </li>
          <li>
            <strong>Standardise on Claude Code</strong> if work happens across the terminal, several IDEs and CI, you've
            settled on Anthropic's models, and you want agents running unattended in pipelines.
          </li>
          <li>
            <strong>Run both</strong> if different groups work differently. Claude Code installs as an extension inside
            Cursor, so this is less of a split than it sounds, provided you keep one review standard.
          </li>
        </ul>
      </div>

      <h2>Cursor vs Claude Code at a glance</h2>
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              <th className="py-2 pr-4"></th>
              <th className="py-2 pr-4">Cursor</th>
              <th className="py-2">Claude Code</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, cursor, claude]) => (
              <tr key={label} className="border-b border-border align-top">
                <td className="py-2.5 pr-4 font-medium">{label}</td>
                <td className="py-2.5 pr-4">{cursor}</td>
                <td className="py-2.5">{claude}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[13px] text-muted-foreground">
        From each vendor's documentation and pricing pages, checked 9 October 2026. Both change often, so confirm the
        details that matter to you before you sign.
      </p>

      <h2>Editor-first vs agent-first: how the work flows</h2>
      <p>
        In Cursor, the starting point is the editor. According to{" "}
        <a href={CURSOR_DOCS} target="_blank" rel="noreferrer" className={link}>
          Cursor's documentation
        </a>
        , the agent is built into the code editor, with plan mode, code review and integrations for GitHub, GitLab,
        Azure DevOps, Bitbucket, JetBrains, Slack and Linear. An engineer asks for a change, watches it land in the
        files they have open, and accepts or adjusts it there. That keeps the human close to every step.
      </p>
      <p>
        In Claude Code, the starting point is the task. According to{" "}
        <a href={CLAUDE_DOCS} target="_blank" rel="noreferrer" className={link}>
          Anthropic's overview
        </a>
        , the same engine runs in the terminal, VS Code, JetBrains, a desktop app and the browser, and the same
        CLAUDE.md, settings and MCP servers follow it across all of them. It can also run without anyone watching: in
        GitHub Actions or GitLab CI/CD, on a schedule, or triggered from Slack. That suits teams that want to hand off
        whole tasks, such as test backfills, dependency updates or first-pass reviews, and come back to a pull request.
      </p>
      <BlogImage imageKey="cursor-vs-claude-code-vs-codex-for-teams/01-workflow-fit" />

      <h2>What changes for your reviewers</h2>
      <p>
        The tool you pick changes where review happens, and that matters more for a team than any feature list.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>With Cursor,</strong> much of the review happens as the change is made, by the engineer who asked for
          it. That's fast, but it means the quality of review depends on each engineer's habits. Two engineers can
          accept very different things.
        </li>
        <li>
          <strong>With Claude Code,</strong> more work arrives as a finished diff or pull request, especially when it
          runs in CI or in the background. Review moves to the pull request, where a second person often sees it.
          Diffs can be larger, so reviewers need a clear checklist for scope creep and new dependencies.
        </li>
      </ul>
      <p>
        Either way, agree what "reviewed" means before rollout. Our{" "}
        <Link to="/blog/claude-code-review-checklist" className={link}>
          review checklist for agent-written code
        </Link>{" "}
        works for both tools.
      </p>

      <h2>Governance: what each team plan gives you</h2>
      <p>
        For a team, the admin controls decide what's safe to roll out. From each vendor's pricing page:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Cursor Teams</strong> includes centralised billing and administration, a team marketplace for
          internal rules, skills and plugins, cloud agents with shared team context, usage analytics, team-wide privacy
          mode and SAML/OIDC single sign-on. <strong>Cursor Enterprise</strong> adds pooled usage, SCIM, repository,
          model and MCP access controls, auto-run, browser and network controls, audit logs and an AI code tracking
          API.
        </li>
        <li>
          <strong>Claude Team</strong> includes Claude Code, single sign-on and domain verification, central billing,
          usage analytics, organisation-wide skills and organisation instructions. <strong>Claude Enterprise</strong>{" "}
          adds role-based access, SCIM, audit logs, a compliance API, custom data retention and spend limits. Claude
          Code also has managed settings that individual users can't override, and exports usage metrics through
          OpenTelemetry.
        </li>
      </ul>
      <p>
        The pattern is the same on both sides: single sign-on and analytics on the team plan, audit logs and SCIM on
        enterprise. If your security team needs audit logs from day one, budget for the enterprise tier of either.
      </p>
      <BlogImage imageKey="cursor-vs-claude-code-vs-codex-for-teams/03-governance-checks" />

      <h2>Seat cost for a team</h2>
      <p>
        List prices from{" "}
        <a href={CURSOR_PRICING} target="_blank" rel="noreferrer" className={link}>
          Cursor
        </a>{" "}
        and{" "}
        <a href={CLAUDE_PRICING} target="_blank" rel="noreferrer" className={link}>
          Claude
        </a>
        , checked 9 October 2026:
      </p>
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              <th className="py-2 pr-4">Plan</th>
              <th className="py-2">List price</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Cursor Teams", "$40 per user per month"],
              ["Cursor Enterprise", "Custom pricing"],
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
        Seat prices are only half the bill. Both vendors meter heavy use, so the real cost depends on how much work
        your engineers hand to the agent. Run a pilot, read the usage dashboards, then budget. Our guide to{" "}
        <Link to="/blog/measure-claude-code-impact" className={link}>
          measuring AI coding impact
        </Link>{" "}
        shows which numbers to track alongside cost.
      </p>

      <h2>When running both makes sense</h2>
      <p>
        Plenty of teams don't pick one. Anthropic publishes a Claude Code extension for Cursor, so an engineer can keep
        Cursor as their editor and run Claude Code inside it. If you go this way:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Share one set of project instructions.</strong> Claude Code can read an existing AGENTS.md, so keep
          shared conventions there and mirror the essentials into your Cursor rules.
        </li>
        <li>
          <strong>Use one review standard</strong> for every agent-written diff, whichever tool produced it.
        </li>
        <li>
          <strong>Watch the double spend.</strong> Two subscriptions per engineer adds up. Check usage after a month
          and drop whichever one people aren't using.
        </li>
      </ul>

      <h2>Five questions to settle before you choose</h2>
      <ol className="list-decimal space-y-2 pl-5">
        {QUESTIONS.map((q) => (
          <li key={q}>{q}</li>
        ))}
      </ol>
      <p>
        Weighing OpenAI's agent as well? See the three-way comparison:{" "}
        <Link to="/blog/cursor-vs-claude-code-vs-codex-for-teams" className={link}>
          Claude Code vs Codex vs Cursor for teams
        </Link>
        .
      </p>

      <h2>Certify the judgment, whichever you pick</h2>
      <p>
        The skills that decide whether either tool helps are the same: framing a task clearly, reviewing what the
        agent changed, and knowing when to take over. We run a{" "}
        <Link to="/certifications/cursor" className={link}>
          Cursor certification track
        </Link>{" "}
        and a{" "}
        <Link to="/certifications/claude-code" className={link}>
          Claude Code certification track
        </Link>
        , each ending in a proctored task inside the real tool, reviewed by a human assessor. We're independent of
        both vendors.
      </p>

      <p className="mt-8 text-[13px] text-muted-foreground">
        Sources:{" "}
        <a href={CURSOR_DOCS} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Cursor documentation
        </a>
        ;{" "}
        <a href={CURSOR_PRICING} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Cursor pricing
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
