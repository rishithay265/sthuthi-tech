import re, sys
sys.path.insert(0, sys.argv[1]); from links import *
B=sys.argv[1]
DOCS={
 "checklist": dict(campaign="review-checklist", qr="checklist-cta", qrlabel="Scan to book a call",
   mono=("/certifications/claude-code","sthuthi-tech.com/certifications/claude-code"),
   nxt=[("Book a scoping call",CONTACT_TEAM),("Read the checklist online","/blog/claude-code-review-checklist"),("90-day rollout playbook","/blog/claude-code-rollout-playbook"),("Client case studies","/case-studies")]),
 "playbook": dict(campaign="rollout-playbook", qr="playbook-cta", qrlabel="Scan to book a call",
   mono=("/certifications/claude-code","sthuthi-tech.com/certifications/claude-code"),
   nxt=[("Book a scoping call",CONTACT_TEAM),("Claude Code review checklist","/blog/claude-code-review-checklist"),("How to measure impact","/blog/measure-claude-code-impact"),("Client case studies","/case-studies")]),
 "student-guide": dict(campaign="student-portfolio-guide", qr="student-cta", qrlabel="Scan to see the programme",
   mono=("/certifications/claude-code-students","sthuthi-tech.com/certifications/claude-code-students"),
   nxt=[("Will certification help the Class of 2027?","/blog/claude-code-certification-class-of-2027"),("Compare student courses","/compare/claude-code-courses-for-students"),("For colleges in India","/india/engineering-colleges")]),
 "placement-pack": dict(campaign="placement-briefing", qr="placement-cta", qrlabel="Scan to plan a pilot batch",
   mono=("/india/engineering-colleges","sthuthi-tech.com/india/engineering-colleges"),
   nxt=[("Plan a pilot batch",CONTACT_STUDENTS),("The student programme","/certifications/claude-code-students"),("Client case studies","/case-studies"),("Compare student courses","/compare/claude-code-courses-for-students")]),
}
for name,cfg in DOCS.items():
    p=f"{B}/{name}.html"; h=open(p).read()
    c=cfg["campaign"]
    # a) header logo -> home
    h=h.replace('<div class="band"><img src="img/logo-light.png" alt="Sthuthi Technologies">', f'<div class="band"><a href="{u("/",c,"header-logo")}"><img src="img/logo-light.png" alt="Sthuthi Technologies"></a>')
    h=h.replace('<div class="band">\n  <img src="img/logo-light.png" alt="Sthuthi Technologies">', f'<div class="band">\n  <a href="{u("/",c,"header-logo")}"><img src="img/logo-light.png" alt="Sthuthi Technologies"></a>')
    # b) sources clickable
    def srcfix(m):
        return re.sub(r'(https://[^\s<]+)', r'<a href="\1">\1</a>', m.group(0))
    h=re.sub(r'<ol class="sources">.*?</ol>', srcfix, h, flags=re.S)
    # c) CTA: QR instead of logo, clickable mono + next links
    old_img=re.search(r'<img src="img/logo-dark.png" alt="Sthuthi Technologies" style="width:96pt">', h)
    assert old_img, name
    qr=f'<a class="qrbox" href="{u(CONTACT_STUDENTS if name=="placement-pack" else (cfg["mono"][0] if name=="student-guide" else CONTACT_TEAM),c,"cta-qr")}"><img src="img/qr-{cfg["qr"]}.png" alt="QR code"><span>{cfg["qrlabel"]}</span></a>'
    h=h.replace(old_img.group(0), qr)
    path,label=cfg["mono"]
    mono_old=re.search(r'<p class="mono small" style="margin:0; color:#f39b78">'+re.escape(label)+'</p>', h)
    assert mono_old, (name,label)
    nxt='<div class="nextlinks">'+"".join(f'<a href="{u(pp,c,"cta-"+re.sub(r"[^a-z0-9]+","-",t.lower()).strip("-"))}">{t}</a>' for t,pp in cfg["nxt"])+'</div>'
    h=h.replace(mono_old.group(0), f'<p class="mono small" style="margin:0"><a href="{u(path,c,"cta-link")}">{label}</a></p>{nxt}')
    h=h.replace("grid-template-columns: 1fr 96pt; gap:12pt; align-items:center","grid-template-columns: 1fr 96pt; gap:14pt; align-items:center")
    open(p,"w").write(h); print("linked", name)

# d) document-specific in-text links and TOC anchors
def edit(name, pairs):
    p=f"{B}/{name}.html"; h=open(p).read()
    for a,b in pairs:
        assert a in h,(name,a[:60]); h=h.replace(a,b,1)
    open(p,"w").write(h)
edit("playbook",[
 ('such as the Sthuthi Claude Code Review Checklist,', f'such as the <a href="{u("/blog/claude-code-review-checklist","rollout-playbook","text-review-checklist")}">Sthuthi Claude Code Review Checklist</a>,'),
 ('<h2 style="margin-top:4pt">Why the plan has an assessment checkpoint</h2>','<h2 id="evidence" style="margin-top:4pt">Why the plan has an assessment checkpoint</h2>'),
 ('<h2>Phase 1 · Prepare</h2>','<h2 id="phase1">Phase 1 · Prepare</h2>'),
 ('<h2>Phase 2 · Pilot</h2>','<h2 id="phase2">Phase 2 · Pilot</h2>'),
 ('<h2>Phase 3 · The assessment checkpoint</h2>','<h2 id="phase3">Phase 3 · The assessment checkpoint</h2>'),
 ('<h2>Phase 4 · Expand</h2>','<h2 id="phase4">Phase 4 · Expand</h2>'),
 ('<h2 style="margin-top:0">Who owns what</h2>','<h2 id="roles" style="margin-top:0">Who owns what</h2>'),
 ('<h3>Sources</h3>','<h3 id="sources">Sources</h3>'),
 ('<tr><td>Why the plan has an assessment checkpoint</td>','<tr><td><a href="#evidence">Why the plan has an assessment checkpoint</a></td>'),
 ('<tr><td>Phase 1 · Prepare (days 0–14)</td>','<tr><td><a href="#phase1">Phase 1 · Prepare (days 0–14)</a></td>'),
 ('<tr><td>Phase 2 · Pilot (days 15–45)</td>','<tr><td><a href="#phase2">Phase 2 · Pilot (days 15–45)</a></td>'),
 ('<tr><td>Phase 3 · The assessment checkpoint (days 46–60)</td>','<tr><td><a href="#phase3">Phase 3 · The assessment checkpoint (days 46–60)</a></td>'),
 ('<tr><td>Phase 4 · Expand (days 61–90)</td>','<tr><td><a href="#phase4">Phase 4 · Expand (days 61–90)</a></td>'),
 ('<tr><td>Roles, common mistakes and proof from real cohorts</td>','<tr><td><a href="#roles">Roles, common mistakes and proof from real cohorts</a></td>'),
 ('<tr><td>Sources</td>','<tr><td><a href="#sources">Sources</a></td>'),
 ('<p class="small muted">Excerpt from an approved testimonial. Full case studies: sthuthi-tech.com/case-studies</p>', f'<p class="small muted">Excerpt from an approved testimonial. Full case studies: <a href="{u("/case-studies","rollout-playbook","proof-case-studies")}">sthuthi-tech.com/case-studies</a></p>'),
])
edit("placement-pack",[
 ('<h2 style="margin-top:4pt">What employers now expect</h2>','<h2 id="employers" style="margin-top:4pt">What employers now expect</h2>'),
 ('<h2 style="margin-top:4pt">What students learn and how they\'re assessed</h2>','<h2 id="programme" style="margin-top:4pt">What students learn and how they\'re assessed</h2>'),
 ('<h2 style="margin-top:4pt">How a batch runs, and what we need from you</h2>','<h2 id="batch" style="margin-top:4pt">How a batch runs, and what we need from you</h2>'),
 ('<h2 style="margin-top:4pt">Who we\'ve worked with</h2>','<h2 id="proof" style="margin-top:4pt">Who we\'ve worked with</h2>'),
 ('<h2 style="margin-top:0">Sources</h2>','<h2 id="sources" style="margin-top:0">Sources</h2>'),
 ('<tr><td>What employers now expect</td>','<tr><td><a href="#employers">What employers now expect</a></td>'),
 ('<tr><td>What students learn and how they\'re assessed</td>','<tr><td><a href="#programme">What students learn and how they\'re assessed</a></td>'),
 ('<tr><td>How a batch runs, and what we need from you</td>','<tr><td><a href="#batch">How a batch runs, and what we need from you</a></td>'),
 ('<tr><td>Proof, frequently asked questions and the pilot invitation</td>','<tr><td><a href="#proof">Proof, frequently asked questions and the pilot invitation</a></td>'),
 ('<tr><td>Sources</td>','<tr><td><a href="#sources">Sources</a></td>'),
 ('Sthuthi has certified <b>405 employees</b>', f'Sthuthi has <a href="{u("/case-studies","placement-briefing","proof-case-studies")}">certified <b>405 employees</b></a>'),
 ("Individual students can start with Anthropic's free Claude Code 101 course.", "Individual students can start with Anthropic's free <a href=\"https://academy.claude.com/courses/claude-code-101\">Claude Code 101</a> course."),
])
edit("student-guide",[
 ('<tr><td><b>Claude Code 101</b>','<tr><td><b><a href="https://academy.claude.com/courses/claude-code-101">Claude Code 101</a></b>'),
 ('<tr><td><b>Claude Code in Action</b>','<tr><td><b><a href="https://anthropic.skilljar.com/claude-code-in-action">Claude Code in Action</a></b>'),
])
edit("checklist",[
 ('Paste the pull-request template on page 3 into your repository', f'Paste the <a href="#template">pull-request template on page 3</a> into your repository'),
 ('<h2>Copy into your pull request template</h2>','<h2 id="template">Copy into your pull request template</h2>'),
])
print("done")
