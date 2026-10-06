# Sthuthi free resources: source files

Builds the downloadable PDFs and spreadsheet in `public/resources/`.

Requirements: Google Chrome (macOS path used by `render.sh`), Python 3 with `openpyxl`, `pillow`, `qrcode`.

| Output | Source | Build |
|---|---|---|
| Review checklist PDF | `checklist.html` | `./render.sh checklist` |
| Rollout playbook PDF | `playbook.html` | `./render.sh playbook` |
| Student portfolio guide PDF | `student-guide.html` | `./render.sh student-guide` |
| Placement cell briefing pack PDF | `placement-pack.html` | `./render.sh placement-pack` |
| Case study pack PDF | generated from `src/lib/case-studies.ts` | export to `cases.json`, then `python3 casepack.py .` and `./render.sh case-pack` |
| Impact scorecard XLSX | `scorecard.py` + `xlsx_links.py` | `python3 scorecard.py . scorecard.xlsx && python3 xlsx_links.py .` |
| QR codes | `makeqr.py` (URLs in `links.py`) | `python3 makeqr.py .` |

Refresh `cases.json` from the site before rebuilding the case study pack:
`node -e "import('../src/lib/case-studies.ts').then(m=>require('fs').writeFileSync('cases.json',JSON.stringify(m.CASE_STUDIES,null,1)))"`

All links back to the site carry `utm_source=sthuthi-pdf&utm_medium=resource&utm_campaign=<document>&utm_content=<placement>`.
Re-check every cited figure against its source before a new edition.
