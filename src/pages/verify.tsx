import { useEffect, useState, type FormEvent } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { CheckCircle, Prohibit, ShieldWarning, WarningCircle } from "@phosphor-icons/react"
import { Seo } from "@/lib/seo"
import { PageHeader } from "@/components/site/page-header"
import { LogoTile } from "@/components/site/logo-tile"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  CREDENTIAL_ID_PATTERN,
  CREDENTIAL_TRACKS,
  VERIFICATION_CODE_PATTERN,
  credentialLookupKey,
  credentialState,
  formatCredentialDate,
  normaliseCode,
  normaliseId,
  type CredentialRecord,
} from "@/lib/credentials"

type Result =
  | { kind: "idle" }
  | { kind: "checking" }
  | { kind: "invalid-input"; message: string }
  | { kind: "not-found"; id: string }
  | { kind: "error" }
  | { kind: "found"; record: CredentialRecord }

const STATE_STYLE = {
  valid: { label: "Valid credential", icon: CheckCircle, tone: "border-green-700 text-green-800 dark:border-green-500 dark:text-green-400" },
  expired: { label: "Expired credential", icon: WarningCircle, tone: "border-amber-600 text-amber-700 dark:text-amber-400" },
  revoked: { label: "Revoked credential", icon: Prohibit, tone: "border-red-700 text-red-700 dark:text-red-400" },
} as const

export function VerifyPage() {
  const [params, setParams] = useSearchParams()
  const [id, setId] = useState(params.get("id") ?? "")
  const [code, setCode] = useState(params.get("code") ?? "")
  const [result, setResult] = useState<Result>({ kind: "idle" })

  async function check(rawId: string, rawCode: string) {
    const cleanId = normaliseId(rawId)
    const cleanCode = normaliseCode(rawCode)
    if (!CREDENTIAL_ID_PATTERN.test(cleanId)) {
      setResult({ kind: "invalid-input", message: "Enter the credential ID exactly as printed, for example ST-CC-2026-00001." })
      return
    }
    if (!VERIFICATION_CODE_PATTERN.test(cleanCode)) {
      setResult({ kind: "invalid-input", message: "Enter the 8-character verification code printed next to the credential ID, for example K7QM-4TXR." })
      return
    }
    setResult({ kind: "checking" })
    try {
      const key = await credentialLookupKey(cleanId, cleanCode)
      const res = await fetch(`/credentials/${key}.json`, { cache: "no-store" })
      if (res.status === 404) return setResult({ kind: "not-found", id: cleanId })
      if (!res.ok) return setResult({ kind: "error" })
      const record = (await res.json()) as CredentialRecord
      if (record.id !== cleanId) return setResult({ kind: "not-found", id: cleanId })
      setResult({ kind: "found", record })
    } catch {
      setResult({ kind: "error" })
    }
  }

  useEffect(() => {
    const qId = params.get("id")
    const qCode = params.get("code")
    if (qId && qCode) void check(qId, qCode)
    // Only on first load: the QR code pre-fills both values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    setParams({ id: normaliseId(id), code: normaliseCode(code) }, { replace: true })
    void check(id, code)
  }

  return (
    <>
      <Seo
        title="Verify a Sthuthi Credential"
        description="Check whether a Sthuthi Technologies credential is genuine, current and issued to the named person, using the credential ID and verification code on the certificate."
        path="/verify"
        noIndex
      />
      <PageHeader
        kicker="Credential verification"
        title="Verify a Sthuthi credential."
        description="Scan the QR code on the certificate, or enter the credential ID and verification code printed on it. You'll see who it was issued to, what it certifies and whether it's still valid."
      />

      <section className="border-b border-border py-14 sm:py-16">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
            <div className="flex flex-col gap-2">
              <Label htmlFor="credential-id">Credential ID</Label>
              <Input
                id="credential-id"
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="ST-CC-2026-00001"
                autoComplete="off"
                spellCheck={false}
                className="font-mono uppercase"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="verification-code">Verification code</Label>
              <Input
                id="verification-code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="K7QM-4TXR"
                autoComplete="off"
                spellCheck={false}
                className="font-mono uppercase"
              />
            </div>
            <Button
              type="submit"
              disabled={result.kind === "checking"}
              className="h-11 bg-brand-orange text-[13px] font-semibold text-brand-orange-ink hover:bg-brand-orange/90"
            >
              {result.kind === "checking" ? "Checking…" : "Verify credential"}
            </Button>
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              Both values are printed on the certificate next to the QR code. Can't verify a credential you were
              given?{" "}
              <Link to="/contact?reason=verify-credential" className="text-brand-orange underline underline-offset-4">
                Contact us
              </Link>
              .
            </p>
          </form>

          <div aria-live="polite">
            <ResultPanel result={result} />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-[14px] leading-relaxed text-muted-foreground">
          <h2 className="font-heading text-lg font-bold tracking-tight text-foreground">About Sthuthi credentials</h2>
          <p className="mt-3">
            Sthuthi credentials are issued after a proctored, task-based assessment inside the real tool, reviewed by a
            human assessor. Each one is tied to the named individual, is non-transferable and is valid for 15 months
            from the date of issue.
          </p>
          <p className="mt-3">
            They are independent credentials issued by Sthuthi Technologies. They are not issued, sponsored or
            endorsed by Anthropic, OpenAI or any other tool vendor.
          </p>
        </div>
      </section>
    </>
  )
}

function ResultPanel({ result }: { result: Result }) {
  if (result.kind === "idle")
    return (
      <div className="flex h-full min-h-48 items-center justify-center border border-dashed border-border p-8 text-center text-[14px] text-muted-foreground">
        The verification result will appear here.
      </div>
    )
  if (result.kind === "checking")
    return <div className="border border-border p-8 text-[14px] text-muted-foreground">Checking the record…</div>
  if (result.kind === "invalid-input")
    return <Notice icon={WarningCircle} title="Check the details" body={result.message} />
  if (result.kind === "error")
    return (
      <Notice
        icon={WarningCircle}
        title="We couldn't complete the check"
        body="Something went wrong while looking up the record. Please try again in a moment."
      />
    )
  if (result.kind === "not-found")
    return (
      <Notice
        icon={ShieldWarning}
        title="No matching credential"
        body={`We found no credential matching ${result.id} with that verification code. Check both values against the certificate. If they're correct, the certificate may not be genuine: contact us before relying on it.`}
        danger
      />
    )

  const { record } = result
  const state = credentialState(record)
  const style = STATE_STYLE[state]
  const track = CREDENTIAL_TRACKS[record.track]
  const Icon = style.icon

  return (
    <article className="border border-border bg-card">
      <div className={`flex items-center gap-2 border-b-2 px-6 py-4 font-heading text-lg font-bold ${style.tone}`}>
        <Icon weight="fill" className="size-6 shrink-0" />
        {style.label}
      </div>
      <div className="flex flex-col gap-6 p-6 sm:flex-row">
        {record.photo && (
          <img
            src={record.photo}
            alt={`${record.name}, credential holder`}
            width={140}
            height={180}
            className="aspect-[7/9] h-auto w-32 shrink-0 self-start border border-border object-cover"
          />
        )}
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Issued to</p>
          <p className="mt-1 font-heading text-2xl font-extrabold tracking-tight">{record.name}</p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Credential</p>
          <div className="mt-2 flex items-start gap-3">
            {track && <LogoTile src={track.logo} alt={`${track.tool} logo`} className="h-12 w-20 shrink-0" imgClassName="p-1" />}
            <div className="min-w-0">
              <p className="font-heading text-lg font-bold">{track?.title ?? record.track}</p>
              {track && <p className="text-[14px] text-muted-foreground">{track.discipline}</p>}
            </div>
          </div>
        </div>
      </div>
      <dl className="grid grid-cols-2 border-t border-border text-[13px] sm:grid-cols-4">
        {[
          ["Credential ID", record.id],
          ["Level", record.level],
          ["Issued", formatCredentialDate(record.issued)],
          ["Valid until", formatCredentialDate(record.validUntil)],
        ].map(([term, desc]) => (
          <div key={term} className="border-b border-r border-border p-4 last:border-r-0">
            <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{term}</dt>
            <dd className="mt-1 font-medium break-words">{desc}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-3 p-6 text-[14px] leading-relaxed">
        {track && (
          <p>
            <span className="font-semibold">What was assessed: </span>
            <span className="text-muted-foreground">{track.assessed}</span>
          </p>
        )}
        <p>
          <span className="font-semibold">Trainer: </span>
          <span className="text-muted-foreground">{record.trainer}</span>
        </p>
        {state === "revoked" && record.revokedReason && (
          <p className="text-red-700 dark:text-red-400">Revoked: {record.revokedReason}</p>
        )}
        {state === "expired" && (
          <p className="text-muted-foreground">
            This credential was genuine but its 15-month validity has ended. The holder can renew by reassessment.
          </p>
        )}
        {track && (
          <Link to={track.trackPath} className="text-[13px] font-semibold text-brand-orange underline underline-offset-4">
            What the {track.tool} assessment covers
          </Link>
        )}
      </div>
    </article>
  )
}

function Notice({
  icon: Icon,
  title,
  body,
  danger,
}: {
  icon: typeof WarningCircle
  title: string
  body: string
  danger?: boolean
}) {
  return (
    <div className={`border p-6 ${danger ? "border-red-700 dark:border-red-500" : "border-border"}`}>
      <p className={`flex items-center gap-2 font-heading text-lg font-bold ${danger ? "text-red-700 dark:text-red-400" : ""}`}>
        <Icon weight="fill" className="size-6 shrink-0" />
        {title}
      </p>
      <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{body}</p>
    </div>
  )
}
