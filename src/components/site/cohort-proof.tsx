import { Link } from "react-router-dom"
import { CLIENTS } from "@/lib/site-data"
import { CASE_STUDIES } from "@/lib/case-studies"
import { LogoTile } from "@/components/site/logo-tile"
import { Reveal } from "@/components/site/reveal"

const TRAINED_TOTAL = CASE_STUDIES.reduce((total, study) =>
  total + study.batches.reduce((count, batch) => count + batch.people, 0), 0)

export function CohortProof() {
  return (
    <section className="border-b border-border py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="grid items-center gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="font-heading text-5xl font-extrabold tracking-tight text-brand-orange">
              {TRAINED_TOTAL}
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
              employees certified on Claude Code across {CLIENTS.length} organisations, including one client that came back for a
              second batch.{" "}
              <Link to="/clients" className="font-semibold text-foreground underline underline-offset-4">
                See the clients
              </Link>{" "}
              or{" "}
              <Link to="/case-studies" className="font-semibold text-foreground underline underline-offset-4">
                read the case studies
              </Link>
              .
            </p>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-4">
            {CLIENTS.map((client) => (
              <LogoTile
                key={client.name}
                src={`/clients/${client.file}`}
                alt={client.name}
                fallback={client.name}
                className="h-24 w-full border-0"
                imgClassName="h-3/5 w-3/5"
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
