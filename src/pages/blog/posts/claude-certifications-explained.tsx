import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

const link = "text-brand-orange underline underline-offset-4"
const PEARSON = "https://www.pearsonvue.com/us/en/anthropic.html"
const CPN = "https://www.anthropic.com/news/claude-partner-network"
const CCDV_GUIDE =
  "https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6nizmqk8tpzpfjvt6qmmav7rh%2Fpublic%2F1783542875%2FClaude+Certified+Developer+%E2%80%93+Foundations+Exam+Guide.pdf"
const CCARP_GUIDE =
  "https://everpath-course-content.s3-accelerate.amazonaws.com/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1783542810/Claude+Certified+Architect+%E2%80%93+Professional+Exam+Guide.pdf"

type Exam = {
  name: string
  code: string
  forWho: string
  items: string
  fee: string
  source: string
}

const EXAMS: Exam[] = [
  {
    name: "Claude Certified Associate – Foundations",
    code: "CCAO-F",
    forWho: "Non-developer roles using Claude at work: operations, consulting, project management and similar",
    items: "60 items, 120 minutes",
    fee: "$99",
    source: "Reported by prep providers citing Anthropic's exam guide",
  },
  {
    name: "Claude Certified Developer – Foundations",
    code: "CCDV-F",
    forWho: "Engineers building applications, agents and workflows on Claude",
    items: "53 items, 120 minutes",
    fee: "$125",
    source: "Anthropic's exam guide, v1.0, July 2026",
  },
  {
    name: "Claude Certified Architect – Foundations",
    code: "CCAR-F",
    forWho: "Solution architects designing production applications with Claude",
    items: "60 scenario-based items, 120 minutes",
    fee: "$125",
    source: "Domains from Anthropic's exam guide; items and fee reported by prep providers",
  },
  {
    name: "Claude Certified Architect – Professional",
    code: "CCAR-P",
    forWho: "Mid- to senior-level architects who own production Claude systems end to end",
    items: "63 items, 120 minutes",
    fee: "$175",
    source: "Anthropic's exam guide, v1.0, July 2026",
  },
]

const ROLES: [string, string][] = [
  ["You don't write code, but you use or advise on Claude at work", "Start with the Associate exam (CCAO-F)."],
  ["You build applications or agents on the Claude API", "Take the Developer exam (CCDV-F)."],
  ["You design Claude systems for clients or other teams", "Take Architect – Foundations (CCAR-F), then Professional (CCAR-P) once you have 3+ years in systems architecture."],
  ["You need to show your engineers can use Claude Code in your repositories", "None of the four tests that directly. Look at a repository-based assessment instead (see below)."],
]

export function ClaudeCertificationsExplainedPost() {
  return (
    <>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        Last verified: 9 October 2026
      </p>
      <p>
        <strong>What certifications does Anthropic offer?</strong> Four proctored exams, all delivered by Pearson VUE
        and booked through Anthropic's partner channel: the Associate (CCAO-F), the Developer (CCDV-F), the Architect –
        Foundations (CCAR-F) and the Architect – Professional (CCAR-P). They cost $99 to $175 per attempt, last 12
        months, and are open only to people at organisations in the Claude Partner Network.
      </p>
      <p>
        Third-party pages disagree on names and fees, so this guide sticks to Anthropic's own exam guides and Pearson
        VUE's listing wherever possible, and says so where a figure comes from someone else. You'll also see the
        Architect exam called "CCA-F" online. Pearson VUE lists it as <strong>CCAR-F</strong>.
      </p>

      <h2>Every Anthropic Claude exam at a glance</h2>
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              <th className="py-2 pr-4">Exam</th>
              <th className="py-2 pr-4">Code</th>
              <th className="py-2 pr-4">Built for</th>
              <th className="py-2 pr-4">Format</th>
              <th className="py-2">Fee</th>
            </tr>
          </thead>
          <tbody>
            {EXAMS.map((e) => (
              <tr key={e.code} className="border-b border-border align-top">
                <td className="py-2.5 pr-4 font-medium">{e.name}</td>
                <td className="py-2.5 pr-4 font-mono text-[13px]">{e.code}</td>
                <td className="py-2.5 pr-4">{e.forWho}</td>
                <td className="py-2.5 pr-4">{e.items}</td>
                <td className="py-2.5">{e.fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[13px] text-muted-foreground">
        All four: proctored online (OnVUE) or at a Pearson test centre, pass mark a scaled 720 on a 100–1,000 scale,
        valid for 12 months. Sources by exam:{" "}
        {EXAMS.map((e, i) => (
          <span key={e.code}>
            {e.code}: {e.source}
            {i < EXAMS.length - 1 ? "; " : "."}
          </span>
        ))}
      </p>

      <h2>Which Claude certification should I take first?</h2>
      <p>Pick by the job you do, not by which exam sounds most senior:</p>
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[14px]">
          <tbody>
            {ROLES.map(([who, pick]) => (
              <tr key={who} className="border-b border-border align-top">
                <td className="py-2.5 pr-4">{who}</td>
                <td className="py-2.5 font-medium">{pick}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <BlogImage imageKey="claude-certifications-explained/01-role-fit" />

      <h2>The four exams in more detail</h2>
      <h3 className="mt-6 font-heading text-lg font-bold">Claude Certified Associate – Foundations (CCAO-F)</h3>
      <p>
        The entry point, and the only one aimed at people who don't build software. Prep providers describe its domains
        as prompting and task execution, evaluating and validating output, product and model selection, workflow
        integration, configuration and knowledge management, governance and responsible use, and troubleshooting.
        It's the cheapest of the four at $99.
      </p>
      <h3 className="mt-6 font-heading text-lg font-bold">Claude Certified Developer – Foundations (CCDV-F)</h3>
      <p>
        For engineers who build on the Claude API. According to{" "}
        <a href={CCDV_GUIDE} target="_blank" rel="noreferrer" className={link}>
          Anthropic's exam guide
        </a>
        , it has 53 items across eight weighted domains, led by Applications and Integration at 33.1%. Only 3.1% is
        about Claude Code specifically. Recommended experience is one to five years of software engineering and six
        months with Claude or a comparable LLM. Our{" "}
        <Link to="/blog/claude-certified-developer-foundations" className={link}>
          full CCDV-F guide
        </Link>{" "}
        covers the domains, prep and what it doesn't test.
      </p>
      <h3 className="mt-6 font-heading text-lg font-bold">Claude Certified Architect – Foundations (CCAR-F)</h3>
      <p>
        The original exam, launched with the Claude Partner Network in March 2026. Anthropic's guide describes five
        domains: agentic architecture and orchestration (27%), Claude Code configuration and workflows (20%), prompt
        engineering and structured output (20%), tool design and MCP integration (18%), and context management and
        reliability (15%). Questions are grouped into realistic scenarios, four drawn at random from a bank of six.
        See our{" "}
        <Link to="/blog/claude-certified-architect" className={link}>
          Claude Certified Architect guide
        </Link>{" "}
        for whether it's worth it.
      </p>
      <h3 className="mt-6 font-heading text-lg font-bold">Claude Certified Architect – Professional (CCAR-P)</h3>
      <p>
        The advanced track. Anthropic's{" "}
        <a href={CCARP_GUIDE} target="_blank" rel="noreferrer" className={link}>
          Professional exam guide
        </a>{" "}
        lists 63 items across seven domains, led by Integration (19%) and Solution Design and Architecture (17%), with
        separate domains for governance and risk and for stakeholder communication. It recommends 3+ years in systems
        architecture or platform engineering and 6+ months with Claude or comparable LLM systems in production, but
        there are no mandatory prerequisites.
      </p>

      <h2>Anthropic certification cost and who's allowed to sit it</h2>
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              <th className="py-2 pr-4">Exam</th>
              <th className="py-2 pr-4">Fee per attempt</th>
              <th className="py-2">Who can register</th>
            </tr>
          </thead>
          <tbody>
            {EXAMS.map((e) => (
              <tr key={e.code} className="border-b border-border">
                <td className="py-2.5 pr-4 font-mono text-[13px]">{e.code}</td>
                <td className="py-2.5 pr-4">{e.fee}</td>
                <td className="py-2.5">People at Claude Partner Network organisations</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Discounts:</strong> Anthropic's guides say the price at checkout reflects any discount for your
          partner tier. Anthropic doesn't publish the tier discounts.
        </li>
        <li>
          <strong>Retakes:</strong> according to{" "}
          <a href={PEARSON} target="_blank" rel="noreferrer" className={link}>
            Pearson VUE
          </a>
          , up to four attempts per exam in a rolling 12 months, with waits of 14, 30 and 90 days after the first,
          second and third failed attempts. Every retake costs the full fee.
        </li>
        <li>
          <strong>Missed appointments:</strong> late cancellations and no-shows forfeit the fee.
        </li>
        <li>
          <strong>Renewal:</strong> credentials last 12 months. Anthropic's guides describe a free, non-proctored
          renewal assessment if you renew on time; a lapsed credential means sitting the full exam again.
        </li>
        <li>
          <strong>India and other countries:</strong> Anthropic lists fees in US dollars. Check the price at checkout
          for your location.
        </li>
      </ul>

      <h2>Can anyone take the Claude exams?</h2>
      <p>
        No. Pearson VUE's Anthropic page says certification "is open to organizations in the Claude Partner Network",
        with registration through the Anthropic Partner Academy. Joining is free: Anthropic's{" "}
        <a href={CPN} target="_blank" rel="noreferrer" className={link}>
          launch announcement
        </a>{" "}
        says any organisation "bringing Claude to market" can apply. That covers consultancies, systems integrators and
        agencies. A company using Claude Code on its own products usually isn't the intended member, which is why most
        engineering teams can't book these exams today.
      </p>

      <h2>Are Claude certifications worth it?</h2>
      <p>
        For partners, yes: they're the official credentials, they count towards Anthropic's partner programme, and the
        Architect exams in particular test real design judgment through scenarios. For an individual engineer outside
        the network, the question is moot because you can't book them.
      </p>
      <p>
        For a company that wants proof its own engineers use Claude Code well, they answer a different question.
        They're knowledge exams about the Claude platform. None of them watches someone direct Claude Code in your
        repository and review the diff it produces. If that's what you need, look at an{" "}
        <Link to="/certifications/claude-code" className={link}>
          independent Claude Code certification
        </Link>{" "}
        built around a proctored repository task, or read{" "}
        <Link to="/blog/claude-code-certification" className={link}>
          is there a Claude Code certification?
        </Link>{" "}
        for the wider picture.
      </p>

      <BlogImage imageKey="claude-certifications-explained/02-exam-and-work-sample" />

      <p className="mt-8 text-[13px] text-muted-foreground">
        Sources:{" "}
        <a href={PEARSON} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Pearson VUE, Anthropic Claude Certification Program
        </a>
        ;{" "}
        <a href={CCDV_GUIDE} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          CCDV-F exam guide
        </a>
        ;{" "}
        <a href={CCARP_GUIDE} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          CCAR-P exam guide
        </a>
        ;{" "}
        <a href={CPN} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Anthropic, Claude Partner Network announcement
        </a>
        . CCAO-F details and CCAR-F fee and item count are as reported by exam-prep providers citing Anthropic's
        guides. Last verified 9 October 2026.
      </p>
    </>
  )
}
