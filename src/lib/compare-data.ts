export interface CompareFaq {
  question: string
  answer: string
}

export interface CompareSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface CompareTable {
  /** Optional H2 shown above the table */
  heading?: string
  caption?: string
  headers: string[]
  rows: string[][]
}

export interface CompareSource {
  label: string
  url: string
}

export interface ComparePage {
  slug: string
  /** Page <title> (site name is appended) */
  metaTitle: string
  metaDescription: string
  kicker: string
  h1: string
  /** Two to three sentences for scanners */
  tldr: string
  table: CompareTable
  sections: CompareSection[]
  /** Short best-for lists */
  bestFor: { who: string; points: string[] }[]
  faq: CompareFaq[]
  related: { to: string; label: string }[]
  sources: CompareSource[]
}

/** Date every competitor fact on these pages was last checked against its own page. */
export const COMPARE_VERIFIED_ON = "6 October 2026"

/** Short, shared statement of Sthuthi's own limits, shown on every comparison page. */
export const STHUTHI_LIMITS = [
  "Our credential is independent. Anthropic does not issue or endorse it, and it does not count toward Anthropic partner tiers.",
  "Our Claude Code track is from $599 per engineer and can be booked online; larger cohorts are quoted. We don't publish pass rates.",
  "We are new. Our cohorts so far are with companies, not yet with colleges.",
]

const ANTHROPIC_FREE: CompareSource = {
  label: "Claude Code 101 (Anthropic Academy)",
  url: "https://anthropic.skilljar.com/claude-code-101",
}
const ANTHROPIC_IN_ACTION: CompareSource = {
  label: "Claude Code in Action (Anthropic Academy)",
  url: "https://anthropic.skilljar.com/claude-code-in-action",
}
const PEARSON: CompareSource = {
  label: "Claude Certification Program (Pearson VUE)",
  url: "https://www.pearsonvue.com/us/en/anthropic.html",
}
const PARTNER_ACADEMY: CompareSource = {
  label: "Anthropic Partner Academy",
  url: "https://anthropic-partners.skilljar.com",
}
const PARTNER_BADGE: CompareSource = {
  label: "Claude Partner Badge: Claude Code (Anthropic Partner Academy)",
  url: "https://anthropic-partners.skilljar.com/path/partner-badge-claude-code",
}
const LEARNING_TREE: CompareSource = {
  label: "Anthropic Claude certification courses (Learning Tree, 27 Aug 2026)",
  url: "https://www.learningtree.com/press-releases/anthropic-claude-certification-courses/",
}
const COURSERA: CompareSource = {
  label: "Claude Code: Software Engineering with Generative AI Agents (Coursera, Vanderbilt University)",
  url: "https://www.coursera.org/learn/claude-code",
}
const CLAUDE_WORKSHOP: CompareSource = {
  label: "Claude Workshop",
  url: "https://www.claudeworkshop.com/",
}
const CLAUDE_IMPLEMENTATION: CompareSource = {
  label: "Claude Training programmes (claudeimplementation.com)",
  url: "https://claudeimplementation.com/services/claude-training",
}
const PRODUCT_SCHOOL: CompareSource = {
  label: "Claude Code Certification for Product Managers (Product School)",
  url: "https://productschool.com/certifications/claude-code",
}
const CODEPATH: CompareSource = {
  label: "Anthropic partners with CodePath",
  url: "https://www.anthropic.com/news/anthropic-codepath-partnership",
}

export const COMPARE_PAGES: ComparePage[] = [
  {
    slug: "claude-code-certification-alternatives",
    metaTitle: "Claude Code Certification Alternatives Compared (2026)",
    metaDescription:
      "Seven real ways to get Claude Code skills certified or verified in 2026: Anthropic's courses and exams, Learning Tree prep, Coursera, team workshops and Sthuthi. Compared on cost, access and what is actually assessed.",
    kicker: "Compare · Claude Code certification",
    h1: "Claude Code certification alternatives, compared.",
    tldr:
      "There's no single \"Claude Code certification\". Anthropic runs free courses, a partner-gated exam and a partner-only Claude Code badge. Other providers add exam prep, completion certificates and team workshops. We run an independent, assessed track. Which one fits depends on who you are and what you need to prove.",
    table: {
      caption: "Claude Code options at a glance. Facts checked against each provider's own page on 6 October 2026.",
      headers: ["Option", "Issued by", "Assessed?", "Who can take it", "Cost (as published)"],
      rows: [
        ["Claude Code 101 and Claude Code in Action", "Anthropic Academy", "Course quiz, no proctor", "Anyone with a free Skilljar account", "Free"],
        ["Claude Certified Developer – Foundations (CCDV-F)", "Anthropic, via Pearson VUE", "Proctored exam", "People at Claude Partner Network organisations", "$125 per exam"],
        ["Claude Partner Badge: Claude Code", "Anthropic", "Capstone plus scenario-based assessment", "Claude Partner Network consultants", "Free"],
        ["Exam-prep courses", "Learning Tree (prepares you for Anthropic's exams)", "Prep only, no own credential", "Open registration; the exam itself needs partner access", "Not published"],
        ["Claude Code course certificate", "Coursera / Vanderbilt University", "Two graded assignments", "Anyone", "Free to enrol; certificate and Claude Code subscription are paid"],
        ["Team workshops and bootcamps", "claudeworkshop.com, claudeimplementation.com and others", "Not stated on the pages we checked", "Teams", "Not published on the pages we checked"],
        ["Sthuthi Claude Code track", "Sthuthi Technologies (independent)", "Proctored live repository task, human-reviewed", "Any company or institution", "From $599 per engineer"],
      ],
    },
    sections: [
      {
        heading: "What to look for in an alternative",
        paragraphs: [
          "Four questions sort these options quickly. Who issues the credential, and will the person checking it recognise the name? Is anyone actually assessed, or does the course just end? Can you get access, or is it limited to partner organisations? And does it test the thing you care about, which is usually how someone works with Claude Code in a real repository.",
        ],
      },
      {
        heading: "Anthropic's own routes",
        paragraphs: [
          "Anthropic's free Claude Code 101 course teaches installation, the explore-plan-code-commit workflow, context management, code review, CLAUDE.md, subagents, skills, MCP and hooks, and ends in a quiz. Claude Code in Action is aimed at developers who already use Claude Code and want longer, less supervised, team-wide workflows. Both are free. Neither involves a proctor, and the pages we checked don't describe a verifiable credential.",
          "Claude Certified Developer – Foundations is the official exam. It's one of four Anthropic exams delivered through Pearson VUE, and certification is open to organisations in the Claude Partner Network, so an individual can't simply book it. It covers the wider Claude platform, with Claude Code as one part. Separately, the Claude Partner Badge: Claude Code is a free Anthropic badge for partner consultants, with eight courses, a capstone and a 34-question scenario assessment, designed around deploying Claude Code for clients rather than checking an engineer's repository habits.",
        ],
      },
      {
        heading: "Preparation providers and completion certificates",
        paragraphs: [
          "Learning Tree sells live virtual and private-team courses that prepare people for Anthropic's exams. It says it does not issue its own certificate, so what you walk away with is preparation, not a credential. Coursera's Claude Code course from Vanderbilt University takes about five hours, includes two graded assignments and offers a shareable certificate. It's inexpensive and self-paced, which suits individual learners.",
        ],
      },
      {
        heading: "Team workshops and bootcamps",
        paragraphs: [
          "Providers such as claudeworkshop.com and claudeimplementation.com run hands-on training for engineering teams. claudeimplementation.com lists a two-day Claude Code bootcamp for up to 12 developers, delivered in person or virtually. claudeworkshop.com describes workshops built around a Delegate, Review, Own framework, delivered onsite, virtually or offsite. Neither page we checked states a price, a duration for every format or a final assessment, so ask each provider directly for those.",
        ],
      },
      {
        heading: "Where Sthuthi fits",
        paragraphs: [
          "Our Claude Code track is for companies and institutions that want evidence of what their own people can do. It combines cohort training with a proctored task in a live repository, reviewed by a human assessor, and issues a credential with a verifiable ID. It's open to any company without partner status. It is not an Anthropic credential and we don't present it as one.",
        ],
        bullets: [
          "Choose Anthropic's free courses to learn the tool at no cost.",
          "Choose CCDV-F or the partner badge if you're in the Claude Partner Network and need Anthropic's name, or partner-tier credit.",
          "Choose a workshop for a fast, intensive team session where an assessment isn't the goal.",
          "Choose our track when you need your own engineers assessed in a repository, with a credential someone else can verify.",
        ],
      },
    ],
    bestFor: [
      { who: "Individual learners", points: ["Anthropic's free courses", "Coursera for a certificate with graded work"] },
      { who: "Partner organisations and consultants", points: ["CCDV-F", "Claude Partner Badge: Claude Code"] },
      { who: "Teams wanting a quick intensive", points: ["A workshop or bootcamp provider"] },
      { who: "Teams needing assessed, verifiable proof", points: ["Sthuthi's Claude Code track"] },
    ],
    faq: [
      {
        question: "Is there an official Anthropic Claude Code certification?",
        answer:
          "Anthropic has an official developer exam that covers Claude Code (CCDV-F) and a Claude Partner Badge for Claude Code, but both are aimed at Claude Partner Network organisations. Its free Claude Code courses are open to everyone but end in a course quiz rather than a proctored assessment.",
      },
      {
        question: "Can I take Anthropic's exam without my company being a partner?",
        answer:
          "Pearson VUE says certification is open to organisations in the Claude Partner Network, so individuals can't register on their own at the moment. Check Anthropic's page for the current rules, since they can change.",
      },
      {
        question: "Which option is cheapest?",
        answer:
          "Anthropic's courses are free, and Coursera lets you enrol for free and pay only for the certificate. For assessed options, CCDV-F costs $125 per exam, while our track is from $599 per engineer, including training, the assessment and the certificate.",
      },
      {
        question: "Can I combine these?",
        answer:
          "Yes, and many teams should. Free courses are good pre-work, and an independent assessment can verify what the training changed. A partner organisation can add Anthropic's exams on top for partner credit.",
      },
    ],
    related: [
      { to: "/compare/sthuthi-vs-anthropic-claude-certification", label: "Sthuthi vs Anthropic's certification" },
      { to: "/blog/claude-certified-developer-foundations", label: "Claude Certified Developer (CCDV-F) exam guide" },
      { to: "/blog/claude-code-certification", label: "Is there a Claude Code certification?" },
      { to: "/certifications/claude-code", label: "The Claude Code track for teams" },
    ],
    sources: [ANTHROPIC_FREE, ANTHROPIC_IN_ACTION, PEARSON, PARTNER_ACADEMY, PARTNER_BADGE, LEARNING_TREE, COURSERA, CLAUDE_WORKSHOP, CLAUDE_IMPLEMENTATION],
  },
  {
    slug: "sthuthi-vs-anthropic-claude-certification",
    metaTitle: "Sthuthi vs Anthropic's Claude Certification: Which Do You Need?",
    metaDescription:
      "How Sthuthi's independent Claude Code certification compares with Anthropic's CCDV-F exam, partner badge and free courses: access, cost, what is assessed and when to choose each.",
    kicker: "Compare · Sthuthi vs Anthropic",
    h1: "Sthuthi vs Anthropic's Claude certification.",
    tldr:
      "They answer different questions. Anthropic's certifications are official credentials for the wider Claude platform, mostly for partner organisations. Sthuthi's track is an independent assessment of how your own engineers use Claude Code in a repository. Many organisations will want both, and Anthropic's exams are the only ones that count toward Anthropic partner tiers.",
    table: {
      caption: "Facts about Anthropic checked on its own pages on 6 October 2026.",
      headers: ["", "Anthropic (CCDV-F, partner badge, free courses)", "Sthuthi Claude Code track"],
      rows: [
        ["Issuer", "Anthropic", "Sthuthi Technologies, independent"],
        ["Who can take it", "Exam and badge: Claude Partner Network organisations. Courses: anyone", "Any company or institution"],
        ["Cost", "CCDV-F $125 per exam. Partner badge and courses free", "From $599 per engineer, including training"],
        ["What it covers", "CCDV-F: the wider Claude platform (API, Agent SDK, MCP, Claude Code). Badge: deploying Claude Code for clients", "Using Claude Code in a repository: task framing, diff review, permissions"],
        ["Assessment", "Proctored exam; capstone and scenario questions for the badge; quiz for courses", "Proctored live task in a repository, reviewed by a human assessor"],
        ["Counts toward Anthropic partner tiers", "Yes (Anthropic's own exams)", "No"],
        ["Verification", "Anthropic and its exam provider", "Credential ID checked with us"],
      ],
    },
    sections: [
      {
        heading: "What Anthropic offers",
        paragraphs: [
          "Anthropic runs a Claude Certification Program with four proctored exams, delivered through Pearson VUE. The one that names Claude Code is Claude Certified Developer – Foundations, which costs $125 per exam. Pearson VUE states that certification is open to organisations in the Claude Partner Network and counts toward partner program standing, with up to four attempts per exam in any rolling 12 months.",
          "For partner consultants, Anthropic also offers the Claude Partner Badge: Claude Code, a free path of eight courses, a capstone and a 34-question scenario assessment, taking about 12 hours of coursework plus 10 to 15 hours of practice. Its focus is scoping, deploying, configuring and running Claude Code for clients. Anthropic's free Claude Code 101 and Claude Code in Action courses are open to everyone.",
        ],
      },
      {
        heading: "What Sthuthi offers",
        paragraphs: [
          "We run cohort training, then a proctored task in a live repository. The engineer directs Claude Code through a scoped change and explains their review of the diff, including scope, dependencies and permissions, to a human assessor before it merges. Each pass gets a credential with a unique ID that an employer or client can check with us.",
        ],
      },
      {
        heading: "Which one should you choose?",
        paragraphs: [
          "If you want Anthropic's name on a credential, or you are a services firm working toward Anthropic partner tiers, take Anthropic's exams. Nothing we issue counts toward those tiers, and we don't claim it does.",
          "If your question is whether your own engineers can use Claude Code safely against your repositories, Anthropic's exams don't measure that directly, because they're built to validate broader Claude skills. That's the gap our assessment is designed for. It's also open to companies outside the partner network.",
        ],
        bullets: [
          "Many organisations will do both: Anthropic's exams for the partner team, an independent assessment for the wider engineering bench.",
          "Use Anthropic's free courses as pre-work for either route.",
        ],
      },
      {
        heading: "Where we fall short",
        paragraphs: [
          "Our credential is newer and less widely recognised than Anthropic's. We don't publish pass rates. Our cohorts so far are with companies, and we have no placement or hiring data to offer.",
        ],
      },
    ],
    bestFor: [
      { who: "Choose Anthropic's route if", points: ["You're in the Claude Partner Network", "You need Anthropic's credential or partner-tier credit", "You want to validate broad Claude platform skills"] },
      { who: "Choose Sthuthi if", points: ["You need your own engineers assessed in a repository", "You're not a partner organisation", "You want a credential someone can verify with us"] },
    ],
    faq: [
      {
        question: "Is Sthuthi's certification official or endorsed by Anthropic?",
        answer:
          "No. It's an independent credential from Sthuthi Technologies. Describe it as \"certified through Sthuthi Technologies' Claude Code programme\", not \"Anthropic certified\".",
      },
      {
        question: "Does your certification count toward Anthropic partner tiers?",
        answer:
          "No. Only Anthropic's own certifications count toward partner tiers.",
      },
      {
        question: "Should we do both?",
        answer:
          "If you're a partner organisation, often yes. Use Anthropic's exams for partner standing and an independent assessment to verify how engineers work in your repositories.",
      },
    ],
    related: [
      { to: "/compare/claude-code-certification-alternatives", label: "All Claude Code certification alternatives" },
      { to: "/blog/claude-certified-developer-foundations", label: "Claude Certified Developer (CCDV-F) exam guide" },
      { to: "/blog/claude-code-certification", label: "Why the Claude Partner Network gates Anthropic's exams" },
      { to: "/blog/should-companies-certify-claude-code-teams", label: "Should companies certify their Claude Code teams?" },
    ],
    sources: [PEARSON, PARTNER_ACADEMY, PARTNER_BADGE, ANTHROPIC_FREE, ANTHROPIC_IN_ACTION],
  },
  {
    slug: "assessed-certification-vs-claude-code-workshops",
    metaTitle: "Claude Code Workshop or Certification? What Each One Proves",
    metaDescription:
      "A one-day Claude Code workshop builds momentum. A proctored assessment builds evidence. When to book which, and the cost and outcome of each.",
    kicker: "Compare · Workshops vs certification",
    h1: "Claude Code workshops vs assessed certification.",
    tldr:
      "A workshop teaches a team how to work with Claude Code. An assessed certification checks, afterwards, who can actually do it. Workshops are usually quicker and more intensive. Our track adds a proctored repository task and a verifiable credential. If you only need people trained fast, a workshop may be enough.",
    table: {
      caption: "Provider details are from each provider's own page, checked on 6 October 2026.",
      headers: ["", "Workshop and bootcamp providers", "Sthuthi Claude Code track"],
      rows: [
        ["What it is", "Hands-on training for engineering teams (claudeworkshop.com, claudeimplementation.com)", "Cohort training plus a proctored assessment"],
        ["Format", "Onsite, virtual or offsite. claudeimplementation.com lists a 2-day bootcamp for up to 12 developers", "Instructor-led cohort plus async modules"],
        ["Duration", "A day or two; claudeimplementation.com lists a 2-day bootcamp", "Typically a 2 to 4 week cohort"],
        ["Ends with", "Not stated on the pages we checked", "A live repository task reviewed by a human assessor"],
        ["Credential", "Not stated on the pages we checked", "Credential with a verifiable ID"],
        ["Price", "Not published on the pages we checked", "From $599 per engineer, bookable online"],
        ["Best when", "You want a fast, intensive team session", "You need proof of what each engineer can do"],
      ],
    },
    sections: [
      {
        heading: "What workshops do well",
        paragraphs: [
          "claudeworkshop.com describes its trainers as official Claude Code ambassadors running hands-on workshops for engineering teams, built around a Delegate, Review, Own framework, and delivered onsite, virtually or offsite. claudeimplementation.com lists a two-day Claude Code developer bootcamp, with a cap of 12 developers, plus other Claude programmes. A short, focused session is often the quickest way to change habits across a team, and a small group size means more personal attention.",
        ],
      },
      {
        heading: "What a workshop doesn't tell you",
        paragraphs: [
          "From the pages we checked, the workshops don't describe a closing assessment or credential. That's fine if the goal is training. It leaves open the question many engineering leaders actually have: weeks later, who can reliably review an agent's diff and keep it inside the task's scope? Attendance doesn't answer that.",
        ],
      },
      {
        heading: "What our track adds, and what it costs you",
        paragraphs: [
          "Our assessment puts each engineer in a live repository, watched by an assessor, and issues a credential with a verifiable ID. The trade-off is time and process: it's a cohort programme with a formal assessment, not a one-off session, and failing is possible by design.",
          "A practical approach for some teams is to run a workshop first and then use an assessment on the people who'll work in sensitive repositories.",
        ],
      },
    ],
    bestFor: [
      { who: "A workshop fits if", points: ["You want a fast, intensive session", "Training is the goal, not a credential", "Your team is small enough for a 10 to 12 person bootcamp"] },
      { who: "Our track fits if", points: ["You need evidence per engineer", "You'll show the result to clients, HR or auditors", "Engineers will work in production repositories"] },
    ],
    faq: [
      {
        question: "Do Claude Code workshops include an assessment?",
        answer:
          "The pages we checked for claudeworkshop.com and claudeimplementation.com don't describe one for their Claude Code sessions. Ask each provider directly, since details may be available on a sales call.",
      },
      {
        question: "How much do Claude Code workshops cost?",
        answer:
          "The provider pages we checked don't publish prices, so we don't quote any here. Request quotes from each provider and compare them with ours.",
      },
      {
        question: "Can we do a workshop and then certify?",
        answer:
          "Yes. A workshop can raise baseline skills, and an independent assessment can then verify who is ready to work in your repositories.",
      },
    ],
    related: [
      { to: "/compare/claude-code-certification-alternatives", label: "All Claude Code certification alternatives" },
      { to: "/certifications/claude-code", label: "Assessed Claude Code certification for teams" },
      { to: "/blog/should-companies-certify-claude-code-teams", label: "Should companies certify their Claude Code teams?" },
    ],
    sources: [CLAUDE_WORKSHOP, CLAUDE_IMPLEMENTATION],
  },
  {
    slug: "claude-code-certificates-vs-proctored-assessment",
    metaTitle: "Claude Code Certificate: What It Proves (and What It Can't)",
    metaDescription:
      "Coursera and Udemy Claude Code certificates prove you finished a course. Here's what an employer can and can't read from one, and what to add.",
    kicker: "Compare · Certificates vs assessment",
    h1: "Claude Code course certificates vs a proctored assessment.",
    tldr:
      "Online course certificates, such as Coursera's Vanderbilt Claude Code course, show you finished a course, sometimes with graded assignments. A proctored assessment shows what you can do under observation. Course certificates are cheaper and open to everyone. If someone else needs to rely on the credential, an assessed one carries more weight.",
    table: {
      caption: "Coursera details checked on its course page on 6 October 2026. Udemy's page could not be loaded for checking.",
      headers: ["", "Course certificates (Coursera, Udemy)", "Sthuthi proctored assessment"],
      rows: [
        ["Example", "Coursera: Claude Code: Software Engineering with Generative AI Agents, from Vanderbilt University", "Sthuthi Claude Code track"],
        ["Length", "Coursera: about 5 hours, 6 modules, self-paced", "Cohort programme plus assessment"],
        ["Assessment", "Coursera: two graded assignments. Udemy courses typically issue a certificate of completion", "Proctored live repository task, human-reviewed"],
        ["Cost", "Coursera: free to enrol; certificate and a Claude Code subscription are paid", "From $599 per engineer; student batches from $99 per student"],
        ["Who it suits", "Individual learners, self-paced", "Companies and institutions certifying a group"],
        ["Verification", "Platform certificate link", "Credential ID checked with us"],
      ],
    },
    sections: [
      {
        heading: "What course certificates do well",
        paragraphs: [
          "They're inexpensive, flexible and open to anyone. Coursera's Claude Code course, taught by Vanderbilt University, runs about five hours across six modules, with two graded assignments and a shareable certificate for LinkedIn. It requires a paid Claude Code subscription to do the work. For an individual who wants structured learning and something to show, that's a reasonable choice.",
        ],
      },
      {
        heading: "Where they stop",
        paragraphs: [
          "Course certificates prove completion, and some include graded work, but we found no mention of proctoring or a live review of how someone handles a real repository. For a hiring manager or client who wants to know whether a person can safely direct an agent, that's a gap. We haven't been able to load Udemy's Claude Code certification course page to check its details, so we describe Udemy generally: its courses typically issue certificates of completion.",
        ],
      },
      {
        heading: "Where a proctored assessment is different",
        paragraphs: [
          "Our track watches the engineer do the work. They frame a scoped task, direct Claude Code through it and explain their review of the diff to a human assessor. The credential then carries an ID that someone else can ask us to verify.",
          "It costs more and takes longer, and it's sold to organisations rather than individuals. If you're a learner, start with a course. If you're an employer or institution, ask what you need to rely on.",
        ],
      },
      {
        heading: "What each credential proves",
        paragraphs: [
          "Read a credential by what was checked, not by its name. Here's what each common type does and doesn't show an employer:",
        ],
        bullets: [
          "Completion certificate (Udemy and most course platforms): the course was finished. No graded work, no proctor, no review of real work.",
          "Graded course certificate (Coursera's Vanderbilt course): assignments were submitted and graded. Not proctored, and not done in the holder's own repository.",
          "Vendor exam (Anthropic's CCDV-F): knowledge of the platform under proctored conditions. Not a hands-on task, and only open to partner organisations.",
          "Proctored task with human review (Sthuthi): the holder directed the tool through a real task while observed, and an assessor reviewed their decisions. Carries a credential ID an employer can verify with us.",
        ],
      },
    ],
    bestFor: [
      { who: "A course certificate fits if", points: ["You're an individual learner", "You want a flexible, low-cost start", "A completion record is enough"] },
      { who: "A proctored assessment fits if", points: ["Someone else must rely on the result", "You're certifying many people", "You need evidence beyond attendance"] },
    ],
    faq: [
      {
        question: "Is a Coursera or Udemy Claude Code certificate worth it?",
        answer:
          "For learning, yes: they're affordable and structured. As proof of skill to an employer or client, a completion certificate is weaker than an assessed credential, so pair it with a real project.",
      },
      {
        question: "Does Coursera's Claude Code course have a proctored exam?",
        answer:
          "The course page lists two graded assignments and a shareable certificate. We found no mention of proctoring.",
      },
      {
        question: "Can individuals buy Sthuthi's assessment?",
        answer:
          "Not at the moment. It's offered to companies and institutions in cohorts. Individuals can start with a course.",
      },
    ],
    related: [
      { to: "/compare/claude-code-certification-alternatives", label: "All Claude Code certification alternatives" },
      { to: "/compare/claude-code-courses-for-students", label: "Claude Code courses for students compared" },
      { to: "/blog/claude-code-certification-class-of-2027", label: "Will certification help the Class of 2027?" },
      { to: "/certifications/claude-code-students", label: "Claude Code Foundations for students" },
    ],
    sources: [COURSERA],
  },
  {
    slug: "claude-code-courses-for-students",
    metaTitle: "Claude Code Courses for Students: 5 Routes, Ranked by Proof",
    metaDescription:
      "Free Anthropic courses, Coursera's Vanderbilt course, the CodePath partnership, Anthropic exams or an assessed programme: 5 student routes, ranked by proof.",
    kicker: "Compare · For students",
    h1: "Claude Code courses for students, compared.",
    tldr:
      "Students have good free options to learn Claude Code, and a few ways to show what they've learned. Anthropic's free courses teach the tool. Coursera's Vanderbilt course adds graded assignments and a certificate. CodePath puts Claude Code inside partner college courses. Anthropic's exams are partner-gated. Our Foundations programme is for institutions that want an assessed credential for a whole batch.",
    table: {
      heading: "Claude Code courses compared: free, paid and assessed",
      caption: "Facts checked against each provider's own page on 6 October 2026. Proof strength is our judgment of how much a recruiter can rely on the result.",
      headers: ["Route", "What it gives a student", "Access", "Assessed?", "Proof strength"],
      rows: [
        ["Anthropic Claude Code 101 and Claude Code in Action", "Learn the tool, workflows, CLAUDE.md, subagents, skills, MCP and hooks", "Free, open to anyone", "Course quiz, no proctor", "Low: shows learning, not skill"],
        ["Coursera, Vanderbilt University", "About 5 hours, shareable certificate", "Free to enrol; certificate is paid; needs a paid Claude Code subscription", "Two graded assignments", "Low to medium: graded work, no proctor"],
        ["Anthropic and CodePath", "Claude Code used in AI engineering courses, including open-source work", "Through CodePath courses at partner colleges", "Coursework; Howard University offers credit", "Medium: academic coursework and credit"],
        ["Anthropic CCDV-F exam", "Official developer credential", "Claude Partner Network organisations only", "Proctored exam", "High, but rarely open to students"],
        ["Sthuthi Foundations programme", "Foundations-level Claude Code skills and an assessed credential", "Through colleges and universities, in batches", "Lighter, scenario-based assessed task", "Medium to high: assessed task, verifiable ID"],
      ],
    },
    sections: [
      {
        heading: "Start with what's free",
        paragraphs: [
          "Anthropic's Claude Code 101 course covers what Claude Code is, how it works, installing it, the explore-plan-code-commit workflow, context management, code review, CLAUDE.md, subagents, skills, MCP and hooks, ending with a quiz. It's free and assumes basic comfort with a code editor and the command line. Claude Code in Action, also free, suits students who already use the tool and want longer, more automated workflows.",
        ],
      },
      {
        heading: "Courses that add a certificate or credit",
        paragraphs: [
          "Coursera's Claude Code course from Vanderbilt University takes about five hours, includes two graded assignments and offers a shareable certificate. The work needs a paid Claude Code subscription. The Anthropic and CodePath partnership brings Claude Code into AI engineering courses for more than 20,000 students at community colleges, state schools and HBCUs, and Howard University offers a redesigned course for academic credit. Those routes depend on whether a student's college takes part.",
        ],
      },
      {
        heading: "Anthropic's exams",
        paragraphs: [
          "Anthropic's CCDV-F exam is official, but registration is open to organisations in the Claude Partner Network, so a student can't simply book it. If their college or employer is a partner, it's worth asking.",
        ],
      },
      {
        heading: "Where Sthuthi's student programme fits",
        paragraphs: [
          "Our Foundations programme is sold to colleges and universities for a batch of students. It teaches entry-level task framing, diff review and guardrails, and ends in a lighter, scenario-based assessed task so a whole batch can go through it. The result is an independent credential with a verifiable ID. It's not an Anthropic credential, it doesn't guarantee a job, and our cohorts so far have been with companies, so we're looking for first institutions to run a pilot batch with.",
        ],
      },
    ],
    bestFor: [
      { who: "An individual student", points: ["Anthropic's free courses", "Coursera if they want a certificate"] },
      { who: "A student at a CodePath partner college", points: ["CodePath's Claude Code-based courses"] },
      { who: "A placement cell or department", points: ["An assessed batch programme such as ours, ideally alongside a real project"] },
    ],
    faq: [
      {
        question: "What is the best way for a student to learn Claude Code for free?",
        answer:
          "Anthropic's Claude Code 101 and Claude Code in Action courses are free and open to anyone with a Skilljar account. Pair them with a small real project.",
      },
      {
        question: "Will a Claude Code certificate help a student get hired?",
        answer:
          "It can help them stand out as evidence of work they can explain, but no published data shows how much any Claude Code credential changes hiring outcomes. Projects and fundamentals matter more.",
      },
      {
        question: "Can a student take Anthropic's Claude exam?",
        answer:
          "Not directly at the moment. The exams are open to organisations in the Claude Partner Network.",
      },
    ],
    related: [
      { to: "/certifications/claude-code-students", label: "Claude Code for students and colleges" },
      { to: "/blog/claude-code-certification-class-of-2027", label: "Will certification help the Class of 2027?" },
      { to: "/compare/claude-code-certification-alternatives", label: "All Claude Code certification alternatives" },
    ],
    sources: [ANTHROPIC_FREE, ANTHROPIC_IN_ACTION, COURSERA, CODEPATH, PEARSON],
  },
]

export const COMPARE_SLUGS = COMPARE_PAGES.map((p) => p.slug)

export function getComparePage(slug: string | undefined) {
  return COMPARE_PAGES.find((p) => p.slug === slug)
}
