#!/usr/bin/env python3
"""Issue or revoke a Sthuthi credential.

Issuing writes:
  public/credentials/<lookup>.json   public record read by /verify
  public/credentials/<lookup>.jpg    optional photo (only with --publish-photo)
  credentials/issued/<ID>-qr.png     print QR for the certificate
  credentials/register.csv           private register of IDs and codes

<lookup> is sha256("<ID>:<CODE>")[:32], matching src/lib/credentials.ts, so a
record can only be found with the code printed on the certificate.

Examples:
  python3 scripts/credentials/issue.py issue --name "Sangaraju Vikram Varma" \
      --track CC --seq 1 --issued 2026-10-16 --trainer "Rakesh" \
      --photo ~/Desktop/photo.jpg --publish-photo
  python3 scripts/credentials/issue.py revoke --id ST-CC-2026-00001 --reason "Issued in error"

Requires: Python 3, pillow, qrcode.
"""
import argparse
import calendar
import csv
import datetime as dt
import hashlib
import json
import secrets
import sys
from pathlib import Path

import os

ROOT = Path(os.environ.get("STHUTHI_ROOT") or Path(__file__).resolve().parents[2])
PUBLIC_DIR = ROOT / "public" / "credentials"
ISSUED_DIR = ROOT / "credentials" / "issued"
REGISTER = ROOT / "credentials" / "register.csv"
MARK = ROOT / "resources-src" / "img" / "mark.png"
SITE = "https://sthuthi-tech.com"
TRACKS = {"CC": "Claude Code Certified Practitioner", "CX": "Codex Certified Practitioner"}
VALIDITY_MONTHS = 15
ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"  # no I, O, 0 or 1
FIELDS = ["id", "code", "name", "track", "level", "issued", "valid_until", "trainer", "lookup", "photo_published", "status"]


def lookup_key(cred_id: str, code: str) -> str:
    return hashlib.sha256(f"{cred_id}:{code}".encode()).hexdigest()[:32]


def new_code() -> str:
    raw = "".join(secrets.choice(ALPHABET) for _ in range(8))
    return f"{raw[:4]}-{raw[4:]}"


def valid_until(issued: dt.date) -> dt.date:
    """Last day of validity: issue date plus 15 months, minus one day."""
    month = issued.month - 1 + VALIDITY_MONTHS
    year, month = issued.year + month // 12, month % 12 + 1
    day = min(issued.day, calendar.monthrange(year, month)[1])
    return dt.date(year, month, day) - dt.timedelta(days=1)


def read_register() -> list[dict]:
    if not REGISTER.exists():
        return []
    with REGISTER.open(newline="") as f:
        return list(csv.DictReader(f))


def write_register(rows: list[dict]) -> None:
    REGISTER.parent.mkdir(parents=True, exist_ok=True)
    with REGISTER.open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)


def make_qr(url: str, out: Path) -> None:
    import qrcode
    from qrcode.constants import ERROR_CORRECT_H
    from PIL import Image

    q = qrcode.QRCode(error_correction=ERROR_CORRECT_H, box_size=20, border=4)
    q.add_data(url)
    q.make(fit=True)
    img = q.make_image(fill_color="#14181c", back_color="white").convert("RGBA")
    if MARK.exists():
        w = img.size[0]
        s = int(w * 0.2)
        pad = Image.new("RGBA", (s + 24, s + 24), "white")
        pad.alpha_composite(Image.open(MARK).convert("RGBA").resize((s, s)), (12, 12))
        img.alpha_composite(pad, ((w - pad.size[0]) // 2, (w - pad.size[1]) // 2))
    out.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(out, dpi=(600, 600))


def publish_photo(src: Path, out: Path) -> None:
    from PIL import Image, ImageOps

    img = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    img = ImageOps.fit(img, (420, 540), method=Image.LANCZOS, centering=(0.5, 0.35))
    img.save(out, "JPEG", quality=86, optimize=True)


def issue(args) -> None:
    track = args.track.upper()
    if track not in TRACKS:
        sys.exit(f"Unknown track {track}; use one of {', '.join(TRACKS)}")
    issued = dt.date.fromisoformat(args.issued)
    cred_id = f"ST-{track}-{issued.year}-{args.seq:05d}"
    rows = read_register()
    if any(r["id"] == cred_id for r in rows):
        sys.exit(f"{cred_id} is already in the register. Use a new --seq.")
    if args.photo and not Path(args.photo).expanduser().exists():
        sys.exit(f"Photo not found: {args.photo}")

    code = new_code()
    key = lookup_key(cred_id, code)
    until = valid_until(issued)
    record = {
        "id": cred_id,
        "name": args.name.strip(),
        "track": track,
        "level": args.level,
        "issued": issued.isoformat(),
        "validUntil": until.isoformat(),
        "trainer": args.trainer.strip(),
        "status": "active",
    }
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    if args.photo and args.publish_photo:
        publish_photo(Path(args.photo).expanduser(), PUBLIC_DIR / f"{key}.jpg")
        record["photo"] = f"/credentials/{key}.jpg"
    (PUBLIC_DIR / f"{key}.json").write_text(json.dumps(record, indent=2) + "\n")

    url = f"{SITE}/verify?id={cred_id}&code={code}"
    qr_path = ISSUED_DIR / f"{cred_id}-qr.png"
    make_qr(url, qr_path)

    rows.append({
        "id": cred_id, "code": code, "name": record["name"], "track": track, "level": args.level,
        "issued": record["issued"], "valid_until": record["validUntil"], "trainer": record["trainer"],
        "lookup": key, "photo_published": "yes" if "photo" in record else "no", "status": "active",
    })
    write_register(rows)

    print(f"Issued {cred_id} to {record['name']}")
    print(f"  Credential:        {TRACKS[track]} ({args.level})")
    print(f"  Verification code: {code}")
    print(f"  Valid:             {record['issued']} to {record['validUntil']}")
    print(f"  Verify URL:        {url}")
    print(f"  QR for print:      {qr_path.relative_to(ROOT)}")
    print("Deploy the site for the record to go live.")


def revoke(args) -> None:
    rows = read_register()
    row = next((r for r in rows if r["id"] == args.id.upper()), None)
    if not row:
        sys.exit(f"{args.id} is not in the register.")
    path = PUBLIC_DIR / f"{row['lookup']}.json"
    record = json.loads(path.read_text())
    record["status"] = "revoked"
    record["revokedReason"] = args.reason
    path.write_text(json.dumps(record, indent=2) + "\n")
    row["status"] = "revoked"
    write_register(rows)
    print(f"Revoked {row['id']}. Deploy the site for the change to go live.")


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="command", required=True)
    i = sub.add_parser("issue", help="Issue a new credential")
    i.add_argument("--name", required=True)
    i.add_argument("--track", required=True, help="CC (Claude Code) or CX (Codex)")
    i.add_argument("--seq", required=True, type=int, help="Sequence number within the track and year")
    i.add_argument("--issued", required=True, help="Issue date, YYYY-MM-DD")
    i.add_argument("--trainer", required=True, help="Trainer printed on the certificate")
    i.add_argument("--level", default="Practitioner")
    i.add_argument("--photo", help="Passport photo to show on the verify page")
    i.add_argument("--publish-photo", action="store_true", help="Confirm the holder consented to the photo being shown")
    i.set_defaults(func=issue)
    r = sub.add_parser("revoke", help="Revoke an issued credential")
    r.add_argument("--id", required=True)
    r.add_argument("--reason", required=True)
    r.set_defaults(func=revoke)
    args = p.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
