import sys, re
sys.path.insert(0, sys.argv[1]); from links import *
from openpyxl import load_workbook
from openpyxl.styles import Font, Alignment
B=sys.argv[1]; C="impact-scorecard"
wb=load_workbook(f"{B}/scorecard.xlsx")
LINK=Font(name="Arial", size=10, color="E6501F", underline="single")
ws=wb["Start here"]
r=ws.max_row+2
ws.cell(row=r, column=2, value="Next steps").font=Font(name="Arial", bold=True, size=11); r+=1
items=[("Book a Claude Code scoping call", u(CONTACT_TEAM,C,"start-book-call")),
       ("Read the 90-day Claude Code rollout playbook", u("/blog/claude-code-rollout-playbook",C,"start-playbook")),
       ("How to measure Claude Code impact (the thinking behind this scorecard)", u("/blog/measure-claude-code-impact",C,"start-measure")),
       ("Claude Code review checklist", u("/blog/claude-code-review-checklist",C,"start-checklist")),
       ("Client case studies", u("/case-studies",C,"start-case-studies")),
       ("The Claude Code certification track", u("/certifications/claude-code",C,"start-track"))]
for text,url in items:
    c=ws.cell(row=r, column=2, value=text+"  →"); c.hyperlink=url; c.font=LINK; r+=1
so=wb["Sources"]
for row in so.iter_rows(min_row=4, max_row=8, min_col=2, max_col=2):
    c=row[0]
    if isinstance(c.value,str):
        m=re.search(r'https://\S+', c.value)
        if m: c.hyperlink=m.group(0); c.font=Font(name="Arial", size=9, color="14181C", underline="single")
tr=wb["Telemetry reference"]
c=tr.cell(row=24, column=1, value="Anthropic documentation: Monitoring usage  →"); c.hyperlink="https://code.claude.com/docs/en/monitoring-usage"; c.font=Font(name="Arial", size=9, color="E6501F", underline="single")
wb.save(f"{B}/scorecard.xlsx"); print("links added")
