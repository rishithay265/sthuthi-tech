import sys,glob
from PIL import Image
B,name=sys.argv[1],sys.argv[2]
files=sorted(glob.glob(f"{B}/qa/{name}-*.png"), key=lambda p:int(p.rsplit('-',1)[1][:-4]))
ims=[Image.open(f) for f in files]; w,h=450,637
per=4
for k in range(0,len(ims),per):
    s=Image.new('RGB',(w*per+10*(per-1),h),'#888')
    for i,im in enumerate(ims[k:k+per]): s.paste(im.resize((w,h)),(i*(w+10),0))
    s.save(f"{B}/qa/{name}-sheet{k//per+1}.png")
print(len(ims))
