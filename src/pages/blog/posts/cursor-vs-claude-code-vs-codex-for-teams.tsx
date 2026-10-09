import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

const link = "text-brand-orange underline underline-offset-4"
const CLAUDE_DOCS = "https://code.claude.com/docs/en/overview"
const CURSOR_DOCS = "https://cursor.com/docs"
const CODEX_DOCS = "https://learn.chatgpt.com/docs"

const ROWS: [string, string, string, string][] = [
  ["What it is", "An AI code editor and coding agent", "An agentic coding tool from Anthropic", "OpenAI's coding agent"],
  ["Where it runs", "The Cursor editor, plus a CLI and cloud agents", "Terminal, VS Code and JetBrains, a desktop app and the web", "The ChatGPT desktop app, a CLI, an IDE extension and Codex Cloud"],
  ["Models", "Models from several providers, including Anthropic, OpenAI and Google", "Anthropic's Claude models", "OpenAI's models"],
  ["Project instructions", "Rules", "CLAUDE.md (and it can read AGENTS.md)", "AGENTS.md"],
  ["Extending it", "Plugins, skills, MCP and rules", "MCP, skills, hooks, plugins and subagents", "Subagents, rules and config files"],
  ["Undo and isolation", "Local checkpoints, separate from Git", "Checkpoints for Claude's own file edits", "Git worktrees for local work"],
  ["Team controls", "Team and enterprise admin settings", "Managed settings and OpenTelemetry metrics", "Workspace analytics, compliance API and audit events"],
]

export function CursorVsClaudeCodeVsCodexForTeamsPost() {
  return (
    <>
      <p>
        Cursor, Claude Code and Codex can all plan and make multi-file changes
        across a codebase, so the choice for a team is less about raw ability
        and more about where your engineers work, which models you want, and how
        you'll govern the tool. Cursor is an AI code editor that works with
        models from several providers. Claude Code is Anthropic's agentic tool,
        usable from the terminal, IDEs, a desktop app and the web. Codex is
        OpenAI's agent across ChatGPT, a CLI, an IDE extension and the cloud.
        Many teams use more than one.
      </p>

      <h2>Cursor vs Claude Code vs Codex at a glance</h2>
      <div className="my-6 overflow-x-auto">
        <table className="blog-table min-w-[640px]">
          <thead>
            <tr><th></th><th>Cursor</th><th>Claude Code</th><th>Codex</th></tr>
          </thead>
          <tbody>
            {ROWS.map(([label, cursor, claude, codex]) => (
              <tr key={label}>
                <td className="font-semibold text-foreground">{label}</td>
                <td>{cursor}</td>
                <td>{claude}</td>
                <td>{codex}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[13px]">
        Based on each vendor's documentation, checked 6 October 2026. All three
        change quickly, so confirm the details that matter to you before you
        decide.
      </p>
      <div className="my-8 grid gap-px overflow-hidden border border-border bg-border text-[14px] sm:grid-cols-3">
        {[
          { tool: "Claude Code", track: "/certifications/claude-code", h2h: [
            { to: "/blog/cursor-vs-claude-code-for-teams", label: "Cursor vs Claude Code for teams" },
            { to: "/blog/claude-code-vs-github-copilot-for-teams", label: "Claude Code vs GitHub Copilot" },
          ] },
          { tool: "Codex", track: "/certifications/codex", h2h: [
            { to: "/blog/codex-certification", label: "Is there a Codex certification?" },
          ] },
          { tool: "Cursor", track: "/certifications/cursor", h2h: [
            { to: "/blog/cursor-vs-claude-code-for-teams", label: "Cursor vs Claude Code for teams" },
          ] },
        ].map((col) => (
          <div key={col.tool} className="bg-background p-4">
            <p className="font-heading font-bold">{col.tool}</p>
            <ul className="mt-2 space-y-1.5">
              <li>
                <Link to={col.track} className={link}>{col.tool} training for teams</Link>
              </li>
              {col.h2h.map((h) => (
                <li key={h.to}>
                  <Link to={h.to} className={link}>{h.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2>Choose by where your engineers work</h2>
      <p>
        <strong>Cursor</strong> suits teams that live in the editor. Its{" "}
        <a href={CURSOR_DOCS} target="_blank" rel="noreferrer" className={link}>
          documentation
        </a>{" "}
        describes it as a coding agent built into an AI code editor, with plan
        mode, code review and integrations with GitHub, GitLab, Azure DevOps,
        Bitbucket, JetBrains, Slack and Linear.
      </p>
      <p>
        <strong>Claude Code</strong> suits teams that work across surfaces or
        automate a lot. According to{" "}
        <a href={CLAUDE_DOCS} target="_blank" rel="noreferrer" className={link}>
          Anthropic's overview
        </a>
        , the same engine runs in the terminal, VS Code, JetBrains, a desktop
        app and the browser, and it can run in CI through GitHub Actions or
        GitLab CI/CD. It can also be installed as an extension inside Cursor,
        so the two aren't mutually exclusive.
      </p>
      <p>
        <strong>Codex</strong> suits teams already on ChatGPT. OpenAI's{" "}
        <a href={CODEX_DOCS} target="_blank" rel="noreferrer" className={link}>
          Codex documentation
        </a>{" "}
        lists the ChatGPT desktop app, a CLI, an IDE extension and Codex Cloud,
        with work running either on the developer's machine or in a cloud
        environment, and access through ChatGPT's work plans.
      </p>

      <BlogImage imageKey="cursor-vs-claude-code-vs-codex-for-teams/01-workflow-fit" />
      <h2>Choose by model strategy</h2>
      <p>
        If you want to switch between models from different providers in one
        place, Cursor is built for that. If you've standardised on Anthropic's
        models, Claude Code gives you the most direct route. If you've
        standardised on OpenAI, Codex does the same. A multi-tool setup is
        common, and that makes the next point important.
      </p>

      <BlogImage imageKey="cursor-vs-claude-code-vs-codex-for-teams/02-model-strategy" />
      <h2>Choose by how you'll govern it</h2>
      <p>
        For a team, governance often matters more than features. Check how
        each tool lets you:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Enforce rules centrally.</strong> Claude Code has managed settings that individual users can't override. Cursor and Codex both offer team and enterprise admin controls.</li>
        <li><strong>Control what the agent can run.</strong> Claude Code and Codex both document permission and sandboxing controls; check Cursor's equivalent settings for your plan. Agree defaults before rollout, not after an incident.</li>
        <li><strong>See usage and cost.</strong> Claude Code exports OpenTelemetry metrics. Codex lists workspace analytics and a compliance API with audit events.</li>
        <li><strong>Undo safely.</strong> Cursor's and Claude Code's checkpoints help within a session, but both vendors say to rely on Git for real version control.</li>
      </ul>

      <BlogImage imageKey="cursor-vs-claude-code-vs-codex-for-teams/03-governance-checks" />
      <h2>Best AI coding assistant for enterprise? Ask 3 questions first</h2>
      <p>
        There's no single best tool for every enterprise. Settle these three
        things first and the shortlist usually picks itself:
      </p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          <strong>Where does your team work?</strong> One editor points to
          Cursor or GitHub Copilot; the terminal, several IDEs and CI point to
          Claude Code or Codex.
        </li>
        <li>
          <strong>Which models do you want?</strong> Several providers in one
          place points to Cursor; a single provider points to that provider's
          own agent.
        </li>
        <li>
          <strong>What does governance need on day one?</strong> If you need
          audit logs, SCIM and per-repository controls, price the enterprise
          tier of whichever tool you choose, and agree permission defaults
          before rollout.
        </li>
      </ol>

      <h2>How to standardise if you use more than one</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Share one set of project instructions.</strong> Codex uses
          AGENTS.md, and Anthropic says Claude Code can read an existing
          AGENTS.md alongside CLAUDE.md, so one file can serve both. Cursor uses
          its own rules, so keep those in sync.
        </li>
        <li>
          <strong>Use one review standard for every agent-written diff,</strong>{" "}
          whichever tool produced it. Our{" "}
          <Link to="/blog/claude-code-review-checklist" className={link}>
            review checklist
          </Link>{" "}
          works for all three.
        </li>
        <li>
          <strong>Measure outcomes, not the tool.</strong> Compare shipped
          changes, review time and change failures across teams, as described
          in{" "}
          <Link to="/blog/measure-claude-code-impact" className={link}>
            how to measure Claude Code impact
          </Link>
          .
        </li>
      </ul>

      <BlogImage imageKey="cursor-vs-claude-code-vs-codex-for-teams/04-one-review-standard" />
      <h2>Certify the judgment, whichever tool you pick</h2>
      <p>
        The skills that matter are the same across all three: framing a task
        clearly, reviewing what the agent changed, and knowing when to take
        over. We run separate tracks for{" "}
        <Link to="/certifications/cursor" className={link}>Cursor</Link>,{" "}
        <Link to="/certifications/claude-code" className={link}>Claude Code</Link>{" "}
        and{" "}
        <Link to="/certifications/codex" className={link}>Codex</Link>
        , each ending in a proctored task inside the real tool. We're
        independent of all three vendors. For what each vendor offers itself,
        see our posts on{" "}
        <Link to="/blog/cursor-certification" className={link}>Cursor</Link>,{" "}
        <Link to="/blog/claude-code-certification" className={link}>Claude Code</Link>{" "}
        and{" "}
        <Link to="/blog/codex-certification" className={link}>Codex</Link>{" "}
        certification.
      </p>

      <p className="mt-8 text-[13px] text-muted-foreground">
        Sources:{" "}
        <a href={CURSOR_DOCS} target="_blank" rel="noreferrer" className="underline underline-offset-4">Cursor documentation</a>;{" "}
        <a href="https://cursor.com/docs/agent/overview" target="_blank" rel="noreferrer" className="underline underline-offset-4">Cursor Agent overview</a>;{" "}
        <a href={CLAUDE_DOCS} target="_blank" rel="noreferrer" className="underline underline-offset-4">Claude Code overview</a>;{" "}
        <a href="https://code.claude.com/docs/en/monitoring-usage" target="_blank" rel="noreferrer" className="underline underline-offset-4">Claude Code monitoring</a>;{" "}
        <a href={CODEX_DOCS} target="_blank" rel="noreferrer" className="underline underline-offset-4">Codex documentation</a>.
        Checked 6 October 2026.
      </p>
    </>
  )
}
