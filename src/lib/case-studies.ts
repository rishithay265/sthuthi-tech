export interface CaseStudyQuote {
  text: string
  name: string
  title: string
  /**
   * Publication enabled by the site owner's supplied testimonial brief.
   * This flag is not independent verification of the speaker or results.
   */
  confirmed: boolean
}

export interface CaseStudy {
  slug: string
  /** Order in which the client ran its first cohort (1 = first) */
  order: number
  clientSlug: string
  clientName: string
  logo: string
  url: string
  sector: string
  metaTitle: string
  metaDescription: string
  headline: string
  summary: string
  stats: { value: string; label: string }[]
  participants: string[]
  divisionsText: string
  focus: string[]
  level: string
  batches: { name: string; people: number; dates: string }[]
  outcome: { heading: string; paragraphs: string[]; note?: string }
  cohortNote: { heading: string; text: string }
  quote?: CaseStudyQuote
  /** Relationship or other disclosure shown at the top of the page */
  disclosure?: string
  excluded: string
  publishedAt: string
}

const LEVEL = "Claude Code Certified Practitioner — Sthuthi Technologies' independent credential"
const EXCLUDED = "Commercial terms, contract value and pricing are confidential and not shown."

// Details supplied by each client with written publication consent.
// The site owner supplied these exact testimonials for website publication.
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "the-payzon",
    order: 4,
    clientSlug: "the-payzon",
    clientName: "The Payzon",
    logo: "the-payzon-logo.png",
    url: "https://thepayzon.com",
    sector: "Fintech · Payments",
    metaTitle: "The Payzon: 227 Employees Certified on Claude Code in Two Cohorts",
    metaDescription:
      "How The Payzon put 227 employees through Sthuthi's Claude Code track at Practitioner level, across payments, fraud and API teams, and came back for a second cohort.",
    headline: "The Payzon certified 227 employees on Claude Code, then came back for a second cohort.",
    summary:
      "The Payzon, a micro-banking and payments platform, ran two cohorts of Sthuthi's Claude Code track at Practitioner level for engineers across its payment processing, fraud detection and API integration divisions. After the first cohort, Payzon reported faster code reviews and higher test coverage, and booked a second.",
    stats: [
      { value: "227", label: "employees certified across two cohorts" },
      { value: "35%", label: "reduction in code review turnaround time, reported by Payzon" },
      { value: "2", label: "cohorts, the second booked after the first" },
    ],
    participants: ["Mid to senior software engineers", "DevOps engineers", "QA automation leads", "Systems architects"],
    divisionsText: "From the core payment processing, fraud detection and API integration divisions",
    focus: ["Repository-level implementation and architecture", "Refactoring and debugging", "Testing and code review", "Controlled use across production payment systems"],
    level: LEVEL,
    batches: [
      { name: "Cohort 1", people: 125, dates: "14 March – 8 April 2026" },
      { name: "Cohort 2", people: 102, dates: "12 May – 6 June 2026" },
    ],
    outcome: {
      heading: "What changed, according to Payzon",
      paragraphs: [
        "A 35% reduction in code review turnaround times on active payment gateway microservices, within 30 days of the first cohort finishing.",
        "A measurable rise in test coverage across the same services.",
      ],
      note: "These results were reported to us by The Payzon, which authorised their publication. Sthuthi did not run the measurement, and results depend on each team's starting point.",
    },
    cohortNote: {
      heading: "Why they came back",
      text: "Payzon expanded to a second cohort after the first delivered faster code reviews and higher test coverage across its payment gateway microservices.",
    },
    quote: {
      text: "Partnering with Sthuthi Tech to certify our engineering organization on Claude Code transformed our delivery pipeline faster than any tool rollout we’ve attempted before. The structured hands-on approach didn't just teach syntax—it reshaped how our teams architect, refactor, and review payment microservices daily. We saw immediate uplift in developer velocity and code quality right out of Batch 1, which made expanding the certification to our remaining core teams an easy decision.",
      name: "Marcus Vance",
      title: "Vice President of Engineering, Payzon",
      confirmed: true,
    },
    excluded: EXCLUDED,
    publishedAt: "2026-10-06",
  },
  {
    slug: "kenect-ai",
    order: 3,
    clientSlug: "kenect-ai",
    clientName: "Kenect AI (Kenect, LLC)",
    logo: "kenect-ai.svg",
    url: "https://kenectai.com",
    sector: "Automotive · AI for dealerships",
    metaTitle: "Kenect AI: 129 Employees Certified on Claude Code in One Cohort",
    metaDescription:
      "How Kenect AI certified 129 engineers on Claude Code in a single cohort, focused on consistent, engineer-led use across established repositories and integrations.",
    headline: "Kenect AI certified 129 employees on Claude Code in a single cohort.",
    summary:
      "Kenect AI (Kenect, LLC), an AI platform for automotive dealerships, put 129 engineers through the Practitioner level of Sthuthi's Claude Code track in one cohort. At that size, the aim was consistent engineering behaviour across teams rather than each team adopting Claude Code its own way.",
    stats: [
      { value: "129", label: "employees certified" },
      { value: "1", label: "consolidated cohort" },
      { value: "4 weeks", label: "9 February – 6 March 2026" },
    ],
    participants: [
      "Software engineers and senior engineers",
      "QA automation engineers",
      "Platform and integration engineers",
      "Technical leads",
    ],
    divisionsText: "Across engineering, QA, platform and integration teams",
    focus: [
      "Working in established repositories",
      "Feature work, debugging and refactoring",
      "Automated testing and code review",
      "Integration work and context management",
      "Engineer-led validation of every change",
    ],
    level: LEVEL,
    batches: [{ name: "Cohort 1", people: 129, dates: "9 February – 6 March 2026" }],
    outcome: {
      heading: "What the programme focused on",
      paragraphs: [
        "With 129 people in one cohort, the programme concentrated on consistent engineering behaviour, so Claude Code adoption didn't develop differently from team to team.",
        "Participants practised establishing context before asking for implementation work, separating planning from execution, inspecting generated changes, validating tests, and treating Claude Code as part of the development workflow rather than an unchecked code-generation layer.",
      ],
    },
    cohortNote: {
      heading: "Why one cohort",
      text: "Kenect AI's 129 selected employees were handled as one consolidated cohort, so the programme didn't need a second batch.",
    },
    quote: {
      text: "The value for us was not simply showing engineers that Claude Code could write code. They already knew that. The harder question was how you use it responsibly across a larger engineering organisation where people are working in existing systems, reviewing one another’s changes and shipping software customers depend on. Sthuthi Tech built the training around that reality. There was a strong emphasis on understanding the codebase first, planning before changing things, testing the output and keeping the engineer in control. That made the programme practical for us rather than theoretical.",
      name: "David Burggraaf",
      title: "Chief Technology Officer, Kenect",
      confirmed: true,
    },
    excluded: EXCLUDED,
    publishedAt: "2026-10-06",
  },
  {
    slug: "amro-agentic-ai",
    order: 2,
    clientSlug: "amro-agentic-ai",
    clientName: "Amro Agentic AI",
    logo: "amro-agentic-ai-logo.png",
    url: "https://amroagentic.com",
    sector: "Agentic AI · Cloud",
    metaTitle: "Amro Agentic AI: 32 Engineers Certified on Claude Code",
    metaDescription:
      "How Amro Agentic AI certified 32 experienced engineers on Claude Code, focused on production workflows, planning before implementation and engineer accountability for review.",
    headline: "Amro Agentic AI certified 32 experienced engineers on Claude Code.",
    summary:
      "Amro Agentic AI, which builds practical agentic AI products, put 32 engineers through the Practitioner level of Sthuthi's Claude Code track. The team was already technically experienced, so the programme went beyond basic AI-assisted coding into production workflows and review discipline.",
    stats: [
      { value: "32", label: "employees certified" },
      { value: "1", label: "consolidated cohort" },
      { value: "3 weeks", label: "19 January – 6 February 2026" },
    ],
    participants: [
      "AI engineers and software engineers",
      "Cloud engineers",
      "Solution architects",
      "Application developers",
    ],
    divisionsText: "Across AI, software, cloud and architecture roles",
    focus: [
      "Production-oriented Claude Code workflows",
      "Repository context and implementation planning",
      "Debugging, refactoring and testing",
      "Architectural reasoning and engineering review",
    ],
    level: LEVEL,
    batches: [{ name: "Cohort 1", people: 32, dates: "19 January – 6 February 2026" }],
    outcome: {
      heading: "What the programme focused on",
      paragraphs: [
        "Because the cohort was experienced, the certification concentrated on using Claude Code well when an engineer already has architectural constraints, existing repositories and production requirements to work within.",
        "The central outcome was consistent review discipline: generated code still had to be understood, challenged, tested and owned by the engineer responsible for the change.",
      ],
    },
    cohortNote: {
      heading: "Why one cohort",
      text: "The 32 people were the technical group identified for the initial engagement, so Amro completed the programme in a single cohort.",
    },
    quote: {
      text: "Our team did not need another general introduction to AI. We needed a stronger engineering method for using Claude Code on real development work. Sthuthi Tech understood that from the beginning. The programme went into context management, planning changes before implementation, working across larger codebases, debugging and, importantly, reviewing what Claude produces instead of assuming the first answer is correct. I liked that the certification treated the engineer as accountable for the outcome. That is exactly how these tools need to be adopted in serious technical environments.",
      name: "Hemant Joshi",
      title: "Founder & Chief Cloud and AI Architect, Agentic AI AMRO",
      confirmed: true,
    },
    excluded: EXCLUDED,
    publishedAt: "2026-10-06",
  },
  {
    slug: "shelvey-ai",
    order: 1,
    clientSlug: "shelvey-ai",
    clientName: "ShelVey AI",
    logo: "shelvey-ai-logo.png",
    url: "https://shelvey.pro",
    sector: "Agentic AI platform",
    metaTitle: "ShelVey AI: Our First Claude Code Certification Cohort",
    metaDescription:
      "How ShelVey AI's 17-person technical team, Sthuthi's first organisational Claude Code cohort, moved from ad hoc use to a shared working method.",
    headline: "ShelVey AI, our first cohort: 17 people, one shared way of working with Claude Code.",
    summary:
      "ShelVey AI's developers were already experimenting with Claude Code, but each in their own way. Its 17-person technical team became Sthuthi's first organisational Claude Code cohort, at the Practitioner level, with the aim of a common, disciplined working method.",
    stats: [
      { value: "17", label: "employees certified" },
      { value: "1st", label: "organisational Claude Code cohort we ran" },
      { value: "2 weeks", label: "5 – 16 January 2026" },
    ],
    participants: [
      "Software engineers",
      "Full-stack developers",
      "Automation engineers",
      "Technical product staff",
    ],
    divisionsText: "The whole technical team selected for certification",
    focus: [
      "Repository navigation and contextual prompting",
      "Implementation planning",
      "Code generation, debugging and refactoring",
      "Test creation",
      "Human review of AI-generated changes",
    ],
    level: LEVEL,
    batches: [{ name: "Cohort 1", people: 17, dates: "5 – 16 January 2026" }],
    outcome: {
      heading: "What changed",
      paragraphs: [
        "For a compact team, the main improvement was standardisation. Instead of each developer treating Claude Code as a personal productivity tool, the cohort agreed a common way to provide context, request changes, check generated implementations and decide when an engineer should step in directly.",
        "The team could then use Claude Code more consistently across feature work, troubleshooting and refactoring, without lowering its normal code-review standards.",
      ],
    },
    cohortNote: {
      heading: "Why one cohort",
      text: "The 17 people covered all the technical employees selected for certification at the time, so the engagement ran as a single cohort.",
    },
    quote: {
      text: "Before the certification, our developers were already experimenting with Claude Code, but everyone was using it differently. What Sthuthi Tech gave us was a much more disciplined way of working with it. The team became better at giving Claude the right repository context, breaking larger changes into sensible steps, reviewing generated code properly and using it for debugging without handing over engineering judgement. For a small technical team, that consistency made a noticeable difference very quickly.",
      name: "ShelVey Leadership",
      title: "ShelVey, LLC",
      confirmed: true,
    },
    disclosure:
      "ShelVey AI is part of Sthuthi's own network. We include this first organisational cohort as an affiliated engagement, not as independent proof.",
    excluded: EXCLUDED,
    publishedAt: "2026-10-06",
  },
]

export function getCaseStudy(slug: string | undefined) {
  return CASE_STUDIES.find((c) => c.slug === slug)
}

export function getCaseStudyForClient(clientSlug: string) {
  return CASE_STUDIES.find((c) => c.clientSlug === clientSlug)
}
