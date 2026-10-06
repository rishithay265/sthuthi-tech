export interface ResourceItem {
  slug: string
  title: string
  description: string
  audience: "Teams" | "Students and colleges" | "Everyone"
  format: string
  file: string
  related?: { to: string; label: string }
}

export const RESOURCES: ResourceItem[] = [
  {
    slug: "review-checklist",
    title: "Claude Code review checklist",
    description:
      "Ten checks to run before you approve an agent-written change, with why each matters and a copy-paste pull-request template. Grounded in Anthropic's Claude Code documentation.",
    audience: "Teams",
    format: "PDF · 3 pages",
    file: "/resources/sthuthi-claude-code-review-checklist.pdf",
    related: { to: "/blog/claude-code-review-checklist", label: "Read it as a blog post" },
  },
  {
    slug: "pr-template",
    title: "Pull request template for agent-written changes",
    description:
      "The checklist as a ready-to-use .github/pull_request_template.md file, so it appears on every pull request.",
    audience: "Teams",
    format: "Markdown file",
    file: "/resources/claude-code-review-pr-template.md",
  },
  {
    slug: "rollout-playbook",
    title: "The Claude Code rollout playbook: 90 days",
    description:
      "A phased plan for engineering leaders: guardrails and a baseline, a measured pilot, a day-60 assessment checkpoint with worksheets, then expansion. Every figure cited.",
    audience: "Teams",
    format: "PDF · 9 pages",
    file: "/resources/sthuthi-claude-code-rollout-playbook.pdf",
    related: { to: "/blog/claude-code-rollout-playbook", label: "Read the summary" },
  },
  {
    slug: "impact-scorecard",
    title: "Claude Code impact scorecard",
    description:
      "A working spreadsheet to track adoption, cost, delivery, quality and skills against a baseline, with a cohort skills tracker and cost calculator.",
    audience: "Teams",
    format: "Excel spreadsheet",
    file: "/resources/sthuthi-claude-code-impact-scorecard.xlsx",
    related: { to: "/blog/measure-claude-code-impact", label: "How to measure impact" },
  },
  {
    slug: "case-study-pack",
    title: "Case study pack: 405 employees, 4 organisations",
    description:
      "How ShelVey AI, Amro Agentic AI, Kenect AI and The Payzon certified their engineers on Claude Code, with cohort details and approved testimonials.",
    audience: "Everyone",
    format: "PDF · 7 pages",
    file: "/resources/sthuthi-claude-code-case-study-pack.pdf",
    related: { to: "/case-studies", label: "Read the case studies online" },
  },
  {
    slug: "student-portfolio-guide",
    title: "Build a Claude Code portfolio project you can defend",
    description:
      "A step-by-step guide for engineering students: free courses, choosing a project, a professional workflow, a README template, honest résumé wording and interview questions.",
    audience: "Students and colleges",
    format: "PDF · 6 pages",
    file: "/resources/sthuthi-claude-code-student-portfolio-guide.pdf",
    related: { to: "/certifications/claude-code-students", label: "The student programme" },
  },
  {
    slug: "placement-briefing",
    title: "Placement cell briefing pack",
    description:
      "For Training & Placement Officers: the hiring data for India and globally, the Foundations programme, how a batch runs, and a pilot invitation.",
    audience: "Students and colleges",
    format: "PDF · 7 pages",
    file: "/resources/sthuthi-placement-cell-briefing-pack.pdf",
    related: { to: "/india/engineering-colleges", label: "For colleges in India" },
  },
]
