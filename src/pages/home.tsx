import { Seo, SITE_URL } from "@/lib/seo"
import { CEO, INSTAGRAM_URL } from "@/lib/social"
import { Hero } from "@/components/site/hero"
import { HowItWorks } from "@/components/site/how-it-works"
import { Programs } from "@/components/site/programs"
import { ClaudeCodePaths } from "@/components/site/claude-code-paths"
import { ClientsSection } from "@/components/site/clients-section"
import { ClientTestimonials } from "@/components/site/client-testimonials"
import { CertificateShowcase } from "@/components/site/certificate-showcase"
import { CustomCertification } from "@/components/site/custom-certification"
import { LatestFromBlog } from "@/components/site/latest-from-blog"
import { ClosingCta } from "@/components/site/closing-cta"

export function HomePage() {
  return (
    <>
      <Seo
        title="AI Tool Certification for Engineering Teams | Sthuthi Technologies"
        description="Train your engineers on the AI tools they already have open, then prove it: a proctored in-tool task, human review and a credential ID anyone can verify."
        path="/"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: "Sthuthi Technologies",
            alternateName: ["Sthuthi Tech", "sthuthi-tech.com"],
            url: SITE_URL,
            logo: `${SITE_URL}/brand/logo-mark-round.png`,
            description:
              "Training and independent, proctored certification for AI coding and productivity tools such as Claude Code, Codex, GitHub Copilot, Gemini and Cursor, for engineering teams and students.",
            knowsAbout: ["Claude Code certification", "AI coding tool training", "AI tool proficiency assessment"],
            sameAs: [INSTAGRAM_URL],
            founder: {
              "@type": "Person",
              "@id": `${SITE_URL}/about#shalini-tomar`,
              name: CEO.name,
              jobTitle: CEO.title,
              sameAs: [CEO.linkedin],
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: "Sthuthi Technologies",
            url: SITE_URL,
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
        ]}
      />
      <Hero />
      <ClientsSection />
      <HowItWorks />
      <Programs />
      <ClaudeCodePaths />
      <ClientTestimonials />
      <CertificateShowcase />
      <CustomCertification />
      <LatestFromBlog />
      <ClosingCta
        title="Tell us which tool your team needs to be tested on."
        description="A 20-minute call is enough for us to tell you whether a published track fits, or if this needs a custom one."
      />
    </>
  )
}
