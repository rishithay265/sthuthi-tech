export interface IndiaPage {
  slug: string
  metaTitle: string
  metaDescription: string
  kicker: string
  h1: string
  intro: string
  stats: { value: string; label: string; source: string }[]
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[]
  faq: { question: string; answer: string }[]
  cta: { label: string; to: string; secondary: { label: string; to: string } }
  related: { to: string; label: string }[]
  sources: { label: string; url: string }[]
}

const HIREPRO = {
  label: "HirePro, State of College Hiring in India 2026 (3 August 2026)",
  url: "https://hirepro.in/resources/news/only-9-of-corporates-say-fresh-college-graduates-are-job-ready-on-day-1-while-68-of-students-believe-they-are-hirepro-report",
}
const NAUKRI_SEPT = {
  label: "Naukri JobSpeak, September 2026 (reported by ETV Bharat, 2 October 2026)",
  url: "https://www.etvbharat.com/amp/en/business/ai-slash-ml-hiring-jumps-20-percent-as-white-collar-job-market-stays-steady-in-september-report-enn26100202889",
}
const ANTHROPIC_PARTNERS = {
  label: "Anthropic, Claude Partner Network Services Track",
  url: "https://www.anthropic.com/news/services-track-partner-hub",
}

export const INDIA_PAGES: IndiaPage[] = [
  {
    slug: "engineering-colleges",
    metaTitle: "AI Certification for Engineering Students in India (Class of 2027)",
    metaDescription:
      "85% of Indian employers prefer graduates with GenAI skills (HirePro 2026). A verifiable Claude Code credential for the 2027 batch, run with placement cells.",
    kicker: "India · Engineering colleges",
    h1: "Claude Code certification for engineering colleges in India.",
    intro:
      "Indian employers say most fresh graduates aren't ready on day one, and they increasingly want graduates with generative AI skills. Our Foundations-level Claude Code programme gives a batch of students practical, assessed skills with an AI coding agent, and a credential recruiters can verify. We operate from India and schedule around your academic calendar.",
    stats: [
      { value: "9%", label: "of employers say fresh graduates are job-ready from day one, while 68% of students believe they are", source: "HirePro 2026" },
      { value: "85%", label: "of employers prefer graduates with GenAI skills, though only 12% make it mandatory", source: "HirePro 2026" },
      { value: "+19%", label: "year-on-year growth in AI/ML fresher hiring in September 2026", source: "Naukri JobSpeak" },
    ],
    sections: [
      {
        heading: "Why placement cells are looking at AI coding skills",
        paragraphs: [
          "HirePro's State of College Hiring in India 2026, drawing on more than 10,000 students, 80+ corporates and 100+ colleges, found a wide readiness gap: 68% of students believe they're job-ready from day one, but only 9% of employers agree. The same report found 85% of employers prefer graduates with GenAI skills, while only 12% currently make GenAI proficiency a mandatory hiring criterion.",
          "Hiring data points the same way. Naukri's JobSpeak index for September 2026 showed AI/ML hiring up 20% year on year and AI/ML fresher hiring up 19%, while IT and software services hiring fell 4%. Students who can show they use AI tools well, rather than just mention them, stand out in that market.",
        ],
      },
      {
        heading: "What the programme gives your students",
        paragraphs: [
          "Students learn to direct Claude Code through a task, check what it changed and explain their decisions, which is what an interviewer is likely to probe.",
        ],
        bullets: [
          "Task framing: writing a clear, scoped request and recognising when a task is too vague to hand to an agent",
          "Reading a diff: checking an agent's change for correctness, unwanted edits and new dependencies",
          "Guardrails: deciding what the tool may touch and what a person should always do",
          "A lighter, scenario-based assessed task at Foundations level, so a whole batch can be assessed",
          "An independent credential with a verifiable ID, issued by Sthuthi",
        ],
      },
      {
        heading: "How we work with colleges",
        paragraphs: [
          "We deliver in batches agreed with your institution, working on India Standard Time and fitted to your semester. Each student who passes receives a credential with a unique ID that recruiters can verify with us.",
          "Our cohorts so far have been with companies, including teams of 129 and 227 people. If you'd like to run a pilot batch with us, we'll scope it with you and agree what success looks like before it starts.",
        ],
      },
      {
        heading: "An AI training program your placement cell can actually show",
        paragraphs: [
          "Most AI courses leave a placement cell with an attendance list. This programme leaves you with evidence: every student who passes gets a credential with a unique ID that a recruiter can check with us, and you get a batch report of who completed, who passed and each credential ID.",
          "We plan the batch around your timetable, not ours. Live sessions run on IST in slots agreed with your department, with self-paced modules in between, so the programme fits alongside regular classes. Batch sizes are agreed with you; our company cohorts so far have ranged from 17 to 227 people.",
          "Colleges that track value-added courses and placement support for NAAC or NIRF submissions can use the batch report and verified credentials as supporting records. We'll share a sample certificate and batch report on the scoping call.",
        ],
        bullets: [
          "A batch report with completions, passes and credential IDs",
          "Sessions scheduled around your academic calendar",
          "A sample certificate before you commit",
          "One point of contact for the Training and Placement Officer",
        ],
      },
      {
        heading: "What it is, and what it isn't",
        paragraphs: [
          "It's an independent credential from Sthuthi Technologies, not an Anthropic certification, and it doesn't guarantee a job or a salary. It works best alongside a real project and strong programming fundamentals.",
        ],
      },
    ],
    faq: [
      {
        question: "Is this an Anthropic certification?",
        answer:
          "No. It's an independent credential from Sthuthi Technologies. Anthropic's own Claude exams are currently open only to organisations in the Claude Partner Network, so most students can't book them directly.",
      },
      {
        question: "How is it priced for colleges?",
        answer:
          "Student seats are from $99 per student and can be booked online. Indian colleges can also get an INR quote per batch, based on the number of students and the schedule: tell us your batch size and semester, and we'll quote on a short call.",
      },
      {
        question: "Which students is it for?",
        answer:
          "Computer science and engineering students who write or review code, ideally in their final or pre-final year so the credential is ready for placement season.",
      },
      {
        question: "Will it fit our timetable?",
        answer:
          "Yes. Live sessions are scheduled on IST in slots agreed with your department, with self-paced modules in between, and we avoid exam weeks and placement drives.",
      },
      {
        question: "What does the placement cell receive?",
        answer:
          "A batch report listing completions, passes and each student's credential ID, plus the credentials themselves, which recruiters can verify with us.",
      },
      {
        question: "Can students enrol individually?",
        answer:
          "Not at the moment. We work with institutions in batches. Individual students can start with Anthropic's free Claude Code courses.",
      },
    ],
    cta: {
      label: "Plan a batch for your students",
      to: "/contact?reason=book-track&track=Claude%20Code%20(students)",
      secondary: { label: "See the student programme", to: "/certifications/claude-code-students" },
    },
    related: [
      { to: "/certifications/claude-code-students", label: "Claude Code for students and colleges" },
      { to: "/blog/claude-code-certification-class-of-2027", label: "Will certification help the Class of 2027 get hired?" },
      { to: "/compare/claude-code-courses-for-students", label: "Claude Code courses for students, compared" },
    ],
    sources: [HIREPRO, NAUKRI_SEPT],
  },
  {
    slug: "it-services-companies",
    metaTitle: "Claude Code Certification for IT Services Companies in India",
    metaDescription:
      "Certify your delivery engineers on Claude Code with a proctored, repository-based assessment. For Indian IT services and consulting firms; run from India on IST, in large cohorts.",
    kicker: "India · IT services companies",
    h1: "Claude Code certification for IT services companies in India.",
    intro:
      "Your clients want to know which of your engineers can be trusted to use AI coding agents on their code. Our Claude Code track gives you a proctored, repository-based assessment for each engineer and a credential your clients can verify. We operate from India, schedule on IST, and have run cohorts of more than a hundred people.",
    stats: [
      { value: "+20%", label: "AI/ML hiring year on year in September 2026, while IT and software services hiring fell 4%", source: "Naukri JobSpeak" },
      { value: "10", label: "active certified individuals needed for Anthropic's Select partner tier, and only Anthropic's own certifications count", source: "Anthropic" },
      { value: "227", label: "employees in our largest client engagement, across two cohorts", source: "Sthuthi case study" },
    ],
    sections: [
      {
        heading: "Why IT services firms are certifying AI coding skills",
        paragraphs: [
          "Demand is shifting toward AI skills. Naukri's JobSpeak index for September 2026 showed AI/ML hiring up 20% year on year, while IT and software services hiring fell 4%. For a services firm, being able to show clients which engineers are AI-ready is becoming part of winning and staffing work.",
          "Clients rarely take a firm's word for it. A verifiable, per-engineer credential gives your delivery and sales teams something concrete to show in a capability statement or staffing plan.",
        ],
      },
      {
        heading: "Anthropic partner tiers and an independent bench",
        paragraphs: [
          "If you're pursuing Anthropic's Claude Partner Network, its Select tier requires at least 10 active certified individuals, along with production customers and a public customer story, and only Anthropic's own certifications count toward those tiers. Use Anthropic's exams for your partner team.",
          "Most firms also need to verify Claude Code skills across a much larger delivery bench, including engineers who'll never sit Anthropic's exams. That's where our independent assessment fits. It doesn't count toward partner tiers, and we don't claim it does.",
        ],
      },
      {
        heading: "What we assess",
        paragraphs: ["Each engineer works through a live repository task while a human assessor reviews how they:"],
        bullets: [
          "Frame a scoped task Claude Code can execute",
          "Review the agent's diff for correctness, scope creep and new dependencies",
          "Set guardrails and explain permission boundaries before anything merges",
        ],
      },
      {
        heading: "Built for large cohorts",
        paragraphs: [
          "We've run single cohorts of 129 people and an engagement of 227 across two cohorts. Larger programmes run in batches, scheduled on India Standard Time around your delivery commitments, with levels so new joiners and senior engineers aren't assessed against the same bar.",
        ],
      },
    ],
    faq: [
      {
        question: "Does your certification count toward Anthropic partner tiers?",
        answer:
          "No. Only Anthropic's own certifications count. Many firms use Anthropic's exams for the partner team and our assessment to verify the wider delivery bench.",
      },
      {
        question: "Can you certify several hundred engineers?",
        answer:
          "Yes, in batches. Our largest client engagement so far was 227 people across two cohorts, and we've run a single cohort of 129.",
      },
      {
        question: "Can our clients verify an engineer's credential?",
        answer:
          "Yes. Every certificate carries a unique credential ID, and clients can ask us to confirm it against our record.",
      },
      {
        question: "How is it priced?",
        answer:
          "The Claude Code track is from $599 per engineer and can be booked online in USD. Indian companies can also get an INR quote per cohort, based on headcount and levels.",
      },
    ],
    cta: {
      label: "Scope a cohort for your delivery teams",
      to: "/contact?reason=book-track&track=Claude%20Code",
      secondary: { label: "See the team programme", to: "/certifications/claude-code" },
    },
    related: [
      { to: "/certifications/claude-code", label: "Corporate Claude Code training for teams" },
      { to: "/india", label: "Claude Code certification in India" },
      { to: "/case-studies", label: "Client case studies" },
      { to: "/compare/sthuthi-vs-anthropic-claude-certification", label: "Sthuthi vs Anthropic's certification" },
    ],
    sources: [NAUKRI_SEPT, ANTHROPIC_PARTNERS],
  },
]

export function getIndiaPage(slug: string | undefined) {
  return INDIA_PAGES.find((p) => p.slug === slug)
}
