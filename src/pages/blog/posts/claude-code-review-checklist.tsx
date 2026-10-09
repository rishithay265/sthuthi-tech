import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

const link = "text-brand-orange underline underline-offset-4"
const DOCS = "https://code.claude.com/docs/en"

export function ClaudeCodeReviewChecklistPost() {
  return (
    <>
      <p>
        Claude Code can write a working change in minutes, but someone still
        has to decide whether it should merge. This Claude Code review
        checklist covers what to check in an agent-written diff before you
        approve it: scope, verification, dependencies, permissions and
        configuration, security, and whether you can explain every change.
        It's the same set of judgment calls our{" "}
        <Link to="/certifications/claude-code" className={link}>
          Claude Code certification
        </Link>{" "}
        assesses.
      </p>

      <h2>The Claude Code review checklist</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li><strong>Scope:</strong> every changed file belongs to the task you asked for.</li>
        <li><strong>No drive-by changes:</strong> no unrelated refactors, renames or formatting churn.</li>
        <li><strong>Evidence:</strong> you've seen the test or build output, not just a claim that it passed.</li>
        <li><strong>Tests weren't weakened:</strong> no deleted, skipped or loosened tests to get a pass.</li>
        <li><strong>Root cause:</strong> the fix addresses the cause, not just the symptom or the error message.</li>
        <li><strong>Dependencies:</strong> any new package, version change or lockfile change was intended.</li>
        <li><strong>Permissions and config:</strong> no unexpected changes to Claude Code settings, hooks, MCP config, CI or secrets.</li>
        <li><strong>Security:</strong> untrusted input is handled, and no keys or credentials appear in the diff.</li>
        <li><strong>The real diff:</strong> you reviewed <code>git diff</code>, including changes made by shell commands, not only Claude's summary.</li>
        <li><strong>You can explain it:</strong> you could defend every change to a reviewer without asking Claude.</li>
      </ol>

      <h2>1. Check the scope first</h2>
      <p>
        Start with the file list before you read any code. If you asked for a
        fix to the login timeout and the diff touches billing, that's your
        first finding. Agents often tidy up nearby code, rename things for
        consistency or reformat files they opened. Each of those may be
        harmless on its own, but together they make the change harder to
        review and harder to revert.
      </p>
      <p>
        Anthropic's own{" "}
        <a href={`${DOCS}/best-practices`} target="_blank" rel="noreferrer" className={link}>
          Claude Code best practices
        </a>{" "}
        include this check in their suggested review prompt: confirm that
        "nothing outside the task's scope changed." The cheapest way to keep
        scope tight is upstream. For multi-file changes, use plan mode so
        Claude explores and proposes a plan before it edits anything, then
        compare the diff against that plan.
      </p>

      <h2>2. Ask for evidence, not reassurance</h2>
      <p>
        Claude stops when the work looks done. The best-practices guide
        recommends giving it a check it can run, such as tests, a build or a
        linter, and having it "show evidence rather than asserting success":
        the command it ran and what that command returned. When you review,
        look for that output. If it isn't there, run the checks yourself.
      </p>
      <p>
        Then read the tests, not just the result. A suite can go green because
        a failing test was deleted, skipped or rewritten to expect the wrong
        value. Also check that the change fixes the cause. Anthropic's guide
        gives the example prompt "address the root cause, don't suppress the
        error", which is exactly the habit a reviewer should check for.
      </p>

      <BlogImage imageKey="claude-code-review-checklist/02-verification-evidence" />
      <h2>3. Treat new dependencies as a decision</h2>
      <p>
        Look at <code>package.json</code>, <code>requirements.txt</code>, lockfiles and
        any vendored code. A new library might be fine, but it should be a
        choice someone made, not a side effect. Ask whether the codebase
        already has a library that does the job, whether the package is
        maintained and licensed in a way you can accept, and whether a version
        bump elsewhere in the lockfile was intended. If you want Claude to
        avoid adding packages, say so in the task, as Anthropic's guide does
        with "build from scratch without libraries other than the ones already
        used in the codebase."
      </p>

      <BlogImage imageKey="claude-code-review-checklist/01-scope-and-dependencies" />
      <h2>4. Check permissions and configuration changes</h2>
      <p>
        Some files change what the agent, or your pipeline, is allowed to do
        next time. Give these extra scrutiny:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li><code>.claude/settings.json</code> and other settings files, which hold permission rules and hooks</li>
        <li><code>CLAUDE.md</code>, which Claude reads at the start of every session</li>
        <li><code>.mcp.json</code>, which defines project MCP servers</li>
        <li>CI workflows, deployment config and anything that handles secrets</li>
      </ul>
      <p>
        Anthropic's{" "}
        <a href={`${DOCS}/security`} target="_blank" rel="noreferrer" className={link}>
          Claude Code security guidance
        </a>{" "}
        is explicit that you're responsible for reviewing proposed code and
        commands before approval, and recommends that you "verify proposed
        changes to critical files." It also notes that reviewing{" "}
        <code>.mcp.json</code> doesn't show every MCP server a session can load,
        because servers can be configured outside the repository too. Before
        the agent runs unattended, decide what it may touch using{" "}
        <a href={`${DOCS}/permissions`} target="_blank" rel="noreferrer" className={link}>
          permission rules
        </a>{" "}
        and sandboxing, rather than relying on review afterwards.
      </p>

      <BlogImage imageKey="claude-code-review-checklist/03-permissions-and-config" />
      <h2>5. Look for the usual security problems</h2>
      <p>
        AI-written code needs the same security review as any other code, and
        it doesn't always get it. Veracode's testing found that 45 percent of
        AI-generated code samples failed basic security tests; we break that
        research down in{" "}
        <Link to="/blog/ai-code-vulnerabilities" className={link}>
          our post on AI code vulnerabilities
        </Link>
        . In the diff, trace user input to where it's used, look for string-built
        queries and commands, and search for anything that looks like a key or
        token. Claude Code also has a built-in <code>/security-review</code>{" "}
        command for an on-demand pass over your branch's changes, which is a
        useful second check rather than a replacement for yours.
      </p>

      <BlogImage imageKey="claude-code-review-checklist/04-security-review" />
      <h2>6. Review the real diff, not the summary</h2>
      <p>
        Claude's end-of-task summary describes what it believes it changed.
        Review the actual <code>git diff</code>. This matters because changes made
        through shell commands can sit outside what you watched. Anthropic
        notes that Claude Code's checkpoints "only track changes made through
        Claude's file editing tools", so files changed by a script, a code
        generator or a migration command won't be undone by rewinding. Your
        version control is the source of truth.
      </p>

      <h2>7. Make sure you can explain every change</h2>
      <p>
        The final check is the simplest and the most telling. Could you walk a
        colleague through each change, and say why it's safe, without asking
        Claude? If not, you aren't ready to approve it. This is the habit we
        weight most heavily in our assessment, where engineers explain their
        review of an agent's diff to a human assessor before it merges.
      </p>

      <BlogImage imageKey="claude-code-review-checklist/05-real-diff-and-explanation" />
      <h2>Tools that make review easier</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>A fresh-context reviewer.</strong> Anthropic recommends having
          a subagent review the diff in a fresh context, or running the bundled{" "}
          <code>/code-review</code> skill, because a reviewer that didn't write
          the code isn't biased toward it. Its guide also warns that a reviewer
          asked to find gaps will usually report some, so ask it to flag only
          issues that affect correctness or the stated requirements.
        </li>
        <li>
          <strong>Hooks for non-negotiables.</strong> Hooks run scripts at set
          points in Claude's workflow. Unlike CLAUDE.md instructions, which are
          advisory, Anthropic describes hooks as deterministic, so use them for
          checks that must happen every time, such as linting after edits or
          blocking writes to a protected folder.
        </li>
        <li>
          <strong>Plan mode for bigger changes.</strong> Reviewing a plan before
          any code exists is faster than reviewing a large diff afterwards.
        </li>
      </ul>

      <h2>Copy this checklist into your PR template</h2>
      <pre className="my-6 overflow-x-auto border border-border bg-secondary/40 p-4 font-mono text-[12px] leading-relaxed text-foreground">
{`## Agent-written change review
- [ ] Every changed file is in scope for this task
- [ ] No unrelated refactors, renames or formatting churn
- [ ] I saw test/build/lint output (not just "tests pass")
- [ ] No tests were deleted, skipped or loosened
- [ ] The fix addresses the root cause
- [ ] New or changed dependencies were intended
- [ ] No unexpected changes to .claude/, CLAUDE.md, .mcp.json, CI or secrets
- [ ] Untrusted input is handled; no keys or tokens in the diff
- [ ] I reviewed git diff, including shell-made changes
- [ ] I can explain every change without asking the agent`}
      </pre>
      <p>
        Want it on paper or in your repo? Download the{" "}
        <a href="/resources/sthuthi-claude-code-review-checklist.pdf" download className={link}>
          printable checklist (PDF)
        </a>{" "}
        or the{" "}
        <a href="/resources/claude-code-review-pr-template.md" download className={link}>
          ready-made PR template (.md)
        </a>
        , free from our{" "}
        <Link to="/resources" className={link}>
          resources page
        </Link>
        .
      </p>

      <p>
        A checklist helps, but it only works if people apply it under time
        pressure. If you need to know which of your engineers do, that's what
        our Claude Code certification checks: engineers are{" "}
        <Link to="/certifications/claude-code" className={link}>
          assessed on reviewing agent diffs
        </Link>{" "}
        in a proctored task in a live repository. For the wider
        argument, read{" "}
        <Link to="/blog/vibe-coding-tax" className={link}>
          the vibe coding tax
        </Link>{" "}
        and{" "}
        <Link to="/blog/should-companies-certify-claude-code-teams" className={link}>
          should companies certify their Claude Code teams
        </Link>
        .
      </p>

      <p className="mt-8 text-[13px] text-muted-foreground">
        Sources:{" "}
        <a href={`${DOCS}/best-practices`} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Best practices for Claude Code
        </a>
        ;{" "}
        <a href={`${DOCS}/security`} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Claude Code security
        </a>
        ;{" "}
        <a href={`${DOCS}/permissions`} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Configure permissions
        </a>
        ;{" "}
        <a href="https://www.veracode.com/resources/analyst-reports/2025-genai-code-security-report/" target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Veracode 2025 GenAI Code Security Report
        </a>
        . Anthropic documentation checked 6 October 2026.
      </p>
      <p>
        Rolling this out across a team? See the{" "}
        <Link to="/blog/claude-code-rollout-playbook" className="text-brand-orange underline underline-offset-4">Claude Code rollout playbook</Link>{" "}
        and{" "}
        <Link to="/blog/measure-claude-code-impact" className="text-brand-orange underline underline-offset-4">how to measure Claude Code impact</Link>.
      </p>
    </>
  )
}
