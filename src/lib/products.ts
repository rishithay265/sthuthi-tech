// Single source of truth for everything we sell online.
//
// Read by: product pages (price + buy box), JSON-LD offers, the checkout API
// (api/checkout.ts — the server only ever accepts a sku + quantity, never a
// price), and scripts/generate-product-feed.mjs (dist/product-feed.csv), so the
// ad feed, the page and Stripe can't drift apart.
//
// Stripe: each product has a Product + one-time USD Price on the live account,
// found by `lookupKey` and tagged metadata.site = "sthuthi-tech".

export const SITE_URL = "https://sthuthi-tech.com"

export const MAX_SEATS = 500

export interface Product {
  /** Feed item_id; also the checkout sku. */
  sku: string
  /** Feed title / Stripe product name. */
  title: string
  /** Site path of the product page. */
  path: string
  /** What one seat is: "engineer", "student" or "person". */
  unit: "engineer" | "student" | "person"
  /** Price per seat in US cents. */
  unitAmount: number
  /** Stripe Price lookup_key. */
  lookupKey: string
  /** Feed / Stripe description. Must only claim what the product page says. */
  description: string
  image: string
}

/** "From $599 per engineer, including …" — shown on the page and used as the feed description's first line. */
export function priceLine(product: Product) {
  const includes =
    product.sku === "STH-AI-SKILLS-ASSESSMENT"
      ? "including the proctored assessment, a human-reviewed result and a credential for each pass"
      : "including training, the proctored assessment and the certificate"
  return `From ${formatUsd(product.unitAmount)} per ${product.unit}, ${includes}.`
}

export const QUOTE_LINE = "Final price is quoted per cohort based on group size and level."

export function formatUsd(cents: number) {
  return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0 })}`
}

const VERIFY =
  "Passing candidates get a credential with a unique ID, checkable at sthuthi-tech.com/verify."

export const PRODUCTS: Product[] = [
  {
    sku: "STH-CLAUDE-CODE-TEAMS",
    title: "Claude Code training and certification for engineering teams",
    path: "/certifications/claude-code",
    unit: "engineer",
    unitAmount: 59900,
    lookupKey: "sth_claude_code_teams_seat_usd",
    description:
      "Claude Code training for engineering teams, with certification at three levels: Foundations (new hires), Practitioner (engineers running Claude Code on production repos and reviewing AI-written diffs) and Expert (senior engineers standardising team use). Delivered as a 2-4 week cohort: 90-minute live instructor-led blocks in small groups on your own repositories, plus async modules. Remote by default, on-site on request. Proctored, task-based assessment inside Claude Code on a real repository, covering task framing, diff review, guardrails and permissions, signed off by a human assessor. " +
      VERIFY +
      " Independent credential, not issued by Anthropic. Most teams start with a pilot of 10-20 engineers.",
    image: `${SITE_URL}/art/claude-programmes/teams-hero.png`,
  },
  {
    sku: "STH-CLAUDE-CODE-STUDENTS",
    title: "Claude Code certification for college students (Foundations)",
    path: "/certifications/claude-code-students",
    unit: "student",
    unitAmount: 9900,
    lookupKey: "sth_claude_code_students_seat_usd",
    description:
      "Foundations-level Claude Code training and certification for college students, run with the college placement cell. Students learn to direct Claude Code on scoped tasks, check its work and explain their decisions, then take a lighter, scenario-based assessed task. Delivered in cohorts agreed with your institution. " +
      VERIFY +
      " Independent credential, not issued by Anthropic.",
    image: `${SITE_URL}/art/sthuthi-guide-teaching.png`,
  },
  {
    sku: "STH-CODEX-TEAMS",
    title: "OpenAI Codex training and certification for engineering teams",
    path: "/certifications/codex",
    unit: "engineer",
    unitAmount: 49900,
    lookupKey: "sth_codex_teams_seat_usd",
    description:
      "OpenAI Codex training and certification for engineering teams at Foundations and Practitioner levels, focused on Codex inside CI pipelines and local terminals: environment setup, failure triage and preserving test integrity. Delivered as a cohort with async modules. Assessment is a live CI task: get a failing pipeline green with Codex without weakening the tests, reviewed by a human assessor. " +
      VERIFY +
      " Sthuthi's own assessment, not an OpenAI certification.",
    image: `${SITE_URL}/art/sthuthi-guide-laptop.png`,
  },
  {
    sku: "STH-GITHUB-COPILOT-TEAMS",
    title: "GitHub Copilot training and certification for teams (Foundations)",
    path: "/certifications/github-copilot",
    unit: "engineer",
    unitAmount: 39900,
    lookupKey: "sth_github_copilot_teams_seat_usd",
    description:
      "GitHub Copilot training for engineering teams that already have Copilot switched on, at Foundations level. Self-paced modules plus a live clinic, covering context quality and when to accept, edit or reject a suggestion. Assessment is a scenario review: each engineer walks an assessor through five real Copilot suggestions from their own work and justifies each call against a rubric built around your codebase. " +
      VERIFY +
      " Not the GitHub GH-300 exam.",
    image: `${SITE_URL}/art/sthuthi-guide-reviewing.png`,
  },
  {
    sku: "STH-GEMINI-TEAMS",
    title: "Google Gemini training and certification for teams: code, docs and data",
    path: "/certifications/gemini",
    unit: "engineer",
    unitAmount: 49900,
    lookupKey: "sth_gemini_teams_seat_usd",
    description:
      "Google Gemini training and certification for cross-functional teams at Foundations and Practitioner levels, covering Gemini's multimodal range across code, docs and data: multimodal input design and source-checking output. Delivered as a cohort with async modules. Proctored mixed-input assessment: turn a screenshot, a CSV and a ticket into a working fix and a short writeup. " +
      VERIFY +
      " Sthuthi's own assessment, not a Google certification.",
    image: `${SITE_URL}/art/sthuthi-guide-planning.png`,
  },
  {
    sku: "STH-CURSOR-TEAMS",
    title: "Cursor training and certification for engineering teams",
    path: "/certifications/cursor",
    unit: "engineer",
    unitAmount: 49900,
    lookupKey: "sth_cursor_teams_seat_usd",
    description:
      "Cursor training and certification for engineering teams at Foundations and Practitioner levels, covering context selection, Composer versus manual edits and delegation boundaries in Agent mode. Teams run as a cohort, typically 2-4 weeks, with live sessions on their own codebase and async modules in between. Assessment is a multi-file repository task inside Cursor, reviewed by hand for both the diff and the prompts that produced it. " +
      VERIFY +
      " Independent credential, not issued by Anysphere.",
    image: `${SITE_URL}/art/sthuthi-guide-laptop.png`,
  },
  {
    sku: "STH-AI-SKILLS-ASSESSMENT",
    title: "AI skills assessment for employees",
    path: "/ai-skills-assessment",
    unit: "person",
    unitAmount: 19900,
    lookupKey: "sth_ai_skills_assessment_seat_usd",
    description:
      "An AI skills assessment that tests whether employees can actually use AI tools well at work. Each person does a proctored, role-based task inside the AI tool they already use (Claude Code, Codex, GitHub Copilot, Gemini, Cursor, or a custom internal tool), and a human assessor reviews every attempt. Results are levelled Foundations, Practitioner or Expert, with a per-person result, a credential with a unique ID for each pass, and a team summary.",
    image: `${SITE_URL}/art/sthuthi-guide-reviewing.png`,
  },
]

export function productBySku(sku: string) {
  return PRODUCTS.find((p) => p.sku === sku)
}

export function productByPath(path: string) {
  return PRODUCTS.find((p) => p.path === path)
}

/** Full feed/Stripe description: price line, quote line, then the product description. */
export function fullDescription(product: Product) {
  return `${priceLine(product)} ${QUOTE_LINE} ${product.description}`
}

/** schema.org Product + Offer for a product page's JSON-LD (matches the feed and Stripe). */
export function productJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    sku: product.sku,
    name: product.title,
    description: product.description,
    image: product.image,
    brand: { "@type": "Brand", name: "Sthuthi Technologies" },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}${product.path}`,
      price: (product.unitAmount / 100).toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: "Sthuthi Technologies, LLC", url: SITE_URL },
    },
  }
}
