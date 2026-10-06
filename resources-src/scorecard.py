from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.drawing.image import Image as XLImage
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.utils import get_column_letter
from PIL import Image as PILImage
import sys
B=sys.argv[1]; OUT=sys.argv[2]

NAVY="121B23"; ORANGE="E6501F"; PAPER="F5F3EE"; INPUT="FBE7DC"; LINE="DDD8CC"; INK="14181C"; MUTED="5B6570"
F="Arial"
thin=Side(style="thin", color=LINE); BOX=Border(left=thin,right=thin,top=thin,bottom=thin)
H=Font(name=F, bold=True, color="FFFFFF", size=10); HF=PatternFill("solid", fgColor=NAVY)
IN=PatternFill("solid", fgColor=INPUT); PF=PatternFill("solid", fgColor=PAPER)
wrap=Alignment(wrap_text=True, vertical="top"); center=Alignment(horizontal="center", vertical="center", wrap_text=True)

def title(ws, text, sub, row=1):
    ws.cell(row=row, column=1, value=text).font=Font(name=F, bold=True, size=16, color=INK)
    ws.cell(row=row+1, column=1, value=sub).font=Font(name=F, size=9, color=MUTED)
def header(ws, row, labels, widths=None):
    for i,l in enumerate(labels,1):
        c=ws.cell(row=row, column=i, value=l); c.font=H; c.fill=HF; c.alignment=center; c.border=BOX
    if widths:
        for i,w in enumerate(widths,1): ws.column_dimensions[get_column_letter(i)].width=w
    ws.row_dimensions[row].height=30

wb=Workbook()

# ---------- Start here ----------
ws=wb.active; ws.title="Start here"; ws.sheet_view.showGridLines=False
ws.column_dimensions["A"].width=4; ws.column_dimensions["B"].width=110
logo=PILImage.open(f"{B}/img/logo-light.png"); w=300; h=int(logo.size[1]*w/logo.size[0]); logo.resize((w,h)).save(f"{B}/img/logo-xl.png")
img=XLImage(f"{B}/img/logo-xl.png"); ws.add_image(img,"B2")
r=8
def para(text, bold=False, size=10, color=INK, height=None):
    global r
    c=ws.cell(row=r, column=2, value=text); c.font=Font(name=F, bold=bold, size=size, color=color); c.alignment=Alignment(wrap_text=True, vertical="top")
    if height: ws.row_dimensions[r].height=height
    r+=1
para("CLAUDE CODE IMPACT SCORECARD", True, 9, ORANGE)
para("Measure what Claude Code changes: adoption, cost, delivery, quality and skills", True, 16, INK, 24)
para("Free resource from Sthuthi Technologies · Edition 1 · October 2026", False, 9, MUTED); r+=1
para("Why this scorecard", True, 11)
para("Lines of code and pull-request counts rise much faster than shipped software. An NBER study of more than 500,000 GitHub developers found that synchronous coding agents raised lines of code by 958% and pull requests by 86%, but releases by only 20% (source 1). Google's 2025 DORA research links AI adoption to higher delivery throughput but lower delivery stability (source 2). This workbook tracks all five layers together, against a baseline you record before rollout.", height=78); r+=1
para("How to use it", True, 11)
for s in ["1. Before rollout, fill in the Baseline column on the Scorecard sheet for every measure you can. Orange-tinted cells are inputs.",
          "2. Record Day 30, Day 60 and Day 90 values. The sheet uses the latest value to calculate the change against baseline and marks each row Improved, Worse or No change, based on whether higher or lower is better.",
          "3. At the day-60 assessment checkpoint, score each engineer on the Cohort skills sheet. The share rated Ready feeds the Skill row on the Scorecard automatically.",
          "4. Use the Cost sheet for cost per active engineer, cost per shipped change and total programme cost.",
          "5. Turn on Claude Code telemetry to fill the adoption and cost rows. The Telemetry reference sheet lists the metrics and settings."]:
    para(s, height=30)
r+=1
para("Rows marked 'Context only' describe activity, not results. Read them alongside delivery and quality, never on their own.", False, 9, MUTED, 28)
para("Sthuthi Technologies is independent and not affiliated with or endorsed by Anthropic. Claude and Claude Code are trademarks of Anthropic. Sources checked 6 October 2026; see the Sources sheet. © 2026 Sthuthi Technologies. Free to share unmodified with attribution. sthuthi-tech.com", False, 8, MUTED, 40)

# ---------- Scorecard ----------
sc=wb.create_sheet("Scorecard"); sc.sheet_view.showGridLines=False
title(sc,"Claude Code Impact Scorecard","Orange cells are inputs. Change and Status are calculated from the latest value entered (Day 90, else Day 60, else Day 30).")
cols=["Layer","Measure","How to measure","Source","Unit","Better when","Baseline","Day 30","Day 60","Day 90","Latest","Change vs baseline","Status"]
header(sc,4,cols,[11,30,48,22,12,12,11,11,11,11,11,14,14])
rows=[
 ("Adoption","Active Claude Code users","Unique users with at least one session in the week (claude_code.session.count, grouped by user.id)","Claude Code telemetry","users / week","Higher"),
 ("Adoption","Sessions per active user","claude_code.session.count ÷ active users","Claude Code telemetry","sessions / week","Context only"),
 ("Adoption","Code-edit acceptance rate","Accepted ÷ total claude_code.code_edit_tool.decision events","Claude Code telemetry","%","Context only"),
 ("Cost","Cost per active engineer","claude_code.cost.usage for the month ÷ active users","Claude Code telemetry","USD / month","Lower"),
 ("Cost","Cost per shipped change","Tool cost for the period ÷ changes deployed to production (see Cost sheet)","Telemetry + CI/CD","USD / change","Lower"),
 ("Flow","Pull request cycle time","Median time from PR opened to merged","Git host","hours","Lower"),
 ("Flow","Review turnaround","Median time from PR opened to first review","Git host","hours","Lower"),
 ("Flow","Pull request size","Median lines changed per merged PR","Git host","lines","Lower"),
 ("Delivery","Deployment frequency","Production deployments per week","CI/CD","per week","Higher"),
 ("Delivery","Lead time for changes","Median time from commit to running in production","CI/CD","hours","Lower"),
 ("Quality","Change failure rate","Share of deployments that caused a failure needing remediation","Incidents, CI/CD","%","Lower"),
 ("Quality","Rework rate","Share of merged changes followed by a fix or revert within your chosen window (e.g. 21 days)","Git host, issue tracker","%","Lower"),
 ("Quality","Escaped defects","Bugs found in production per month","Issue tracker","per month","Lower"),
 ("Skill","Engineers rated Ready","Share of assessed engineers rated Ready on all four skills (auto-filled from Cohort skills)","Observed assessment","%","Higher"),
]
start=5
for i,(layer,meas,how,src,unit,better) in enumerate(rows):
    rr=start+i
    vals=[layer,meas,how,src,unit,better]
    for j,v in enumerate(vals,1):
        c=sc.cell(row=rr,column=j,value=v); c.font=Font(name=F,size=9,bold=(j==2)); c.alignment=wrap; c.border=BOX
    for j in range(7,11):
        c=sc.cell(row=rr,column=j); c.fill=IN; c.border=BOX; c.font=Font(name=F,size=9); c.alignment=center
        c.number_format='0.0%' if unit=="%" else '#,##0.00'
    sc.cell(row=rr,column=11,value=f'=IF(J{rr}<>"",J{rr},IF(I{rr}<>"",I{rr},IF(H{rr}<>"",H{rr},"")))')
    sc.cell(row=rr,column=12,value=f'=IF(OR(G{rr}="",K{rr}="",G{rr}=0),"",(K{rr}-G{rr})/G{rr})')
    sc.cell(row=rr,column=13,value=f'=IF(F{rr}="Context only","Context only",IF(L{rr}="","No data",IF(L{rr}=0,"No change",IF(F{rr}="Lower",IF(L{rr}<0,"Improved","Worse"),IF(L{rr}>0,"Improved","Worse")))))')
    for j,fmt in [(11,'0.0%' if unit=="%" else '#,##0.00'),(12,'0.0%'),(13,'@')]:
        c=sc.cell(row=rr,column=j); c.number_format=fmt; c.border=BOX; c.font=Font(name=F,size=9,bold=(j==13)); c.alignment=center
    sc.row_dimensions[rr].height=40
skill_row=start+len(rows)-1
sc.cell(row=skill_row,column=9,value="='Cohort skills'!C5"); sc.cell(row=skill_row,column=9).number_format='0.0%'
end=start+len(rows)-1
dv=DataValidation(type="list", formula1='"Higher,Lower,Context only"', allow_blank=False); sc.add_data_validation(dv); dv.add(f"F{start}:F{end}")
rng=f"M{start}:M{end}"
sc.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"Improved"'], fill=PatternFill("solid",fgColor="DCEFD9"), font=Font(color="1E6B2A",bold=True)))
sc.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"Worse"'], fill=PatternFill("solid",fgColor="F8D6CC"), font=Font(color="9C2A0A",bold=True)))
sc.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"Context only"'], font=Font(color=MUTED,italic=True)))
sc.freeze_panes="C5"
sc.page_setup.orientation="landscape"; sc.page_setup.fitToWidth=1; sc.page_setup.fitToHeight=0; sc.sheet_properties.pageSetUpPr.fitToPage=True

# ---------- Cohort skills ----------
cs=wb.create_sheet("Cohort skills"); cs.sheet_view.showGridLines=False
title(cs,"Cohort skills · day-60 assessment checkpoint","Score each skill on a real repository task, observed by an assessor: Ready / With support / Not yet.")
labels=[("Ready",'=COUNTIF(J10:J209,"Ready")'),("With support",'=COUNTIF(J10:J209,"With support")'),("Not yet",'=COUNTIF(J10:J209,"Not yet")')]
cs.cell(row=4,column=1,value="Assessed engineers").font=Font(name=F,bold=True,size=9); cs.cell(row=4,column=3,value='=COUNTA(A10:A209)')
cs.cell(row=5,column=1,value="Share rated Ready").font=Font(name=F,bold=True,size=9); cs.cell(row=5,column=3,value='=IF(C4=0,"",C6/C4)'); cs.cell(row=5,column=3).number_format='0.0%'
for k,(lab,f) in enumerate(labels):
    cs.cell(row=6+k,column=1,value=lab).font=Font(name=F,size=9); cs.cell(row=6+k,column=3,value=f)
for rr in range(4,9):
    for cc in (1,2,3): cs.cell(row=rr,column=cc).fill=PF
hdr=["Engineer","Team","Role","Level","Task framing","Diff review","Guardrails and permissions","Explains decisions","Notes","Overall","Credential ID"]
header(cs,9,hdr,[22,16,18,14,14,14,16,15,30,14,20])
lvl=DataValidation(type="list", formula1='"Foundations,Practitioner,Expert"', allow_blank=True)
sk=DataValidation(type="list", formula1='"Ready,With support,Not yet"', allow_blank=True)
cs.add_data_validation(lvl); cs.add_data_validation(sk)
for rr in range(10,210):
    for cc in range(1,12):
        c=cs.cell(row=rr,column=cc); c.border=BOX; c.font=Font(name=F,size=9)
        if cc!=10: c.fill=IN
    cs.cell(row=rr,column=10,value=f'=IF(A{rr}="","",IF(COUNTIF(E{rr}:H{rr},"Not yet")>0,"Not yet",IF(COUNTIF(E{rr}:H{rr},"Ready")=4,"Ready",IF(COUNTA(E{rr}:H{rr})<4,"Incomplete","With support"))))').font=Font(name=F,size=9,bold=True)
lvl.add("D10:D209"); sk.add("E10:H209")
r2="J10:J209"
cs.conditional_formatting.add(r2, CellIsRule(operator="equal", formula=['"Ready"'], fill=PatternFill("solid",fgColor="DCEFD9")))
cs.conditional_formatting.add(r2, CellIsRule(operator="equal", formula=['"Not yet"'], fill=PatternFill("solid",fgColor="F8D6CC")))
cs.conditional_formatting.add(r2, CellIsRule(operator="equal", formula=['"With support"'], fill=PatternFill("solid",fgColor="FBE7DC")))
cs.freeze_panes="B10"

# ---------- Cost ----------
co=wb.create_sheet("Cost"); co.sheet_view.showGridLines=False
title(co,"Programme cost","Enter your own figures in the orange cells. No benchmark prices are assumed.")
co.column_dimensions["A"].width=46; co.column_dimensions["B"].width=18; co.column_dimensions["C"].width=60
header(co,4,["Input","Value","Where to get it"])
inputs=[("Active engineers in the period",None,"Unique users in Claude Code telemetry",'#,##0'),
        ("Claude Code cost for the period (USD)",None,"Sum of claude_code.cost.usage, or your invoice",'#,##0.00'),
        ("Seat or subscription cost for the period (USD)",None,"Your plan invoice, if not already in the line above",'#,##0.00'),
        ("Training and assessment fees (USD)",None,"Provider quote",'#,##0.00'),
        ("Engineer hours spent in training and assessment",None,"Hours per engineer × engineers",'#,##0'),
        ("Loaded cost per engineer hour (USD)",None,"Your finance team",'#,##0.00'),
        ("Changes deployed to production in the period",None,"CI/CD",'#,##0')]
for i,(a,b,c,fmt) in enumerate(inputs):
    rr=5+i
    co.cell(row=rr,column=1,value=a).font=Font(name=F,size=9); x=co.cell(row=rr,column=2); x.fill=IN; x.number_format=fmt; co.cell(row=rr,column=3,value=c).font=Font(name=F,size=9,color=MUTED)
    for cc in (1,2,3): co.cell(row=rr,column=cc).border=BOX
header(co,13,["Output","Value","Formula"])
outs=[("Tool cost per active engineer (USD)",'=IF(B5>0,(B6+B7)/B5,"")',"(Claude Code cost + seats) ÷ active engineers"),
      ("Tool cost per shipped change (USD)",'=IF(B11>0,(B6+B7)/B11,"")',"(Claude Code cost + seats) ÷ changes deployed"),
      ("Cost of time spent learning (USD)",'=B9*B10',"Hours × loaded hourly cost"),
      ("Total programme cost (USD)",'=B6+B7+B8+B9*B10',"Tool + seats + fees + time")]
for i,(a,f,d) in enumerate(outs):
    rr=14+i
    co.cell(row=rr,column=1,value=a).font=Font(name=F,size=9,bold=True); x=co.cell(row=rr,column=2,value=f); x.number_format='#,##0.00'; x.font=Font(name=F,size=9,bold=True); co.cell(row=rr,column=3,value=d).font=Font(name=F,size=9,color=MUTED)
    for cc in (1,2,3): co.cell(row=rr,column=cc).border=BOX

# ---------- Telemetry reference ----------
tr=wb.create_sheet("Telemetry reference"); tr.sheet_view.showGridLines=False
title(tr,"Claude Code telemetry reference","From Anthropic's 'Monitoring usage' documentation (source 3). Checked 6 October 2026.")
header(tr,4,["Metric","What it counts","Useful for"],[38,44,40])
mets=[("claude_code.session.count","Sessions started","Adoption (group by user.id or organization.id)"),
("claude_code.lines_of_code.count","Lines of code modified","Activity only, not delivery"),
("claude_code.pull_request.count","Pull requests created","Activity; compare with deployments"),
("claude_code.commit.count","Git commits created","Activity"),
("claude_code.cost.usage","Session cost (USD)","Cost per engineer, cost per shipped change"),
("claude_code.token.usage","Tokens used (input, output, cache read, cache creation)","Cost drivers"),
("claude_code.code_edit_tool.decision","Accept or reject decisions on code edits","Context: acceptance rate"),
("claude_code.active_time.total","Active time in seconds","Engagement")]
for i,row in enumerate(mets):
    for j,v in enumerate(row,1):
        c=tr.cell(row=5+i,column=j,value=v); c.font=Font(name="Courier New" if j==1 else F,size=9); c.border=BOX; c.alignment=wrap
header(tr,15,["Setting","Example value","Purpose"])
envs=[("CLAUDE_CODE_ENABLE_TELEMETRY","1","Turns telemetry on (required)"),("OTEL_METRICS_EXPORTER","otlp","Metrics exporter: otlp, prometheus, console or none"),("OTEL_LOGS_EXPORTER","otlp","Logs and events exporter"),("OTEL_EXPORTER_OTLP_PROTOCOL","grpc","grpc, http/json or http/protobuf"),("OTEL_EXPORTER_OTLP_ENDPOINT","http://your-collector:4317","Your OpenTelemetry collector")]
for i,row in enumerate(envs):
    for j,v in enumerate(row,1):
        c=tr.cell(row=16+i,column=j,value=v); c.font=Font(name="Courier New" if j<3 else F,size=9); c.border=BOX; c.alignment=wrap
tr.cell(row=22,column=1,value="Administrators can set these for everyone through Claude Code managed settings (source 3).").font=Font(name=F,size=9,color=MUTED)

# ---------- Sources ----------
so=wb.create_sheet("Sources"); so.sheet_view.showGridLines=False
title(so,"Sources","All checked 6 October 2026.")
so.column_dimensions["A"].width=5; so.column_dimensions["B"].width=120
src=["Demirer, M., Musolff, L. and Yang, L., 'Writing Code vs. Shipping Code: Productivity Effects Across Generations of AI Coding Tools,' NBER Working Paper 35275 (May 2026, revised September 2026). https://www.nber.org/papers/w35275",
     "Google Cloud, 'Announcing the 2025 DORA Report' (September 2025). https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report",
     "Anthropic, 'Monitoring usage' (Claude Code documentation). https://code.claude.com/docs/en/monitoring-usage",
     "Anthropic, 'Settings files and precedence' (Claude Code documentation). https://code.claude.com/docs/en/settings"]
for i,s in enumerate(src,1):
    so.cell(row=3+i,column=1,value=i).font=Font(name=F,size=9,bold=True); c=so.cell(row=3+i,column=2,value=s); c.font=Font(name=F,size=9); c.alignment=wrap; so.row_dimensions[3+i].height=28
so.cell(row=9,column=2,value="Measure definitions (cycle time, deployment frequency, change failure rate and so on) follow common engineering practice; adapt them to your own systems and keep them constant across the baseline and later readings.").font=Font(name=F,size=9,color=MUTED)

for wsx in wb.worksheets:
    wsx.sheet_properties.tabColor = ORANGE if wsx.title in ("Start here","Scorecard") else NAVY
wb.save(OUT); print("saved",OUT)
