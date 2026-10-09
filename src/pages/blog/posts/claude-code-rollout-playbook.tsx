import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

const link = "text-brand-orange underline underline-offset-4"
const DOCS = "https://code.claude.com/docs/en"

const PHASES: [string, string, string][] = [
  ["Days 0–14", "Prepare", "Policy, managed settings, permissions, telemetry, and a delivery baseline"],
  ["Days 15–45", "Pilot", "10–20 engineers on real work, a shared CLAUDE.md and a review checklist"],
  ["Days 46–60", "Assess", "Check skills and delivery against the baseline, then decide"],
  ["Days 61–90", "Expand", "Roll out by repository and role, train the next cohort, keep measuring"],
]

export function ClaudeCodeRolloutPlaybookPost() {
  return (
    <>
      <p>
        A Claude Code rollout goes better when it's run like any other
        engineering change: set the guardrails first, pilot with a small
        group, check what actually changed, then expand. This playbook lays
        out a 90-day plan for engineering teams, with an assessment
        checkpoint at day 60 so the decision to expand rests on evidence
        rather than enthusiasm. The phases are our recommendation; the
        technical details come from Anthropic's Claude Code documentation.
      </p>

      <h2>The 90-day Claude Code rollout plan at a glance</h2>
      <div className="my-6 overflow-x-auto">
        <table className="blog-table min-w-[520px]">
          <thead>
            <tr><th>When</th><th>Phase</th><th>What happens</th></tr>
          </thead>
          <tbody>
            {PHASES.map(([when, phase, what]) => (
              <tr key={phase}>
                <td className="font-semibold text-foreground">{when}</td>
                <td>{phase}</td>
                <td>{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <BlogImage imageKey="claude-code-rollout-playbook/01-90-day-roadmap" />
      <p>
        Want the full plan with worksheets? Download the free{" "}
        <a href="/resources/sthuthi-claude-code-rollout-playbook.pdf" download className={link}>
          90-day rollout playbook (PDF)
        </a>
        , or{" "}
        <Link to="/contact?reason=book-track&track=Claude%20Code" className={link}>
          talk to us about running the pilot
        </Link>
        .
      </p>
      <h2>Why the plan has an assessment checkpoint</h2>
      <p>
        Two findings make a checkpoint worth the effort. Google's{" "}
        <a href="https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report" target="_blank" rel="noreferrer" className={link}>
          2025 DORA report
        </a>
        , based on nearly 5,000 technology professionals, found that AI
        adoption has a positive relationship with delivery throughput but
        still a negative relationship with delivery stability. Its summary is
        that AI "doesn't fix a team; it amplifies what's already there."
      </p>
      <p>
        And people's own sense of the gain is unreliable. In{" "}
        <a href="https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/" target="_blank" rel="noreferrer" className={link}>
          METR's 2025 study
        </a>{" "}
        of 16 experienced open-source developers, tasks took 19% longer with
        AI tools, yet the developers believed afterwards that AI had sped them
        up by 20%. METR is clear that this doesn't mean AI slows most
        developers down. It does mean you shouldn't decide a company-wide
        rollout on how the pilot felt.
      </p>

      <h2>Days 0–14: how to prepare the rollout</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Write a short usage policy.</strong> Which repositories are
          in scope, which are off-limits, what must always be reviewed by a
          person, and how secrets are handled.
        </li>
        <li>
          <strong>Use managed settings for the rules that can't bend.</strong>{" "}
          Claude Code reads settings from several places, and{" "}
          <a href={`${DOCS}/settings`} target="_blank" rel="noreferrer" className={link}>
            managed settings
          </a>{" "}
          sit at the top: they apply to everyone your organisation deploys them
          to, and Anthropic's docs say nothing a user sets overrides them, apart
          from a few security-sensitive exceptions. Shared project settings live
          in <code>.claude/settings.json</code>, checked into the repository.
        </li>
        <li>
          <strong>Decide permissions up front.</strong> Choose the permission
          mode, allowlist the commands you trust and consider sandboxing, as
          described in Anthropic's{" "}
          <a href={`${DOCS}/permissions`} target="_blank" rel="noreferrer" className={link}>
            permissions guide
          </a>
          .
        </li>
        <li>
          <strong>Turn on telemetry.</strong> Claude Code exports
          OpenTelemetry metrics once <code>CLAUDE_CODE_ENABLE_TELEMETRY=1</code>{" "}
          is set, and administrators can set it for everyone through managed
          settings. See{" "}
          <Link to="/blog/measure-claude-code-impact" className={link}>
            how to measure Claude Code impact
          </Link>{" "}
          for what to track.
        </li>
        <li>
          <strong>Record a baseline.</strong> Before anyone starts, capture
          the delivery numbers you already have: pull request cycle time, review
          turnaround, deployment frequency, change failure rate and rework.
        </li>
      </ul>

      <BlogImage imageKey="claude-code-rollout-playbook/02-guardrails-before-access" />
      <h2>Days 15–45: how to run the pilot</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Pick 10 to 20 engineers who work in live repositories,</strong>{" "}
          including at least one reviewer per team, rather than only the most
          enthusiastic volunteers.
        </li>
        <li>
          <strong>Agree a shared CLAUDE.md.</strong> Anthropic recommends
          checking it into git so the team can contribute, keeping it short,
          and including commands, code style that differs from defaults,
          testing instructions and repository conventions.
        </li>
        <li>
          <strong>Adopt one review standard.</strong> Use a checklist for
          agent-written diffs, like our{" "}
          <Link to="/blog/claude-code-review-checklist" className={link}>
            Claude Code review checklist
          </Link>
          , and add it to the pull request template.
        </li>
        <li>
          <strong>Make non-negotiable checks deterministic.</strong> Anthropic
          describes hooks as deterministic, unlike CLAUDE.md instructions, which
          are advisory. Use them for things like running a linter after edits or
          blocking writes to protected folders.
        </li>
        <li>
          <strong>Hold a short weekly review.</strong> What worked, what went
          wrong, and which rules belong in CLAUDE.md, a hook or the policy.
        </li>
      </ul>

      <BlogImage imageKey="claude-code-rollout-playbook/03-pilot-review-loop" />
      <h2>Days 46–60: how to run the assessment checkpoint</h2>
      <p>
        This is the step most rollouts skip. Check two things separately:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Skills.</strong> Can each pilot engineer scope a task, direct
          Claude Code through it, review the resulting diff for scope creep and
          new dependencies, and explain the permission boundaries? Observe this
          on a real task, not with a quiz. Our{" "}
          <Link to="/certifications/claude-code" className={link}>
            Claude Code certification track
          </Link>{" "}
          is built for exactly this checkpoint, with a proctored task in a live
          repository reviewed by a human assessor. If you'd rather not run the
          cohort yourself, see our{" "}
          <Link to="/certifications/claude-code" className={link}>
            Claude Code training for teams
          </Link>
          . Deciding between a kickoff workshop and an assessment? See{" "}
          <Link to="/compare/assessed-certification-vs-claude-code-workshops" className={link}>
            Claude Code workshops vs assessed certification
          </Link>
          .
        </li>
        <li>
          <strong>Delivery.</strong> Compare the pilot's numbers with your
          baseline. Look at shipped changes, review time, rework and change
          failures, not lines of code.
        </li>
      </ul>
      <p>Then make one of three decisions:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Expand</strong> if skills are solid and delivery improved without worse stability.</li>
        <li><strong>Adjust</strong> if gains came with more rework or incidents: tighten review, permissions or hooks, then re-run the checkpoint.</li>
        <li><strong>Pause</strong> if neither skills nor delivery moved. Find out why before spending more.</li>
      </ul>

      <BlogImage imageKey="claude-code-rollout-playbook/04-assessment-decision" />
      <h2>Days 61–90: how to expand</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Roll out by repository and role,</strong> not by licence count. Start where review practices and tests are strongest.</li>
        <li><strong>Use pilot engineers as reviewers and mentors</strong> for the next cohort.</li>
        <li><strong>Move proven rules into managed settings</strong> so they apply everywhere.</li>
        <li><strong>Keep the dashboards running</strong> and repeat the checkpoint for each new cohort.</li>
      </ul>

      <BlogImage imageKey="claude-code-rollout-playbook/05-expand-by-repository" />
      <h2>Common rollout mistakes</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li><strong>Buying seats and calling it adoption.</strong> Usage shows who opened the tool, not who uses it well.</li>
        <li><strong>Measuring lines of code.</strong> More code is not the same as more shipped value.</li>
        <li><strong>Skipping the baseline.</strong> Without one, every result is a guess.</li>
        <li><strong>Letting each team invent its own rules.</strong> Shared settings, a shared CLAUDE.md and one review standard prevent drift.</li>
        <li><strong>Relying on how the pilot felt.</strong> As METR found, perceived speed-ups can point the wrong way.</li>
      </ul>

      <p>
        For the budget side of the same decision, read{" "}
        <Link to="/blog/should-companies-certify-claude-code-teams" className={link}>
          should companies certify their Claude Code teams
        </Link>{" "}
        and{" "}
        <Link to="/blog/business-case-for-certification" className={link}>
          how to build the business case
        </Link>
        . To see how other teams ran their cohorts, see our{" "}
        <Link to="/case-studies" className={link}>
          case studies
        </Link>
        .
      </p>

      <p className="mt-8 text-[13px] text-muted-foreground">
        Sources:{" "}
        <a href={`${DOCS}/settings`} target="_blank" rel="noreferrer" className="underline underline-offset-4">Claude Code settings</a>;{" "}
        <a href={`${DOCS}/permissions`} target="_blank" rel="noreferrer" className="underline underline-offset-4">Configure permissions</a>;{" "}
        <a href={`${DOCS}/best-practices`} target="_blank" rel="noreferrer" className="underline underline-offset-4">Best practices for Claude Code</a>;{" "}
        <a href={`${DOCS}/monitoring-usage`} target="_blank" rel="noreferrer" className="underline underline-offset-4">Monitoring usage</a>;{" "}
        <a href="https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report" target="_blank" rel="noreferrer" className="underline underline-offset-4">2025 DORA report announcement</a>;{" "}
        <a href="https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/" target="_blank" rel="noreferrer" className="underline underline-offset-4">METR, July 2025</a>.
        Checked 6 October 2026.
      </p>
    </>
  )
}
