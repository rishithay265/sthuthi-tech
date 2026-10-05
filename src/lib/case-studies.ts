export interface CaseStudy {
  slug: string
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
  divisions: string[]
  divisionsText: string
  level: string
  batches: { name: string; people: number; dates: string }[]
  results: string[]
  resultsNote: string
  whyReturned: string
  quote: { text: string; name: string; title: string }
  excluded: string
  publishedAt: string
}

// Every detail below was supplied by the client with written publication consent
// (logo, name, quote, cohort sizes and the reported results). Commercial terms are excluded.
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "the-payzon",
    clientSlug: "the-payzon",
    clientName: "The Payzon",
    logo: "the-payzon-logo.png",
    url: "https://thepayzon.com",
    sector: "Fintech · Payments",
    metaTitle: "The Payzon: 227 Engineers Certified on Claude Code in Two Cohorts",
    metaDescription:
      "How The Payzon put 227 engineers through Sthuthi's Claude Code track at Practitioner level, across payments, fraud and API teams, and came back for a second cohort.",
    headline: "The Payzon certified 227 engineers on Claude Code, then came back for a second cohort.",
    summary:
      "The Payzon, a micro-banking and payments platform, ran two cohorts of Sthuthi's Claude Code track at Practitioner level for engineers across its payment processing, fraud detection and API integration divisions. After the first cohort, Payzon reported faster code reviews and higher test coverage, and booked a second.",
    stats: [
      { value: "227", label: "employees certified across two cohorts" },
      { value: "35%", label: "faster code review turnaround, as reported by Payzon" },
      { value: "2", label: "cohorts, the second booked after the first" },
    ],
    participants: [
      "Mid to senior software engineers",
      "DevOps engineers",
      "QA automation leads",
      "Systems architects",
    ],
    divisions: ["Core payment processing", "Fraud detection", "API integration"],
    divisionsText: "From the core payment processing, fraud detection and API integration divisions",
    level: "Practitioner level of Sthuthi's Claude Code track",
    batches: [
      { name: "Cohort 1", people: 125, dates: "14 March – 8 April 2026" },
      { name: "Cohort 2", people: 102, dates: "12 May – 6 June 2026" },
    ],
    results: [
      "A 35% reduction in code review turnaround times on active payment gateway microservices, within 30 days of the first cohort finishing.",
      "A measurable rise in test coverage across the same services.",
    ],
    resultsNote:
      "These results were measured and reported by The Payzon. Sthuthi did not run the measurement, and results depend on each team's starting point.",
    whyReturned:
      "Payzon expanded to a second cohort after the first delivered faster code reviews and higher test coverage across its payment gateway microservices.",
    quote: {
      text: "Partnering with Sthuthi Tech to certify our engineering organization on Claude Code transformed our delivery pipeline faster than any tool rollout we’ve attempted before. The structured hands-on approach didn't just teach syntax—it reshaped how our teams architect, refactor, and review payment microservices daily. We saw immediate uplift in developer velocity and code quality right out of Batch 1, which made expanding the certification to our remaining core teams an easy decision.",
      name: "Marcus Vance",
      title: "Vice President of Engineering, The Payzon",
    },
    excluded: "Commercial terms, contract value and pricing are confidential and not shown.",
    publishedAt: "2026-10-06",
  },
]

export function getCaseStudy(slug: string | undefined) {
  return CASE_STUDIES.find((c) => c.slug === slug)
}

export function getCaseStudyForClient(clientSlug: string) {
  return CASE_STUDIES.find((c) => c.clientSlug === clientSlug)
}
