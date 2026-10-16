/**
 * Credential verification.
 *
 * Each issued credential is published as a static JSON file at
 * /credentials/<lookup>.json, where <lookup> is derived from the credential ID
 * and the verification code printed on the certificate. Without the code the
 * file name can't be guessed, so sequential IDs can't be used to list holders.
 * Records are created with scripts/credentials/issue.py.
 */

export const CREDENTIAL_VALIDITY_MONTHS = 15

export interface CredentialTrack {
  /** Two-letter code used in the credential ID, e.g. "CC" in ST-CC-2026-00001 */
  code: string
  title: string
  discipline: string
  tool: string
  logo: string
  trackPath: string
  assessed: string
}

export const CREDENTIAL_TRACKS: Record<string, CredentialTrack> = {
  CC: {
    code: "CC",
    title: "Claude Code Certified Practitioner",
    discipline: "Agentic Software Engineering in Live Repositories",
    tool: "Claude Code",
    logo: "/tools/claude-code-logo.png",
    trackPath: "/certifications/claude-code",
    assessed:
      "Directed Claude Code through a scoped task in a live repository and defended the review of the resulting diff to a human assessor.",
  },
  CX: {
    code: "CX",
    title: "Codex Certified Practitioner",
    discipline: "Agent-Assisted Engineering in Continuous Integration",
    tool: "OpenAI Codex",
    logo: "/tools/codex-logo.png",
    trackPath: "/certifications/codex",
    assessed:
      "Triaged a failing CI pipeline with Codex and restored it without weakening or deleting tests, reviewed by a human assessor.",
  },
}

export interface CredentialRecord {
  id: string
  name: string
  track: string
  level: string
  issued: string // ISO date
  validUntil: string // ISO date
  /** Trainer who ran the candidate's programme, as printed on the certificate */
  trainer: string
  status: "active" | "revoked"
  /** Optional photo published with the holder's consent */
  photo?: string
  revokedReason?: string
}

export const CREDENTIAL_ID_PATTERN = /^ST-([A-Z]{2})-(\d{4})-(\d{5})$/
export const VERIFICATION_CODE_PATTERN = /^[A-Z2-9]{4}-[A-Z2-9]{4}$/

export function normaliseId(value: string) {
  return value.trim().toUpperCase().replace(/\s+/g, "")
}

export function normaliseCode(value: string) {
  const compact = value.trim().toUpperCase().replace(/[^A-Z0-9]/g, "")
  return compact.length === 8 ? `${compact.slice(0, 4)}-${compact.slice(4)}` : value.trim().toUpperCase()
}

/** SHA-256 of "<ID>:<CODE>", first 32 hex characters. Must match issue.py. */
export async function credentialLookupKey(id: string, code: string) {
  const bytes = new TextEncoder().encode(`${id}:${code}`)
  const digest = await crypto.subtle.digest("SHA-256", bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 32)
}

export type CredentialState = "valid" | "expired" | "revoked"

export function credentialState(record: CredentialRecord, today = new Date()): CredentialState {
  if (record.status === "revoked") return "revoked"
  const end = new Date(`${record.validUntil}T23:59:59Z`)
  return today.getTime() > end.getTime() ? "expired" : "valid"
}

export function formatCredentialDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}
