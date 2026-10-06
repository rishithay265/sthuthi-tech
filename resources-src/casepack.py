import json, html, sys
B=sys.argv[1]
sys.path.insert(0,B); from links import *
C="case-study-pack"
cases=sorted(json.load(open(f"{B}/cases.json")), key=lambda c:c["order"])
e=html.escape
total=sum(b["people"] for c in cases for b in c["batches"])
def band(tag): return f'<div class="band"><a href="{u("/",C,"header-logo")}"><img src="img/logo-light.png" alt="Sthuthi Technologies"></a><div class="tag">Case study pack<br>{tag}</div></div>'
def tile(c, h=46): return f'<div style="width:{h*1.6}pt;height:{h}pt;display:flex;align-items:center;justify-content:center;background:#fff;border:.6pt solid var(--line)"><img src="img/{c["logo"]}" alt="{e(c["clientName"])}" style="max-height:{h-12}pt;max-width:82%"></div>'
out=[]
out.append(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Claude Code Certification Case Studies · Sthuthi Technologies</title>
<link rel="stylesheet" href="brand.css"><style>.cover h1{{font-size:32pt}} .cover .text{{width:108mm}} .two{{display:grid;grid-template-columns:1fr 1fr;gap:14pt}} .head{{display:flex;gap:12pt;align-items:center;margin-bottom:8pt}} body{{font-size:9.1pt;line-height:1.45}} .stat{{font-size:18pt}} .card{{padding:7pt 10pt;margin:6pt 0}} blockquote{{font-size:8.9pt;padding:6pt 0 6pt 10pt}} h3{{margin:8pt 0 2pt}} ul{{margin-bottom:4pt}} li{{margin-bottom:1.5pt}} table{{margin:4pt 0 6pt}} .disc{{background:var(--tint);border-left:3pt solid var(--orange);padding:8pt 10pt;font-size:8.6pt;margin:6pt 0 10pt}}</style></head><body>
<section class="cover"><img class="logo" src="img/logo-dark.png" alt="Sthuthi Technologies">
<div class="text"><div class="kicker">Case study pack · Free resource</div>
<h1>{total} employees.<br>4 organisations.<br><em>One standard.</em></h1>
<p>How ShelVey AI, Amro Agentic AI, Kenect AI and The Payzon certified their engineers on Claude Code with Sthuthi Technologies.</p></div>
<img class="art" src="img/sthuthi-guide-reviewing.jpg" alt=""><div class="meta">Edition 1 · October 2026 · sthuthi-tech.com/case-studies</div></section>
{band("Overview")}
<div class="kicker">Overview</div><h2 style="margin-top:4pt">Every cohort so far, in the order they ran</h2>
<p>Between January and June 2026, Sthuthi Technologies certified {total} employees on Claude Code across four organisations, from a 17-person technical team to an engagement of 227 people across two cohorts. Each client approved the details, logo and testimonial published here.</p>
<table><thead><tr><th style="width:24pt">#</th><th>Client</th><th>Sector</th><th>Cohort dates</th><th style="width:60pt">People</th></tr></thead><tbody>''')
for i,c in enumerate(cases,1):
    dates="<br>".join(f'{e(b["name"])}: {e(b["dates"])} ({b["people"]})' for b in c["batches"])
    out.append(f'<tr><td class="n">{i}</td><td><b><a href="#case-{c["slug"]}">{e(c["clientName"])}</a></b></td><td>{e(c["sector"])}</td><td>{dates}</td><td><b>{sum(b["people"] for b in c["batches"])}</b></td></tr>')
out.append(f'<tr><td></td><td colspan="3"><b>Total</b></td><td><b>{total}</b></td></tr></tbody></table>')
out.append('''<div class="logos" style="display:grid;grid-template-columns:repeat(4,1fr);border:.6pt solid var(--line);margin:8pt 0">'''+"".join(f'<a href="#case-{c["slug"]}" style="height:58pt;display:flex;align-items:center;justify-content:center;background:#fff;{"border-right:.6pt solid var(--line);" if k<3 else ""}"><img src="img/{c["logo"]}" style="max-height:40pt;max-width:78%" alt="{e(c["clientName"])}"></a>' for k,c in enumerate(cases))+'</div>')
out.append(f'''<h3>What every cohort had in common</h3>
<ul><li><b>Instructor-led training on real code,</b> with self-paced modules in between.</li>
<li><b>A proctored, task-based assessment</b> reviewed by a human assessor before a credential was issued.</li>
<li><b>A credential with a unique ID</b> that an employer or client can verify with Sthuthi.</li>
<li><b>Engineer accountability:</b> generated code had to be understood, tested and owned by the person responsible for the change.</li></ul>
<p class="small muted">Credential: {e(cases[0]["level"])}. Not issued by Anthropic.</p>''')
for i,c in enumerate(cases,1):
    people=sum(b["people"] for b in c["batches"])
    out.append(f'<div class="pb"></div>{band(e(c["clientName"]))}')
    url=u(f"/case-studies/{c['slug']}",C,f"case-{c['slug']}")
    out.append(f'<div class="head" id="case-{c["slug"]}">{tile(c)}<div style="flex:1"><div class="kicker">Case study {i} · {e(c["sector"])}</div><h2 style="margin:3pt 0 0">{e(c["headline"])}</h2></div><a href="{url}" style="display:flex;flex-direction:column;align-items:center;gap:2pt;text-decoration:none"><img src="img/qr-case-{c["slug"]}.png" alt="QR code to the online case study" style="width:52pt;height:52pt;border:.6pt solid var(--line)"><span style="font:600 5.8pt JetBrains Mono,monospace;letter-spacing:.06em;color:var(--muted);text-transform:uppercase">Read online</span></a></div>')
    if c.get("disclosure"): out.append(f'<div class="disc"><b>Disclosure.</b> {e(c["disclosure"])}</div>')
    out.append(f'<p>{e(c["summary"])}</p>')
    out.append('<div class="grid3">'+"".join(f'<div class="card"><div class="stat">{e(s["value"])}</div><p class="small" style="margin-top:5pt">{e(s["label"])}</p></div>' for s in c["stats"])+'</div>')
    out.append('<div class="two"><div><h3>Who took part</h3><ul>'+"".join(f'<li>{e(p)}</li>' for p in c["participants"])+f'</ul><p class="small muted">{e(c["divisionsText"])}.</p></div>')
    out.append('<div><h3>Focus</h3><ul>'+"".join(f'<li>{e(f)}</li>' for f in c["focus"])+'</ul></div></div>')
    out.append('<table><thead><tr><th>Cohort</th><th>Dates</th><th style="width:60pt">People</th></tr></thead><tbody>'+"".join(f'<tr><td>{e(b["name"])}</td><td>{e(b["dates"])}</td><td>{b["people"]}</td></tr>' for b in c["batches"])+'</tbody></table>')
    out.append(f'<h3>{e(c["outcome"]["heading"])}</h3>'+"".join(f'<p>{e(p)}</p>' for p in c["outcome"]["paragraphs"]))
    if c["outcome"].get("note"): out.append(f'<p class="small muted">{e(c["outcome"]["note"])}</p>')
    out.append(f'<h3>{e(c["cohortNote"]["heading"])}</h3><p>{e(c["cohortNote"]["text"])}</p>')
    q=c.get("quote")
    if q and q.get("confirmed"): out.append(f'<blockquote>“{e(q["text"])}”<cite>{e(q["name"])} · {e(q["title"])}</cite></blockquote>')
    out.append(f'<p class="small muted">{e(c["excluded"])} Full case study: <a href="{url}">sthuthi-tech.com/case-studies/{c["slug"]}</a></p>')
out.append(f'''<div class="pb"></div>{band("Next step")}
<div class="card dark" style="display:grid;grid-template-columns:1fr 96pt;gap:12pt;align-items:center"><div><div class="kicker">Your cohort next</div>
<h2 style="margin:4pt 0 6pt">Scope a Claude Code pilot for your team.</h2>
<p style="margin:0 0 6pt">Tell us how many engineers and which teams. We'll scope a pilot, agree how you'll measure it, and quote it on one call. Training students instead? We run a Foundations programme for colleges and universities.</p>
<p class="mono small" style="margin:0"><a href="{u("/certifications/claude-code",C,"cta-link")}">sthuthi-tech.com/certifications/claude-code</a></p>
<div class="nextlinks"><a href="{u(CONTACT_TEAM,C,"cta-book")}">Book a scoping call</a><a href="{u("/certifications/claude-code-students",C,"cta-students")}">Student programme</a><a href="{u("/blog/claude-code-rollout-playbook",C,"cta-playbook")}">90-day rollout playbook</a><a href="{u("/case-studies",C,"cta-case-studies")}">All case studies online</a></div></div>
<a class="qrbox" href="{u(CONTACT_TEAM,C,"cta-qr")}"><img src="img/qr-casepack-cta.png" alt="QR code"><span>Scan to book a call</span></a></div>
<h3>About these case studies</h3>
<ul class="small"><li>Client names, logos, cohort details and testimonials are published with each client's written consent. Commercial terms, contract values and pricing are excluded.</li>
<li>Outcomes described as reported by a client were reported to us by that client, which authorised their publication; Sthuthi did not run those measurements.</li>
<li>ShelVey AI is part of Sthuthi's own network and is shown as an affiliated engagement.</li>
<li>The credential is issued by Sthuthi Technologies, which is independent and not affiliated with or endorsed by Anthropic. Claude and Claude Code are trademarks of Anthropic.</li></ul>
<p class="foot-note">Edition 1 · October 2026 · © 2026 Sthuthi Technologies. Free to share unmodified with attribution.</p></body></html>''')
open(f"{B}/case-pack.html","w").write("\n".join(out)); print("ok", total)
