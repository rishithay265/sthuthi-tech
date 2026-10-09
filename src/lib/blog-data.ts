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
    slug: "claude-code-best-practices",
    title: "Claude Code Best Practices for Teams, From Our Assessors",
    description:
      "Nine Claude Code best practices for engineering teams, from framing the task to reviewing the diff and staying accountable, grounded in Anthropic's docs.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-10-09",
    readingMinutes: 9,
    faq: [
      {
        question: "What are the Claude Code best practices for teams?",
        answer:
          "Frame the task clearly, explore and plan before editing, give Claude a check it can run, keep a short shared CLAUDE.md in git, set permissions before running unattended, review the real diff for scope creep, check common security failures, manage context, and stay accountable for every change.",
      },
      {
        question: "Should I always use plan mode in Claude Code?",
        answer:
          "No. Anthropic recommends planning when the approach is uncertain or the change spans several files, and skipping it for small changes you could describe in one sentence.",
      },
      {
        question: "What should go in CLAUDE.md?",
        answer:
          "Things Claude can't work out from the code: build and test commands, style rules that differ from defaults, repository conventions and known gotchas. Keep it short, because Anthropic warns that bloated files get ignored.",
      },
      {
        question: "How do teams make Claude Code use consistent?",
        answer:
          "Shared project rules in git, one review standard for every agent-written diff, a staged rollout with a baseline, and an assessment of who applies the practices under real conditions.",
      },
    ],
  },
  {
    slug: "claude-certified-architect",
    title: "Claude Certified Architect: Is It Worth It for Engineers?",
    description:
      "What the Claude Certified Architect exam covers, who it's for, and whether it shows you can ship with Claude Code. Straight answers before you book it.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-10-09",
    readingMinutes: 7,
    faq: [
      {
        question: "What is the Claude Certified Architect exam?",
        answer:
          "Anthropic's architect certification, in two levels: Foundations (CCAR-F), launched in March 2026, and Professional (CCAR-P). Both are proctored by Pearson VUE and booked through the Claude Partner Network.",
      },
      {
        question: "How hard is the Claude Certified Architect exam?",
        answer:
          "Foundations uses scenario-based questions that test practical judgment, and Anthropic recommends six months of hands-on work across the Claude API, Agent SDK, Claude Code and MCP. Professional recommends 3+ years in systems architecture as well.",
      },
      {
        question: "What's the difference between Foundations and Professional?",
        answer:
          "Foundations covers five domains, from agentic architecture to context management, through production scenarios. Professional has 63 items across seven broader domains, including governance, evaluation and stakeholder communication, and costs $175.",
      },
      {
        question: "How much does the Claude Certified Architect exam cost?",
        answer:
          "Professional costs $175 per attempt according to Anthropic's exam guide. Foundations is reported at $125 per attempt by prep providers citing Anthropic's July 2026 guide.",
      },
      {
        question: "Is the Claude Certified Architect worth it?",
        answer:
          "Yes for people at Claude partner firms who design Claude systems for clients. Less so for engineers outside the partner network, or for teams that need to know how engineers work with Claude Code in their own repositories.",
      },
    ],
  },
  {
    slug: "claude-certifications-explained",
    title: "Claude Certification in 2026: Every Anthropic Exam Explained",
    description:
      "CCAR-F, CCDV-F and the rest of Anthropic's Claude exams: format, cost, eligibility and which one your role needs. Checked against Anthropic's own pages.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-10-09",
    readingMinutes: 9,
    faq: [
      {
        question: "What certifications does Anthropic offer?",
        answer:
          "Four proctored exams: Claude Certified Associate \u2013 Foundations (CCAO-F), Claude Certified Developer \u2013 Foundations (CCDV-F), Claude Certified Architect \u2013 Foundations (CCAR-F) and Claude Certified Architect \u2013 Professional (CCAR-P).",
      },
      {
        question: "Which Claude certification should I take first?",
        answer:
          "Non-developers should start with CCAO-F, engineers building on the Claude API with CCDV-F, and architects designing Claude systems with CCAR-F before moving on to CCAR-P.",
      },
      {
        question: "How much do Anthropic certifications cost?",
        answer:
          "As of October 2026: $99 for CCAO-F, $125 for CCDV-F and CCAR-F, and $175 for CCAR-P, per attempt. Partner-tier discounts may apply at checkout.",
      },
      {
        question: "Can anyone take the Claude exams?",
        answer:
          "No. Pearson VUE states certification is open to organisations in the Claude Partner Network, with registration through the Anthropic Partner Academy. Membership is free for organisations bringing Claude to market.",
      },
      {
        question: "How long are Claude certifications valid?",
        answer:
          "12 months. Anthropic's guides describe a free, non-proctored renewal assessment if you renew on time.",
      },
    ],
  },
  {
    slug: "claude-code-vs-github-copilot-for-teams",
    title: "Claude Code vs GitHub Copilot: Agent or Pair Programmer?",
    description:
      "Claude Code drives whole tasks; GitHub Copilot pairs inside your editor. Which fits your team's workflow, review process and budget, and can they coexist?",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-10-09",
    readingMinutes: 8,
    faq: [
      {
        question: "Is Claude Code better than GitHub Copilot?",
        answer:
          "They started from different jobs. GitHub Copilot began as a pair programmer that helps while an engineer types; Claude Code began as an agent that takes on whole tasks. The better choice depends on whether your team needs inline help, task hand-offs, or both.",
      },
      {
        question: "Can I use Claude in GitHub Copilot?",
        answer:
          "Yes. GitHub's documentation says Copilot Business and Enterprise organisations can enable Anthropic's Claude as a third-party coding agent on GitHub. The feature was in public preview as of October 2026.",
      },
      {
        question: "Which is cheaper for a team?",
        answer:
          "At list price on 9 October 2026, GitHub Copilot Business was $19 per seat per month and a Claude Team standard seat was $20 per month billed annually. Both meter heavy agent use, so compare cost after a pilot.",
      },
      {
        question: "What's the difference between an agent and autocomplete?",
        answer:
          "Autocomplete and chat suggest code while the engineer types, and the engineer decides each time. An agent works on a whole task across several files and returns a diff, which someone then has to review properly.",
      },
      {
        question: "Should we switch from Copilot to Claude Code?",
        answer:
          "Usually not as a first step. Add agent work alongside Copilot for a pilot group, measure what ships and what breaks, then decide.",
      },
    ],
  },
  {
    slug: "cursor-vs-claude-code-for-teams",
    title: "Cursor vs Claude Code for Teams: Which One to Standardise On",
    description:
      "Editor-first or agent-first? How Cursor and Claude Code differ for a team on review load, governance and cost, and when running both makes sense.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-10-09",
    readingMinutes: 8,
    faq: [
      {
        question: "Is Cursor better than Claude Code for a team?",
        answer:
          "Neither is better for every team. Cursor suits teams that work inside one editor and want to switch between model providers. Claude Code suits teams that work across the terminal, several IDEs and CI and have standardised on Anthropic's models.",
      },
      {
        question: "Can you use Claude Code inside Cursor?",
        answer:
          "Yes. Anthropic publishes a Claude Code extension for Cursor, so engineers can keep Cursor as their editor and run Claude Code inside it.",
      },
      {
        question: "Which is cheaper for a team, Cursor or Claude Code?",
        answer:
          "At list price on 9 October 2026, Cursor Teams was $40 per user per month and a Claude Team standard seat was $20 per month billed annually or $25 monthly. Both meter heavy usage, so the real cost depends on how much work engineers hand to the agent.",
      },
      {
        question: "Should my team use both Cursor and Claude Code?",
        answer:
          "It can make sense when different groups work differently. Keep one set of shared project instructions, one review standard for every agent-written diff, and check after a month whether both subscriptions are being used.",
      },
    ],
  },
  {
    slug: "claude-code-rollout-playbook",
    title: "Claude Code Rollout Plan: A 90-Day Playbook for Eng Teams",
    description:
      "Prepare, pilot, assess, expand. A 90-day Claude Code rollout plan for engineering teams, with a day-60 assessment checkpoint before you scale.",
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
    title: "How to Measure AI Coding Productivity Without Vanity Metrics",
    description:
      "Usage dashboards say people use AI. They don't say anything shipped. The delivery, quality and cost metrics that show real AI coding productivity.",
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
    title: "Claude Code vs Codex vs Cursor: Pick One for Your Team",
    description:
      "Three coding agents, one standard. Compare Claude Code, OpenAI Codex and Cursor on workflow fit, model strategy and governance before you buy seats.",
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
    title: "How to Review AI-Generated Code Before You Hit Merge",
    description:
      "AI wrote the diff; you own the outcome. A practical review checklist for agent-written code: scope, tests, permissions and the bugs that look fine.",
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
    title: "Claude Certified Developer (CCDV-F): What It Won't Test",
    description:
      "The CCDV-F checks Claude API and ecosystem knowledge. It doesn't watch you ship in a repo. Format, domains, cost, and the gap your team should close.",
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
    title: "Vibe Coding Risks: The Hidden Tax on Your Engineering Team",
    description:
      "Vibe coding ships fast and breaks quietly. The maintenance, security and review costs teams pay later, and how to keep the speed without the tax.",
    pillar: "The Vibe Coding Tax",
    publishedAt: "2026-09-18",
    readingMinutes: 7,
  },
  {
    slug: "claude-code-certification",
    title: "Is There a Claude Code Certification? Yes, With a Catch",
    description:
      "Anthropic's CCDV-F exists, but it's gated to Claude Partner Network firms. What that means for you, the free alternatives, and what to test instead.",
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
    slug: "github-copilot-certification",
    title: "GitHub Copilot Certification (GH-300): What It Really Tests",
    description:
      "Microsoft's GH-300 GitHub Copilot certification checks features and responsible use. Exam format, cost, and what it can't show about real codebase skill.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-10-09",
    readingMinutes: 7,
    faq: [
      {
        question: "Is there a GitHub Copilot certification?",
        answer:
          "Yes. GitHub's official certification is the GitHub Copilot exam (GH-300), a proctored, intermediate-level exam scheduled through Pearson VUE on Microsoft Learn and open to the public.",
      },
      {
        question: "What is the GH-300 exam?",
        answer:
          "GH-300 is GitHub's Copilot certification exam. It checks knowledge of Copilot's features, responsible use, data handling, prompt engineering and privacy settings, with 100 minutes to complete it.",
      },
      {
        question: "How much does GH-300 cost?",
        answer:
          "Microsoft prices GH-300 by the country or region where the exam is proctored, so check the Microsoft Learn certification page for your location.",
      },
      {
        question: "How do I prepare for GitHub Copilot certification?",
        answer:
          "Use Microsoft's GH-300 study guide, the GitHub Copilot Fundamentals learning paths and the free practice assessment on Microsoft Learn, and spend real time using Copilot in your editor.",
      },
      {
        question: "Is GitHub Copilot certification worth it?",
        answer:
          "For an individual developer it's a recognised, public credential. For a team it checks knowledge of the tool, not how engineers judge Copilot's suggestions on your own code, so many companies add a practical assessment.",
      },
      {
        question: "Is Microsoft 365 Copilot certification the same thing?",
        answer:
          "No. Microsoft 365 Copilot works in Word, Outlook, Excel and Teams and has separate credentials, such as the AB-900 administration exam. GH-300 is for GitHub Copilot, the coding assistant.",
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
    title: "AI-Generated Code Security Risks: 45% Had an OWASP Flaw",
    description:
      "Veracode found security flaws in 45% of AI-generated code samples. The risks that show up most, and how review and least-privilege setups catch them.",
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
    title: "Is There an OpenAI Codex Certification? What Exists in 2026",
    description:
      "OpenAI has no proctored Codex certification, only webinars and quiz badges. What's on offer, and how teams test Codex skill in CI before they trust it.",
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
    title: "Is There a Cursor Certification? No. Here's What Counts",
    description:
      "Anysphere doesn't offer an official Cursor certification. What it does offer (tutorials, workshops, an Ambassador program) and how teams prove Cursor skill instead.",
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
    title: "Gemini Certification: Google's Educator Badge vs Dev Skills",
    description:
      "Google's Gemini certifications target teachers and Workspace users, not code. What each badge covers, and where developers should look instead.",
    pillar: "Tool-Specific Playbooks",
    publishedAt: "2026-09-18",
    readingMinutes: 5,
    faq: [
      {
        question: "Is there an official Gemini certification?",
        answer:
          "Not one that certifies Gemini as a working tool. Google Cloud's Generative AI Leader exam is proctored and public and covers generative AI broadly, and Gemini Certified Educator is a free, unproctored badge for teachers.",
      },
      {
        question: "Is there a Gemini certification for developers?",
        answer:
          "No. As of October 2026 there's no Google exam that tests how a developer uses Gemini on real code or multimodal tasks.",
      },
      {
        question: "How much does the Google Generative AI Leader exam cost?",
        answer:
          "$99. It's a 90-minute proctored exam delivered through Pearson VUE, online or at a test centre, and open to anyone.",
      },
    ]
  },
]

export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
