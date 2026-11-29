import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

export function ClaudeCodeCertificationPost() {
  return (
    <>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        Facts checked: 9 October 2026
      </p>
      <p>
        <strong>Is there a Claude Code certification?</strong> Yes. Anthropic's{" "}
        <a
          href="https://www.pearsonvue.com/us/en/anthropic.html"
          target="_blank"
          rel="noreferrer"
          className="text-brand-orange underline underline-offset-4"
        >
          Claude Certified Developer – Foundations (CCDV-F)
        </a>{" "}
        is the official exam that covers Claude Code. The catch: only Claude Partner Network organisations can
        book it, it covers the wider Claude platform rather than Claude Code alone, and it doesn't check how
        someone works in your repositories.
      </p>

      <h2>Claude Certified Developer (CCDV-F) and Anthropic's other certifications</h2>
      <p>
        Anthropic launched its Claude Certification Program in March 2026,
        alongside the{" "}
        <a
          href="https://www.anthropic.com/news/claude-partner-network"
          target="_blank"
          rel="noreferrer"
          className="text-brand-orange underline underline-offset-4"
        >
          Claude Partner Network
        </a>{" "}
        and a $100 million commitment to it. What started as a single
        architect exam has grown into four proctored exams across three
        roles:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Claude Certified Associate – Foundations (CCAO-F)</strong> —
          $99, for consultants and sellers guiding customers toward the
          right Claude use cases.
        </li>
        <li>
          <strong>Claude Certified Developer – Foundations (CCDV-F)</strong> —
          $125, for people building with the Claude API, the Agent SDK,
          Model Context Protocol, and Claude Code specifically.
        </li>
        <li>
          <strong>Claude Certified Architect – Foundations (CCAR-F)</strong> —
          $125, the original exam, launched first back in March.
        </li>
        <li>
          <strong>Claude Certified Architect – Professional (CCAR-P)</strong>{" "}
          — $175, the advanced architect track.
        </li>
      </ul>
      <p>
        The Developer exam is the one that actually names Claude Code in its
        syllabus — alongside API mechanics, building agents and workflows
        with the Agent SDK, model selection and cost management, prompt and
        context engineering, security, and MCP servers. It's a proctored
        exam delivered through Pearson VUE's OnVUE system, aimed
        at engineers with one to five years of experience and at least six
        months of hands-on work with Claude or a comparable LLM. For the full
        format, domain weights and costs, see our{" "}
        <Link to="/blog/claude-certified-developer-foundations" className="text-brand-orange underline underline-offset-4">
          Claude Certified Developer (CCDV-F) guide
        </Link>
        .
      </p>

      <h2>Why the Claude Partner Network gates Anthropic's exams</h2>
      <BlogImage imageKey="claude-code-certification/02-partner-eligibility" />
      <p>
        Here's the part that changes whether this is actually useful to
        you. Registration for all four exams is restricted to organizations
        inside the{" "}
        <a
          href="https://www.anthropic.com/news/claude-partner-network"
          target="_blank"
          rel="noreferrer"
          className="text-brand-orange underline underline-offset-4"
        >
          Claude Partner Network
        </a>
        , booked through the Anthropic Partner Academy — not something an
        individual engineer or an ordinary company signs up for directly.
        Since the March 2026 launch, more than 40,000 firms have applied to
        join the network and over 10,000 consultants have earned a Claude
        certification, but the program is built around consulting and
        implementation partners, not around verifying a software team's
        day-to-day Claude Code habits.
      </p>
      <blockquote>
        The certification exists to validate partners who advise other
        companies on Claude — not to check whether your own engineers use
        Claude Code safely.
      </blockquote>
      <p>
        Who qualifies? Anthropic's announcement says any organisation
        "bringing Claude to market" can join, and membership is free. In
        practice that means consultancies, systems integrators and agencies
        that build or sell Claude-based work for clients. Members get
        training through the partner portal, technical support on customer
        deals, and access to the certification exams, and Anthropic's exam
        guides mention partner tiers that can bring a discount at checkout.
      </p>
      <p>
        That design explains the gate. The exams prove that a partner's
        people can deliver Claude projects for customers, which is what
        Anthropic needs from its channel. A company that only uses Claude
        Code on its own products usually isn't the intended member, so if
        your company isn't in the network — and most aren't — these exams
        aren't currently available to you at any price. For every exam, fee
        and eligibility rule in one place, see{" "}
        <Link to="/blog/claude-certifications-explained" className="text-brand-orange underline underline-offset-4">
          every Anthropic certification explained
        </Link>
        .
      </p>

      <h2>The free option: Skilljar courses, not an assessment</h2>
      <p>
        Anthropic does publish free, publicly available training on{" "}
        <a
          href="https://anthropic.skilljar.com/"
          target="_blank"
          rel="noreferrer"
          className="text-brand-orange underline underline-offset-4"
        >
          its Skilljar learning platform
        </a>
        , including "Claude Code 101" and "Claude Code in Action." No
        Anthropic account or partner status is required — just a free
        Skilljar account. These are genuinely useful, well-made courses.
        They are also, by design, self-paced training rather than an
        assessment: nobody proctors them, nobody reviews your work, and
        finishing one produces a completion badge, not a credential anyone
        else can verify.
      </p>

      <h2>What the Developer exam tests, versus what most companies need</h2>
      <BlogImage imageKey="claude-code-certification/01-ecosystem-and-repository" />
      <p>
        Even ignoring the partner-network gate, CCDV-F is scoped broadly on
        purpose — Anthropic built it to validate the whole Claude ecosystem
        (API, Agent SDK, MCP, cost management, prompt engineering) for
        people who might build any kind of Claude-based product. That's a
        different question from the one most engineering leads are actually
        asking, which is narrower and more specific: <em>can the people on
        my team use Claude Code safely against our repositories, today?</em>
      </p>
      <p>
        That's the same distinction we wrote about in{" "}
        <Link to="/blog/vibe-coding-tax" className="text-brand-orange underline underline-offset-4">
          the vibe coding tax
        </Link>{" "}
        — a broad, ecosystem-level exam doesn't tell you whether a specific
        engineer would catch a scope-creeping diff, know when to take the
        keyboard back from the agent, or handle a task that's a bad fit for
        AI assistance in the first place. Those are role-specific judgment
        calls, not general platform knowledge.
      </p>

      <h2>What Claude Code certification costs in 2026</h2>
      <p>
        Prices below are what each provider publishes or what's widely reported, as of October 2026. For the
        detail on each Anthropic exam, see{" "}
        <Link to="/blog/claude-certifications-explained" className="text-brand-orange underline underline-offset-4">
          Anthropic certification cost and who's allowed to sit it
        </Link>
        . Anthropic's
        exam fees come from its exam guides as reported by prep providers, so confirm them in the Anthropic Partner
        Academy before you budget.
      </p>
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              <th className="py-2 pr-4">Route</th>
              <th className="py-2 pr-4">Cost</th>
              <th className="py-2">Who can take it</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Anthropic CCDV-F (Developer)", "$125 per attempt", "Claude Partner Network organisations only"],
              ["Anthropic CCAR-F (Architect, Foundations)", "$125 per attempt", "Claude Partner Network organisations only"],
              ["Anthropic CCAR-P (Architect, Professional)", "$175 per attempt", "Claude Partner Network organisations only"],
              ["Anthropic Skilljar courses", "Free (completion badge, no proctor)", "Anyone with a free account"],
              ["Coursera course certificates", "Free to enrol; the certificate is paid", "Anyone"],
              ["Team workshops", "Quoted by each provider", "Companies"],
              ["Sthuthi Claude Code track", "From $599 per engineer, including training; larger cohorts quoted", "Any company"],
            ].map(([route, cost, who]) => (
              <tr key={route} className="border-b border-border align-top">
                <td className="py-2.5 pr-4 font-medium">{route}</td>
                <td className="py-2.5 pr-4">{cost}</td>
                <td className="py-2.5 text-muted-foreground">{who}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Whichever route you take, practising Claude Code itself needs a paid Claude plan or API usage, so budget for
        that alongside the exam or course. If you're pricing a programme for your own engineers, see{" "}
        <Link to="/blog/custom-certification-cost" className="text-brand-orange underline underline-offset-4">
          what a custom certification costs
        </Link>{" "}
        or{" "}
        <Link to="/contact" className="text-brand-orange underline underline-offset-4">
          ask us for a cohort quote
        </Link>
        .
      </p>

      <h2>What to test for instead</h2>
      <BlogImage imageKey="claude-code-certification/03-task-contract" />
      <p>
        If what you actually need is proof that specific people on your
        team can use Claude Code well — not a partner-network credential
        about the broader Claude platform — the assessment should look
        different from a multiple-choice exam. It should cover:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Task framing</strong> — writing a scope Claude Code can
          execute without babysitting, and recognizing when a task is too
          ambiguous to hand off.
        </li>
        <li>
          <strong>Diff review discipline</strong> — reading an
          agent-authored diff for correctness, scope creep, and quietly
          introduced dependencies.
        </li>
        <li>
          <strong>Guardrails and permissions</strong> — configuring what the
          agent can touch before it runs unattended: file scope, command
          execution, network access.
        </li>
        <li>
          <strong>A real, live task</strong> — not a question bank. The
          candidate directs Claude Code to ship a scoped change against a
          real repository and explains their review before it merges.
        </li>
      </ul>
      <p>
        That's the model behind{" "}
        <Link to="/certifications/claude-code" className="text-brand-orange underline underline-offset-4">
          our own Claude Code certification track
        </Link>
        : a cohort, a proctored in-repository assessment, and a credential
        with a verifiable ID — open to any company, not gated to a partner
        network, and scoped to the specific judgment calls Claude Code
        actually requires. See the full{" "}
        <Link to="/certifications" className="text-brand-orange underline underline-offset-4">
          list of published tracks
        </Link>{" "}
        if you're weighing this against other tools, or{" "}
        <Link to="/custom-certification" className="text-brand-orange underline underline-offset-4">
          talk to us about a custom track
        </Link>{" "}
        if what you need to certify is more specific than any of the above.
      </p>

      <p className="mt-8 text-[13px] text-muted-foreground">
        Further reading:{" "}
        <a
          href="https://www.freecodecamp.org/news/claude-certified-architect-foundations-prep-for-anthropic-s-new-certification-exam/"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4"
        >
          freeCodeCamp's rundown of the Architect exam launch
        </a>{" "}
        and{" "}
        <a
          href="https://medium.com/@roanmonteiro/the-complete-guide-to-anthropics-claude-certifications-the-4-exams-the-prerequisite-that-blocks-4d1f743bc5c4"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-4"
        >
          a third-party guide to all four exams and their prerequisites
        </a>
        , if you're evaluating the official program for your consulting or
        implementation partners.
      </p>
      <p>
        Training students rather than employees? See the{" "}
        <Link to="/certifications/claude-code-students" className="text-brand-orange underline underline-offset-4">Claude Code programme for colleges and universities</Link>, or read{" "}
        <Link to="/blog/claude-code-certification-class-of-2027" className="text-brand-orange underline underline-offset-4">whether certification helps the Class of 2027 get hired</Link>. Choosing a course? See{" "}
        <Link to="/compare/claude-code-courses-for-students" className="text-brand-orange underline underline-offset-4">Claude Code courses compared: free, paid and assessed</Link>.
      </p>
      <p>
        Comparing every route side by side? See{" "}
        <Link to="/compare/claude-code-certification-alternatives" className="text-brand-orange underline underline-offset-4">Claude Code certification alternatives</Link>{" "}
        and{" "}
        <Link to="/compare/sthuthi-vs-anthropic-claude-certification" className="text-brand-orange underline underline-offset-4">Sthuthi vs Anthropic's certification</Link>.
      </p>
    </>
  )
}
