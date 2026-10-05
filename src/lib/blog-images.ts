import { FOLLOWUP_BLOG_IMAGES } from "./blog-images-followup"
import { OCTOBER_BLOG_IMAGES } from "./blog-images-october"

export const BLOG_IMAGES: Record<string, { src: string; alt: string; width: number; height: number }> = {
  ...FOLLOWUP_BLOG_IMAGES,
  // Placeholder: reuses the vibe coding tax hero until a dedicated image is made.
  "claude-code-review-checklist/featured": {
    "src": "/blog/vibe-coding-tax/featured.png",
    "alt": "A review checkpoint interrupts rapid AI code generation before changes ship.",
    "width": 1200,
    "height": 630
  },
  // Placeholder: reuses the Claude Code certification hero until a dedicated image is made.
  "claude-certified-developer-foundations/featured": {
    "src": "/blog/claude-code-certification/featured.png",
    "alt": "Claude Code certification options, from Anthropic's exams to an observed repository task.",
    "width": 1200,
    "height": 630
  },
  ...OCTOBER_BLOG_IMAGES,
  "should-companies-certify-claude-code-teams/featured": {
    "src": "/blog/business-case-for-certification/featured-teams-2027.png",
    "alt": "The Sthuthi guide moves a reviewed Claude Code change toward release while assessing team judgment.",
    "width": 1200,
    "height": 630
  },
  "claude-code-certification-class-of-2027/featured": {
    "src": "/blog/claude-code-certification/featured-2027.png",
    "alt": "The Sthuthi guide assembles reviewed code, tests and explanations for a Class of 2027 Claude Code portfolio.",
    "width": 1200,
    "height": 630
  },
  "vibe-coding-tax/featured": {
    "src": "/blog/vibe-coding-tax/featured.png",
    "alt": "The Sthuthi guide interrupts rapid AI code generation to review a growing backlog of duplicated code.",
    "width": 1200,
    "height": 630
  },
  "codex-certification/featured": {
    "src": "/blog/codex-certification/featured.png",
    "alt": "The Sthuthi guide uses Codex to repair a CI pipeline while preserving its tests.",
    "width": 1200,
    "height": 630
  },
  "cursor-certification/featured": {
    "src": "/blog/cursor-certification/featured.png",
    "alt": "A Cursor editor connects multiple files beside separate symbols for product security and developer assessment.",
    "width": 1200,
    "height": 630
  },
  "gemini-certification/featured": {
    "src": "/blog/gemini-certification/featured.png",
    "alt": "The Sthuthi guide combines a screenshot, spreadsheet and code using Gemini for a practical assessment.",
    "width": 1200,
    "height": 630
  },
  "microsoft-copilot-certification/featured": {
    "src": "/blog/microsoft-copilot-certification/featured.png",
    "alt": "Microsoft Copilot administration controls sit apart from document, email and spreadsheet workflows.",
    "width": 1200,
    "height": 630
  },
  "usage-vs-proficiency/featured": {
    "src": "/blog/usage-vs-proficiency/featured.png",
    "alt": "AI activity charts contrast with evidence of code review, testing and verified proficiency.",
    "width": 1200,
    "height": 630
  },
  "ai-code-vulnerabilities/featured": {
    "src": "/blog/ai-code-vulnerabilities/featured.png",
    "alt": "The Sthuthi guide traces unsafe input through an AI-generated diff during a security review.",
    "width": 1200,
    "height": 630
  },
  "business-case-for-certification/featured": {
    "src": "/blog/business-case-for-certification/featured.png",
    "alt": "The Sthuthi guide presents a scoped AI certification pilot with costs, evidence and verified outcomes.",
    "width": 1200,
    "height": 630
  },
  "self-assessment-accuracy/featured": {
    "src": "/blog/self-assessment-accuracy/featured.png",
    "alt": "Self-rated AI confidence differs from observed performance on a practical skills assessment.",
    "width": 1200,
    "height": 630
  },
  "custom-certification-cost/featured": {
    "src": "/blog/custom-certification-cost/featured.png",
    "alt": "The Sthuthi guide scopes custom certification around tool complexity, expert review and cohort size.",
    "width": 1200,
    "height": 630
  },
  "ai-code-vulnerabilities/01-input-to-sink": {
    "src": "/blog/ai-code-vulnerabilities/01-input-to-sink.png",
    "alt": "A security checkpoint filters user input before it reaches browser output, database queries and logs.",
    "width": 1000,
    "height": 750
  },
  "ai-code-vulnerabilities/02-secrets-review": {
    "src": "/blog/ai-code-vulnerabilities/02-secrets-review.png",
    "alt": "A secret-scanning checkpoint catches an embedded credential before an AI-assisted commit merges.",
    "width": 1000,
    "height": 750
  },
  "business-case-for-certification/01-pilot-evidence": {
    "src": "/blog/business-case-for-certification/01-pilot-evidence.png",
    "alt": "A certification pilot moves from scope and rubric approval to cohort assessment and a verified credential.",
    "width": 1000,
    "height": 750
  },
  "custom-certification-cost/01-published-or-custom": {
    "src": "/blog/custom-certification-cost/01-published-or-custom.png",
    "alt": "Published and custom certification paths diverge according to workflow needs and environment constraints.",
    "width": 1000,
    "height": 750
  },
  "gemini-certification/01-mixed-input-assessment": {
    "src": "/blog/gemini-certification/01-mixed-input-assessment.png",
    "alt": "A Gemini assessment turns a screenshot, CSV and ticket into a checked code fix and short writeup.",
    "width": 1000,
    "height": 750
  },
  "cursor-certification/01-context-review": {
    "src": "/blog/cursor-certification/01-context-review.png",
    "alt": "The Sthuthi guide reviews Cursor prompts, selected context and a multi-file diff together.",
    "width": 1000,
    "height": 750
  },
  "claude-code-certification/featured": {
    "src": "/blog/claude-code-certification/featured.png",
    "alt": "The Sthuthi guide sets Claude Code permissions and checks a repository change during a practical assessment.",
    "width": 1200,
    "height": 630
  }
}
