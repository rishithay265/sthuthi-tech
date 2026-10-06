import sys, qrcode
from qrcode.constants import ERROR_CORRECT_H
from PIL import Image
sys.path.insert(0, sys.argv[1]); from links import *
B=sys.argv[1]
mark=Image.open(f"{B}/img/mark.png").convert("RGBA")
def make(name, url):
    q=qrcode.QRCode(error_correction=ERROR_CORRECT_H, box_size=12, border=2); q.add_data(url); q.make(fit=True)
    img=q.make_image(fill_color="#14181c", back_color="white").convert("RGBA")
    w=img.size[0]; s=int(w*0.22)
    pad=Image.new("RGBA",(s+16,s+16),"white"); m=mark.resize((s,s)); pad.alpha_composite(m,(8,8))
    img.alpha_composite(pad,((w-pad.size[0])//2,(w-pad.size[1])//2))
    img.save(f"{B}/img/qr-{name}.png"); return url
targets={
 "checklist-cta": u(CONTACT_TEAM,"review-checklist","cta-qr"),
 "playbook-cta": u(CONTACT_TEAM,"rollout-playbook","cta-qr"),
 "student-cta": u("/certifications/claude-code-students","student-portfolio-guide","cta-qr"),
 "placement-cta": u(CONTACT_STUDENTS,"placement-briefing","cta-qr"),
 "casepack-cta": u(CONTACT_TEAM,"case-study-pack","cta-qr"),
}
for slug in ["shelvey-ai","amro-agentic-ai","kenect-ai","the-payzon"]:
    targets[f"case-{slug}"]=u(f"/case-studies/{slug}","case-study-pack",f"case-{slug}")
for k,v in targets.items(): make(k,v); print(k, v)
