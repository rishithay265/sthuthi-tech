export interface BlogFaqItem {
  question: string
  answer: string
}

export interface BlogPostMeta {
  slug: string
  title: string
  description: string
  pillar: string
  publishedAt: string // ISO date
  readingMinutes: number
  faq?: BlogFaqItem[]
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "claude-code-rollout-playbook",
    title: "Claude Code rollout playbook: a 90-day plan for engineering teams",
    description:
      "Roll out Claude Code in 90 days: prepare guardrails and a baseline, pilot with 10\u201320 engineers, run an assessment checkpoint at day 60, then expand. Based on Anthropic's docs, DORA and METR.",
    pillar: "Building the Business Case",
    publishedAt: "2026-10-06",
    readingMinutes: 8,
    faq: [
      {
        question: "What is the best way to roll out Claude Code to a team?",
        answer:
          "Prepare guardrails, telemetry and a delivery baseline first, pilot with 10\u201320 engineers on real work with a shared CLAUDE.md and review checklist, run an assessment checkpoint around day 60, then expand by repository and role.",
      },
      {
        question: "Why include an assessment checkpoint?",
        answer:
          "Because perceived gains can mislead. METR's 2025 study found experienced developers took 19% longer with AI tools while believing they were 20% faster, and DORA links AI adoption to lower delivery stability. Checking skills and delivery against a baseline gives you evidence before scaling.",
      },
      {
        question: "How do we enforce Claude Code rules across a company?",
        answer:
          "Use managed settings, which sit at the top of Claude Code's settings precedence and can't be overridden by individual users apart from a few security-sensitive exceptions, according to Anthropic's documentation.",
      },
    ],
  },
  {
    slug: "measure-claude-code-impact",
    title: "How to measure Claude Code impact: metrics that show shipped value",
    description:
      "Measure Claude Code impact across usage and cost, delivery and quality, against a baseline. Which OpenTelemetry metrics Claude Code exports, what to pair them with, and why lines of code mislead.",
    pillar: "Usage Isn't Proficiency",
    publishedAt: "2026-10-06",
    readingMinutes: 7,
    faq: [
      {
        question: "What metrics does Claude Code export?",
        answer:
          "Claude Code exports OpenTelemetry metrics including session count, lines of code modified, pull requests and commits created, cost, token usage, code-edit accept or reject decisions and active time. Telemetry is enabled with CLAUDE_CODE_ENABLE_TELEMETRY=1.",
      },
      {
        question: "Is lines of code a good measure of Claude Code productivity?",
        answer:
          "No. An NBER study of more than 500,000 GitHub developers found synchronous coding agents raised lines of code by 958% and pull requests by 86%, but releases by only 20%. Measure shipped changes, review time and change failures instead.",
      },
      {
        question: "How long should we measure before judging impact?",
        answer:
          "Take a baseline for several weeks before rollout, then read results at 30, 60 and 90 days, comparing like with like under the same release rules.",
      },
    ],
  },
  {
    slug: "cursor-vs-claude-code-vs-codex-for-teams",
    title: "Cursor vs Claude Code vs Codex for teams: how to choose and standardise",
    description:
      "Cursor vs Claude Code vs Codex for engineering teams: where each runs, which models, project instructions, extensibility and admin controls, plus how to standardise review if you use more than one.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-10-06",
    readingMinutes: 8,
    faq: [
      {
        question: "Which is better for teams, Cursor, Claude Code or Codex?",
        answer:
          "It depends on where your engineers work and which models you want. Cursor is an AI code editor that supports models from several providers, Claude Code is Anthropic's agentic tool across terminal, IDE, desktop and web, and Codex is OpenAI's agent across ChatGPT, a CLI, an IDE extension and the cloud.",
      },
      {
        question: "Can a team use more than one of them?",
        answer:
          "Yes. Claude Code can even be installed as an extension inside Cursor. Codex uses AGENTS.md and Claude Code can read AGENTS.md alongside CLAUDE.md, so one instructions file can serve both.",
      },
      {
        question: "Does Sthuthi certify all three?",
        answer:
          "Yes. We run separate, independent tracks for Cursor, Claude Code and Codex, each ending in a proctored task inside the real tool.",
      },
    ],
  },
  {
    slug: "claude-code-review-checklist",
    title: "Claude Code review checklist: how to review an agent-written diff before you merge",
    description:
      "A 10-point Claude Code review checklist for scope, evidence, tests, dependencies, permissions, security and the real git diff, based on Anthropic's own guidance. Copy it into your PR template.",
    pillar: "The Vibe Coding Tax",
    publishedAt: "2026-10-06",
    readingMinutes: 8,
    faq: [
      {
        question: "What should I check first when reviewing a Claude Code diff?",
        answer:
          "The file list. Confirm every changed file belongs to the task you asked for before reading any code. Unrelated refactors, renames and formatting changes are the most common way an agent-written diff grows beyond its task.",
      },
      {
        question: "Is it enough that Claude says the tests pass?",
        answer:
          "No. Anthropic's best practices recommend having Claude show evidence, such as the command it ran and its output, rather than asserting success. Also check that no tests were deleted, skipped or loosened to get a pass.",
      },
      {
        question: "Which files need extra scrutiny in an AI-written change?",
        answer:
          "Anything that changes what the agent or your pipeline can do next time: .claude/settings.json (permissions and hooks), CLAUDE.md, .mcp.json, CI workflows, deployment config and anything handling secrets.",
      },
      {
        question: "Does Claude Code have a built-in review command?",
        answer:
          "Yes. The bundled /code-review skill reviews the current diff for bugs in a fresh subagent, and /security-review runs an on-demand security pass over your branch's changes. Use them as a second check, not a replacement for your own review.",
      },
    ],
  },
  {
    slug: "claude-certified-developer-foundations",
    title: "Claude Certified Developer (CCDV-F): format, domains, cost and what it doesn't test",
    description:
      "Anthropic's CCDV-F exam: 53 items, 120 minutes, $125, a 720 pass mark and 12-month validity. Who can book it, the eight domains, how to prepare, and why Claude Code is only 3.1% of it.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-10-06",
    readingMinutes: 7,
    faq: [
      {
        question: "How many questions are on the Claude Certified Developer exam?",
        answer:
          "53 multiple-choice and multiple-response items, with a 120-minute time limit, according to Anthropic's CCDV-F exam guide (version 1.0, July 2026).",
      },
      {
        question: "What is the passing score for CCDV-F?",
        answer:
          "A scaled score of 720 on a 100–1,000 scale. The result is reported as pass or fail, with a percent-correct breakdown by domain.",
      },
      {
        question: "Can an individual take the Claude Certified Developer exam?",
        answer:
          "Not on their own at the moment. Pearson VUE states that certification is open to organisations in the Claude Partner Network, and registration runs through the Anthropic Partner Academy.",
      },
      {
        question: "How long is the Claude Certified Developer credential valid?",
        answer:
          "12 months. On-time renewal is free through a non-proctored assessment on the Anthropic Partner Academy; if it lapses you retake the full exam at the full fee.",
      },
      {
        question: "How much of CCDV-F is about Claude Code?",
        answer:
          "The Claude Code domain is 3.1% of the exam. Related topics also appear under Configuration Management (CLAUDE.md, settings.json) and Security (hooks), but most of the exam covers the Claude API, models and agents.",
      },
    ],
  },
  {
    slug: "should-companies-certify-claude-code-teams",
    title: "Should companies certify their Claude Code teams in 2026-27?",
    description:
      "Yes, as a measured pilot, not a promise of faster releases or protected jobs. What an independent Claude Code assessment checks, what the productivity and layoff evidence really says, and how to budget it.",
    pillar: "Building the Business Case",
    publishedAt: "2026-10-05",
    readingMinutes: 19,
    faq: [
      {
        question: "Is Sthuthi's certificate an official Anthropic certification?",
        answer:
          "No. Sthuthi calls it an independent assessment. Anthropic's own program has separate exams and partner-access rules.",
      },
      {
        question: "Will it get an engineer hired or promoted?",
        answer:
          "A practical, reviewable task gives a manager more evidence than an unsupported skills claim, but no study establishes a hiring or promotion lift caused by this credential. Assess the engineer's work as well as the certificate.",
      },
      {
        question: "Will clients pay a higher rate or accept it in an RFP?",
        answer:
          "That has not been established. Anthropic's partner program and other vendor programs have their own recognized credentials and requirements, so ask each buyer which issuer and evidence it accepts.",
      },
      {
        question: "Does AI proficiency prevent layoffs?",
        answer:
          "No such claim is supported. Gallup reports an association between more frequent AI use and lower observed layoff incidence among tech workers, but that is neither a certification trial nor proof of causation, and employer-reported AI-related cut totals cannot separate proficient workers from others.",
      },
      {
        question: "How should we budget it?",
        answer:
          "Request Sthuthi's cohort fee and assessment terms, add paid staff time, then price the actual Claude plan and expected usage. Do not substitute Anthropic's exam price or a Claude seat price for assessment tuition.",
      },
    ],
  },
  {
    slug: "claude-code-certification-class-of-2027",
    title: "Will Claude Code certification help the Class of 2027 get hired?",
    description:
      "It can help a graduate get noticed, but mainly as evidence of work they can explain and defend. What the hiring and layoff data supports, what it doesn't, and how to use a credential well.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-10-05",
    readingMinutes: 15,
    faq: [
      {
        question: "Is a Sthuthi Claude Code certification the same as an Anthropic certification?",
        answer:
          "No. Sthuthi's credential is independent and Anthropic does not issue it. Don't label it \"Anthropic certified\" on a resume.",
      },
      {
        question: "Does a Claude Code certification guarantee a job or protect against layoffs?",
        answer:
          "No. No published placement data shows how much any Claude Code credential improves hiring outcomes, and no dataset follows certificate holders through layoffs. Treat it as one piece of evidence next to projects and fundamentals.",
      },
      {
        question: "What should a graduate do before paying for an assessment?",
        answer:
          "Start with Anthropic's free Claude Code courses, build a contained project with tests and a reviewed diff, and ask the provider who can register, what it costs and what graduate-outcome evidence exists.",
      },
    ],
  },
  {
    slug: "vibe-coding-tax",
    title: "The vibe coding tax: what unmeasured AI usage is actually costing engineering teams",
    description:
      "Technical debt is up sharply since AI coding tools went mainstream. Here's what's driving it, and why letting a team loose on Claude Code or Copilot isn't the same as knowing they're good at it.",
    pillar: "The Vibe Coding Tax",
    publishedAt: "2026-09-18",
    readingMinutes: 7,
  },
  {
    slug: "claude-code-certification",
    title: "Is there a Claude Code certification? Here's what actually exists",
    description:
      "Anthropic does have an official Claude certification that covers Claude Code — but it's gated to Claude Partner Network member organizations. Here's what's actually available, and what to test for if you just need your own team checked.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-09-18",
    readingMinutes: 8,
    faq: [
      {
        question: "What does the Claude Certified Developer – Foundations (CCDV-F) exam cover?",
        answer:
          "It validates engineers building with the Claude API, the Agent SDK, Model Context Protocol and Claude Code, including model selection, cost management, prompt and context engineering and security. It is aimed at engineers with one to five years of experience and at least six months of hands-on work with Claude or a comparable LLM.",
      },
      {
        question: "Is the Claude Certified Developer exam free?",
        answer:
          "No. Claude Certified Developer – Foundations (CCDV-F) costs $125 USD, proctored through Pearson VUE (OnVUE).",
      },
      {
        question: "Can an individual engineer take it without their company being a partner?",
        answer:
          "Not currently. Registration is open to organizations in the Claude Partner Network, registered through the Anthropic Partner Academy — not to individuals signing up on their own.",
      },
      {
        question: "Does finishing \"Claude Code 101\" on Skilljar count as being certified?",
        answer:
          "No. Anthropic's Skilljar courses, including Claude Code 101 and Claude Code in Action, are free, open, self-paced training — they end in course completion, not a proctored assessment, and don't produce a credential.",
      },
    ],
  },
  {
    slug: "microsoft-copilot-certification",
    title: "Is there a Microsoft Copilot certification? Yes — here's what it actually checks",
    description:
      "Microsoft's Copilot certifications are real and open to the public, unlike some AI vendors' partner-gated programs. But they test IT administration or generic office scenarios, not whether your team handles your actual work well with Copilot.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-09-18",
    readingMinutes: 7,
    faq: [
      {
        question: "Is there an official Microsoft Copilot certification?",
        answer:
          "Yes. Microsoft 365 Certified: Copilot and Agent Administration Fundamentals (exam AB-900) is a proctored certification, and Microsoft Applied Skills offers lab-based credentials like \"Streamline business workflows with AI chat\" for Microsoft 365 Copilot.",
      },
      {
        question: "Do you need to be a Microsoft partner to take it?",
        answer:
          "No. Unlike some other AI vendors' certification programs, Microsoft's Copilot certifications are open to the public — AB-900 is scheduled through Pearson VUE, and Applied Skills assessments run directly on Microsoft Learn.",
      },
      {
        question: "Does passing AB-900 prove someone can use Copilot well day-to-day?",
        answer:
          "No. AB-900 is scoped to IT administration — supporting, securing, and governing an AI-enabled Microsoft 365 environment — not to whether an employee drafts good documents, emails, or analysis with Copilot in their actual job.",
      },
    ],
  },
  {
    slug: "usage-vs-proficiency",
    title: "AI adoption vs. proficiency: why usage dashboards don't prove anyone can use the tool",
    description:
      "88% of employees use AI tools, but real proficiency data tells a different story. Here's why adoption dashboards from Copilot and Viva can't measure whether anyone's actually good at the tool — and what can.",
    pillar: "Usage Isn't Proficiency",
    publishedAt: "2026-09-18",
    readingMinutes: 6,
    faq: [
      {
        question: "What's the difference between AI adoption and AI proficiency?",
        answer:
          "Adoption measures whether someone used the tool at all — a login, a prompt sent, a suggestion accepted. Proficiency measures whether they used it well — whether they'd catch a bad diff, know when a task is a poor fit for AI, or avoid shipping a plausible-looking mistake. A dashboard can show 100% adoption and zero proficiency data.",
      },
      {
        question: "Do GitHub Copilot's or Microsoft Viva's dashboards measure skill or just usage?",
        answer:
          "Just usage. GitHub's Copilot Metrics API tracks active users, acceptance rate, and PR throughput; Microsoft Viva Insights tracks \"intentional actions\" and adoption rate by team. Neither evaluates code quality, review judgment, or competency — both vendors' own documentation scopes them to activity volume, not skill.",
      },
    ],
  },
  {
    slug: "ai-code-vulnerabilities",
    title: "45% of AI-generated code has an OWASP vulnerability — is anyone checking yours?",
    description:
      "Veracode found 45% of AI-generated code fails OWASP security tests, unchanged in 2026. Here's what the data means for your AI code review process.",
    pillar: "The Vibe Coding Tax",
    publishedAt: "2026-09-18",
    readingMinutes: 8,
  },
  {
    slug: "business-case-for-certification",
    title: "How to build the business case for AI-tool certification",
    description:
      "A practical template for the business case for AI training certification: cost data, pilot sizing, ROI math, and a checklist to justify AI certification budget.",
    pillar: "Building the Business Case",
    publishedAt: "2026-09-18",
    readingMinutes: 8,
    faq: [
      {
        question: "What's the difference between pitching this as \"AI literacy\" versus \"risk reduction\"?",
        answer:
          "\"AI literacy\" asks for budget to run a course and measures success by attendance — it's easy to reject because nobody can define what \"literate\" means or what it prevents. A risk-reduction pitch asks for budget to verify, with evidence, which specific people can already use these tools safely, competing against the cost of the incident it prevents rather than against every other soft training line-item.",
      },
      {
        question: "How much does unmanaged \"shadow AI\" actually cost a company?",
        answer:
          "IBM's 2025 Cost of a Data Breach Report found that breaches involving shadow AI — employees using AI tools the company never approved or governed — added an average of $670,000 to the cost of the breach, and that 63 percent of organizations have no AI governance policy in place at all.",
      },
      {
        question: "How do I calculate ROI for a certification pilot?",
        answer:
          "Use the Phillips ROI Methodology, which extends standard training evaluation with a financial level: ROI (%) = (net benefits of the program ÷ total program costs) × 100. Net benefits are the estimated cost of the incidents or rework the credential is meant to catch, minus the pilot's cost; total costs are the assessment fee, rubric sign-off time, and paid assessment time.",
      },
    ],
  },
  {
    slug: "self-assessment-accuracy",
    title: "Why only 11% of employees can accurately self-assess their AI skills",
    description:
      "A Workera analysis of 22,000+ skills assessments found only 11% of employees rate their own AI ability accurately. Here's the research, and the fix.",
    pillar: "Usage Isn't Proficiency",
    publishedAt: "2026-09-18",
    readingMinutes: 8,
  },
  {
    slug: "custom-certification-cost",
    title: "Custom AI certification cost: what actually drives it (and when not to build one)",
    description:
      "No published pricing exists because it depends on tool novelty, SME time, and cohort size. Here's what drives cost, and when a published track wins instead.",
    pillar: "Building the Business Case",
    publishedAt: "2026-09-18",
    readingMinutes: 7,
  },
  {
    slug: "codex-certification",
    title: "Is there an OpenAI Codex certification? Here's what actually exists",
    description:
      "OpenAI has no official proctored Codex certification. Its one certification program is employer-pilot only and covers general ChatGPT use, not coding.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-09-18",
    readingMinutes: 5,
    faq: [
      {
        question: "Is there an official OpenAI certification for Codex?",
        answer:
          "No. OpenAI's one certification program, AI Foundations, launched December 9, 2025, but it covers general ChatGPT and office-productivity AI use, not Codex or coding. Access is currently limited to employer and public-sector pilots (Walmart, Accenture, and others) — not open to individual enrollment.",
      },
      {
        question: "Does OpenAI Academy's Codex Bootcamp make you \"Codex certified\"?",
        answer:
          "No. Codex Bootcamp is a free three-session live webinar series (101, 201, 301) with no quiz, assessment, or credential attached — it's training, not a certification.",
      },
      {
        question: "What about the badges from OpenAI Academy's self-paced Codex courses?",
        answer:
          "Those are course-completion badges issued via Accredible after scoring 80% or higher on a self-paced quiz within a pathway like \"Build with AI\" — a real pass bar, but still an open-book quiz on course content, not a proctored assessment of skill against real code.",
      },
    ],
  },
  {
    slug: "cursor-certification",
    title: "Is there a Cursor certification? No — here's what Anysphere actually offers",
    description:
      "Cursor has no official certification for developers. It has free tutorials, workshops, and a product security audit (AIUC-1) — not a competency check.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-09-18",
    readingMinutes: 5,
    faq: [
      {
        question: "Is there an official Cursor certification for developers?",
        answer:
          "No. Anysphere (Cursor's maker) offers free tutorials (Cursor Learn), live/on-demand workshops, and a community Ambassador program — none of which are proctored, scored, or issue a verifiable credential.",
      },
      {
        question: "What is Cursor's AIUC-1 certification, then?",
        answer:
          "AIUC-1 is a real, independently audited certification — by Schellman — but it certifies Cursor the product's security and reliability controls (secrets protection, MCP security, agent permissions), not the competency of the people using it.",
      },
      {
        question: "Does finishing Cursor Learn or attending a workshop count as being certified?",
        answer:
          "No. Cursor Learn is self-paced reading with no quiz or proctor, and workshops are 30-60 minute live or on-demand sessions with no assessment. Neither ends in a credential.",
      },
    ],
  },
  {
    slug: "gemini-certification",
    title: "Is there a Google Gemini certification? Here's what actually exists",
    description:
      "Google's Generative AI Leader exam is proctored and public but barely touches Gemini. The one exam named after Gemini is a free, unproctored K-12 quiz.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-09-18",
    readingMinutes: 5,
  },
]

export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
