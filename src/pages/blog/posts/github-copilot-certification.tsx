import { Link } from "react-router-dom"
import { BlogImage } from "@/components/site/blog-image"

const GH300 = "https://learn.microsoft.com/en-us/credentials/certifications/github-copilot/"

export function GitHubCopilotCertificationPost() {
  return (
    <>
      <p>
        Yes. GitHub's official Copilot certification is the{" "}
        <a href={GH300} target="_blank" rel="noreferrer" className="text-brand-orange underline underline-offset-4">
          GitHub Copilot exam, GH-300
        </a>
        , run through Microsoft Learn and open to anyone. It's a proctored, intermediate-level exam that checks
        what you know about Copilot's features, responsible use and privacy settings. It doesn't check whether
        someone makes good calls on Copilot's suggestions in a real codebase, which is what most engineering
        leads actually want to know.
      </p>

      <div className="my-8 border border-border bg-card p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-orange">GH-300 in one paragraph</p>
        <p className="mt-2 text-[15px] leading-relaxed">
          GH-300 is GitHub's Copilot certification exam. It is intermediate level, proctored, scheduled through
          Pearson VUE on Microsoft Learn, and gives you 100 minutes. Microsoft prices it by the country where you
          sit it. The credential is valid for two years.
        </p>
      </div>

      <h2>What GH-300 covers</h2>
      <p>
        According to{" "}
        <a href={GH300} target="_blank" rel="noreferrer" className="text-brand-orange underline underline-offset-4">
          Microsoft Learn's certification page
        </a>{" "}
        the exam is aimed at developers, DevOps engineers, app makers and technology
        managers who already know GitHub and at least one programming language. It assesses these areas:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Using GitHub Copilot responsibly</li>
        <li>Using Copilot's features, across the different Copilot plans</li>
        <li>Understanding Copilot's data handling and architecture</li>
        <li>Prompt engineering and context crafting</li>
        <li>Improving developer productivity with Copilot</li>
        <li>Configuring privacy, content exclusions and safeguards</li>
      </ul>

      <h2>Format, cost and validity</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Format:</strong> a proctored exam with 100 minutes on the clock. Microsoft notes it may include
          interactive components, and offers a free practice assessment and an exam sandbox so you can see the
          question styles first.
        </li>
        <li>
          <strong>Cost:</strong> Microsoft sets the price by the country or region where the exam is proctored, so
          check the Learn page for yours before you budget.
        </li>
        <li>
          <strong>Validity:</strong> GitHub certifications are valid for two years. GitHub says it is moving to
          Microsoft's recertification process, so renewing won't mean retaking the full exam.
        </li>
        <li>
          <strong>Languages:</strong> English, Spanish, Portuguese (Brazil), Korean and Japanese.
        </li>
        <li>
          <strong>Retakes:</strong> you can retake 24 hours after a first failed attempt; later retakes have longer
          waits.
        </li>
      </ul>

      <h2>How to prepare</h2>
      <p>
        Start with Microsoft's own material: the GH-300 study guide linked from the certification page, the
        GitHub Copilot Fundamentals learning paths on Microsoft Learn, and the free practice assessment. Then spend
        real time with Copilot in the editor on your own projects. The exam rewards knowing where settings live
        and what each plan includes, so hands-on use matters more than reading.
      </p>

      <h2>What GH-300 can't show you</h2>
      <BlogImage imageKey="github-copilot-certification/03-contextual-rubric" />
      <p>
        GH-300 is a knowledge exam. Passing it tells you someone knows how Copilot works and how it should be
        configured. It can't tell you what happens when that person gets a plausible-looking suggestion in your
        codebase: do they take it as-is, edit it, or reject it, and can they explain why?
      </p>
      <p>
        That judgment is where AI-assisted code goes wrong. A suggestion can compile, pass a quick glance and still
        miss your conventions, skip an edge case or pull in something it shouldn't. Checking that habit means
        watching real decisions on real code, reviewed by someone who knows what good looks like for your team.
      </p>
      <blockquote>
        GH-300 checks what someone knows about Copilot. A team needs to know what they do with it.
      </blockquote>

      <h2>Microsoft 365 Copilot vs GitHub Copilot certifications: don't mix them up</h2>
      <BlogImage imageKey="github-copilot-certification/01-open-credential-paths" />
      <p>
        "Copilot" covers two different products. <strong>GitHub Copilot</strong> is the coding assistant in your
        editor, and GH-300 is its certification. <strong>Microsoft 365 Copilot</strong> works inside Word, Outlook,
        Excel and Teams, and has separate credentials:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <a
            href="https://learn.microsoft.com/en-us/credentials/certifications/copilot-and-agent-administration-fundamentals/"
            target="_blank"
            rel="noreferrer"
            className="text-brand-orange underline underline-offset-4"
          >
            Microsoft 365 Certified: Copilot and Agent Administration Fundamentals (AB-900)
          </a>
          , a 45-minute proctored exam for IT admins who support, secure and govern Copilot in Microsoft 365.
        </li>
        <li>
          <a
            href="https://learn.microsoft.com/en-us/credentials/applied-skills/streamline-business-workflows-with-ai-chat/"
            target="_blank"
            rel="noreferrer"
            className="text-brand-orange underline underline-offset-4"
          >
            Microsoft Applied Skills: Streamline business workflows with AI chat
          </a>
          , a lab-based assessment of Microsoft 365 Copilot in Word, PowerPoint, Outlook and Excel.
        </li>
      </ul>
      <p>
        The rule of thumb: if the people you're certifying write code, you want GitHub Copilot and GH-300. If they
        work in documents, email and spreadsheets, you want the Microsoft 365 credentials, and AB-900 only if
        they administer it.
      </p>

      <h2>Is GitHub Copilot certification worth it?</h2>
      <p>
        For an individual developer, GH-300 is a reasonable, low-friction credential: it's public, proctored and
        recognised. For a company standardising how a team uses Copilot, it answers only half the question. It's
        the same gap we found looking at{" "}
        <Link to="/blog/claude-code-certification" className="text-brand-orange underline underline-offset-4">
          Anthropic's Claude certification program
        </Link>
        : vendor exams check knowledge of the tool, not judgment on your work.
      </p>

      <h2>The team route</h2>
      <p>
        If you need proof that specific engineers use Copilot well on your code, the assessment has to happen on
        your code. That's the model behind our{" "}
        <Link to="/certifications/github-copilot" className="text-brand-orange underline underline-offset-4">
          GitHub Copilot training for teams
        </Link>
        : self-paced modules, a live clinic, and a scenario review where each engineer walks an assessor through
        five real suggestions and justifies each call. If Copilot isn't the tool in question, see the{" "}
        <Link to="/certifications" className="text-brand-orange underline underline-offset-4">
          full list of published tracks
        </Link>
        , or{" "}
        <Link to="/contact" className="text-brand-orange underline underline-offset-4">
          talk to a program lead
        </Link>
        .
      </p>
    </>
  )
}
