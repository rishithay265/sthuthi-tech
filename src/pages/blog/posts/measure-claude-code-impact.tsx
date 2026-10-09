import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

const link = "text-brand-orange underline underline-offset-4"
const DOCS = "https://code.claude.com/docs/en"
const NBER = "https://www.nber.org/papers/w35275"

const OTEL: [string, string][] = [
  ["claude_code.session.count", "Sessions started"],
  ["claude_code.lines_of_code.count", "Lines of code modified"],
  ["claude_code.pull_request.count", "Pull requests created"],
  ["claude_code.commit.count", "Git commits created"],
  ["claude_code.cost.usage", "Session cost in USD"],
  ["claude_code.token.usage", "Tokens used"],
  ["claude_code.code_edit_tool.decision", "Accept or reject decisions on code edits"],
  ["claude_code.active_time.total", "Active time in seconds"],
]

const SCORECARD: [string, string, string, string][] = [
  ["Adoption", "Active users, sessions per user", "Claude Code telemetry", "High usage isn't the same as value"],
  ["Cost", "Cost per active engineer per month", "Claude Code telemetry", "Cheap but unused, or costly but shipping: read it with delivery"],
  ["Flow", "Pull request cycle time, review turnaround", "Git host", "Faster reviews can mean lighter reviews"],
  ["Delivery", "Deployment frequency, lead time for changes", "CI/CD", "Compare against a baseline, not last week"],
  ["Quality", "Change failure rate, rework, escaped defects", "Incidents, issue tracker", "Quality problems show up weeks later"],
  ["Skill", "Who can direct and review agent work safely", "An observed assessment", "Self-ratings are unreliable"],
]

export function MeasureClaudeCodeImpactPost() {
  return (
    <>
      <p>
        To measure Claude Code impact, track three layers together: how much
        the tool is used and what it costs, whether more work actually ships,
        and whether quality holds. Claude Code's built-in telemetry covers the
        first layer. The other two come from your Git host, CI/CD pipeline and
        incident records, measured against a baseline taken before rollout.
        Counting lines of code on its own will mislead you.
      </p>

      <h2>Why lines of code is the wrong measure</h2>
      <p>
        The clearest evidence comes from{" "}
        <a href={NBER} target="_blank" rel="noreferrer" className={link}>
          "Writing Code vs. Shipping Code"
        </a>
        , an NBER working paper by Demirer, Musolff and Yang (May 2026, revised
        September 2026) that studied more than 500,000 GitHub developers. For
        developers using synchronous coding agents, it found lines of code rose
        958% and pull requests 86%, but releases rose only 20%. The gains
        shrink at each step from writing code to shipping it.
      </p>
      <p>
        Google's{" "}
        <a href="https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report" target="_blank" rel="noreferrer" className={link}>
          2025 DORA report
        </a>{" "}
        points the same way: AI adoption has a positive relationship with
        delivery throughput but a negative one with delivery stability. And
        self-reports aren't a substitute. In{" "}
        <a href="https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/" target="_blank" rel="noreferrer" className={link}>
          METR's 2025 study
        </a>
        , experienced developers took 19% longer with AI tools while believing
        they'd been 20% faster.
      </p>

      <BlogImage imageKey="measure-claude-code-impact/01-writing-versus-shipping" />
      <h2>What Claude Code measures for you</h2>
      <p>
        Claude Code exports OpenTelemetry metrics and events. According to
        Anthropic's{" "}
        <a href={`${DOCS}/monitoring-usage`} target="_blank" rel="noreferrer" className={link}>
          monitoring documentation
        </a>
        , the metrics include:
      </p>
      <div className="my-6 overflow-x-auto">
        <table className="blog-table min-w-[480px]">
          <thead>
            <tr><th>Metric</th><th>What it counts</th></tr>
          </thead>
          <tbody>
            {OTEL.map(([name, what]) => (
              <tr key={name}>
                <td><code>{name}</code></td>
                <td>{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Telemetry is off until <code>CLAUDE_CODE_ENABLE_TELEMETRY=1</code> is
        set, along with an exporter and endpoint. Administrators can set these
        for everyone through managed settings. Metrics can be broken down by
        user and organisation, and cost and token metrics by model.
      </p>
      <p>
        These numbers are good for adoption and cost: who is using the tool, how
        often, and what it costs per engineer. Treat lines of code, commits and
        edit acceptance as activity measures. They tell you work is happening,
        not that it's shipping or that it's any good.
      </p>

      <BlogImage imageKey="measure-claude-code-impact/02-telemetry-boundary" />
      <h2>What to measure alongside it</h2>
      <p>
        Pair the telemetry with delivery and quality numbers you probably
        already collect:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Pull request cycle time and review turnaround,</strong> from your Git host. If agents produce more code, review is often where it piles up.</li>
        <li><strong>Deployment frequency and lead time for changes,</strong> from CI/CD. This is the "shipping" end of the NBER finding.</li>
        <li><strong>Change failure rate and rework,</strong> from incidents and reverted or follow-up changes. This is the stability side DORA warns about.</li>
        <li><strong>Escaped defects,</strong> from your issue tracker.</li>
      </ul>

      <h2>A simple Claude Code impact scorecard</h2>
      <div className="my-6 overflow-x-auto">
        <table className="blog-table min-w-[560px]">
          <thead>
            <tr><th>Layer</th><th>Measure</th><th>Source</th><th>Trap to avoid</th></tr>
          </thead>
          <tbody>
            {SCORECARD.map(([layer, measure, source, trap]) => (
              <tr key={layer}>
                <td className="font-semibold text-foreground">{layer}</td>
                <td>{measure}</td>
                <td>{source}</td>
                <td>{trap}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <BlogImage imageKey="measure-claude-code-impact/03-impact-scorecard" />
      <p>
        Want this as a working spreadsheet? Download the free{" "}
        <a href="/resources/sthuthi-claude-code-impact-scorecard.xlsx" download className="text-brand-orange underline underline-offset-4">
          Claude Code impact scorecard (Excel)
        </a>
        . For a real example of a flow metric, The Payzon reported a 35% reduction in code review turnaround on its
        payment gateway microservices within 30 days of its first cohort. That's a client-reported figure, published
        with permission, and it's exactly the kind of number to check against your own baseline.{" "}
        <Link to="/case-studies/the-payzon" className="text-brand-orange underline underline-offset-4">
          Read the Payzon case study
        </Link>
        .
      </p>
      <h2>How to set up a fair comparison</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li><strong>Take a baseline</strong> of the delivery and quality measures for several weeks before rollout.</li>
        <li><strong>Compare like with like:</strong> the pilot team against its own baseline, or against a similar team, under the same release rules.</li>
        <li><strong>Read results at 30, 60 and 90 days.</strong> Early numbers often include a learning dip.</li>
        <li><strong>Look at cost per shipped change,</strong> not cost per line of code.</li>
        <li><strong>Write down what else changed</strong> in the period, such as a reorganisation, a big launch or a new CI setup, so you don't credit the tool for it.</li>
      </ol>

      <BlogImage imageKey="measure-claude-code-impact/04-fair-baseline" />
      <h2>Measure skill separately from output</h2>
      <p>
        Delivery metrics tell you what happened across a team. They don't tell
        you which engineers can be trusted to direct an agent on a sensitive
        repository. That needs an observed check: someone scoping a real task,
        reviewing the agent's diff and explaining their decisions. That's the
        gap our{" "}
        <Link to="/certifications/claude-code" className={link}>
          Claude Code certification track
        </Link>{" "}
        fills, and it fits naturally into the checkpoint in our{" "}
        <Link to="/blog/claude-code-rollout-playbook" className={link}>
          90-day Claude Code rollout playbook
        </Link>
        .
      </p>
      <p>
        For the review habits worth measuring, see the{" "}
        <Link to="/blog/claude-code-review-checklist" className={link}>
          Claude Code review checklist
        </Link>
        , and for why usage dashboards aren't enough, read{" "}
        <Link to="/blog/usage-vs-proficiency" className={link}>
          AI adoption vs. proficiency
        </Link>
        .
      </p>

      <BlogImage imageKey="measure-claude-code-impact/05-output-versus-skill" />
      <p className="mt-8 text-[13px] text-muted-foreground">
        Sources:{" "}
        <a href={NBER} target="_blank" rel="noreferrer" className="underline underline-offset-4">Demirer, Musolff and Yang, NBER Working Paper 35275</a>;{" "}
        <a href={`${DOCS}/monitoring-usage`} target="_blank" rel="noreferrer" className="underline underline-offset-4">Claude Code monitoring usage</a>;{" "}
        <a href="https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report" target="_blank" rel="noreferrer" className="underline underline-offset-4">2025 DORA report announcement</a>;{" "}
        <a href="https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/" target="_blank" rel="noreferrer" className="underline underline-offset-4">METR, July 2025</a>.
        Checked 6 October 2026.
      </p>
    </>
  )
}
