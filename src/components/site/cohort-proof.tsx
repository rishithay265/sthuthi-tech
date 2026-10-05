import { Link } from "react-router-dom"
import { CLIENTS } from "@/lib/site-data"
import { LogoTile } from "@/components/site/logo-tile"
import { Reveal } from "@/components/site/reveal"

// Sum of people trained across the four client cohorts (17 + 32 + 129 + 227).
// Headcounts are published as a total only, never per client.
const TRAINED_TOTAL = 405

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
              people trained across {CLIENTS.length} organisations, including one client that came back for a
              second batch.{" "}
              <Link to="/clients" className="font-semibold text-foreground underline underline-offset-4">
                See the clients
              </Link>{" "}
              or{" "}
              <Link to="/case-studies/the-payzon" className="font-semibold text-foreground underline underline-offset-4">
                read the Payzon case study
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
