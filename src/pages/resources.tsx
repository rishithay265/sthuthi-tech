import { Link } from "react-router-dom"
import { ArrowRight, DownloadSimple, InstagramLogo } from "@phosphor-icons/react"
import { Seo, SITE_URL } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { Reveal } from "@/components/site/reveal"
import { ClosingCta } from "@/components/site/closing-cta"
import { trackEvent } from "@/lib/analytics"
import { RESOURCES, type ResourceItem } from "@/lib/resources-data"
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/social"

const GROUPS: { title: string; audience: ResourceItem["audience"][] }[] = [
  { title: "For engineering teams", audience: ["Teams", "Everyone"] },
  { title: "For students and colleges", audience: ["Students and colleges"] },
]

function ResourceCard({ item, delay }: { item: ResourceItem; delay: number }) {
  return (
    <Reveal delayMs={delay}>
      <div className="flex h-full flex-col border border-border bg-card p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-orange">{item.format}</p>
        <h3 className="mt-2 font-heading text-lg font-bold tracking-tight">{item.title}</h3>
        <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted-foreground">{item.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a
            href={item.file}
            download
            onClick={() => trackEvent("resource_download", { resource: item.slug })}
            className="inline-flex items-center gap-1.5 bg-brand-orange px-4 py-2 text-[13px] font-semibold text-brand-orange-ink hover:bg-brand-orange/90"
          >
            <DownloadSimple weight="bold" className="size-4" />
            Download
          </a>
          {item.related && (
            <Link to={item.related.to} className="inline-flex items-center gap-1 text-[13px] font-semibold text-foreground underline underline-offset-4">
              {item.related.label}
              <ArrowRight weight="bold" className="size-3.5" />
            </Link>
          )}
        </div>
      </div>
    </Reveal>
  )
}

export function ResourcesPage() {
  return (
    <>
      <Seo
        title="Free Claude Code Resources: Checklists, Playbook, Templates"
        description="Free downloads from Sthuthi Technologies: a Claude Code review checklist, a 90-day rollout playbook, an impact scorecard, case studies, and guides for students and placement cells."
        path="/resources"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Free Claude Code resources",
            url: `${SITE_URL}/resources`,
            hasPart: RESOURCES.map((r) => ({
              "@type": "DigitalDocument",
              name: r.title,
              description: r.description,
              url: `${SITE_URL}${r.file}`,
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE_URL}/resources` },
            ],
          },
        ]}
      />
      <PageHeader
        kicker="Free resources"
        title="Checklists, playbooks and templates you can use today."
        description="Every resource is free to download and share. Each one cites its sources, so you can check the facts before you rely on them."
      />

      {GROUPS.map((group) => (
        <section key={group.title} className="border-b border-border py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">{group.title}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {RESOURCES.filter((r) => group.audience.includes(r.audience)).map((item, i) => (
                <ResourceCard key={item.slug} item={item} delay={i * 60} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="border-b border-border py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            New resources are announced on Instagram first.
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-brand-orange"
          >
            <InstagramLogo weight="bold" className="size-4" />
            Follow {INSTAGRAM_HANDLE}
          </a>
        </div>
      </section>

      <ClosingCta
        title="Want help applying these with your team?"
        description="Tell us what you're rolling out and to how many people. We'll scope a pilot on one call."
        buttonLabel="Talk to a program lead"
        to="/contact?reason=book-track&track=Claude%20Code"
      />
    </>
  )
}
