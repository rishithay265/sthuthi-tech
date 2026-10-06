#!/bin/zsh
# usage: render.sh name   (renders name.html -> name.pdf and page PNGs)
B=${0:a:h}; cd $B
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer --run-all-compositor-stages-before-draw --virtual-time-budget=8000 --print-to-pdf="$B/$1.pdf" "file://$B/$1.html" 2>/dev/null
mkdir -p $B/qa; rm -f $B/qa/$1-*.png
osascript -l JavaScript <<JXA
ObjC.import("PDFKit"); ObjC.import("AppKit");
var d=\$.PDFDocument.alloc.initWithURL(\$.NSURL.fileURLWithPath("$B/$1.pdf"));
var n=d.pageCount;
for (var i=0;i<n;i++){ var p=d.pageAtIndex(i); var img=p.thumbnailOfSizeForBox(\$.NSMakeSize(900,1273), 1);
 var rep=\$.NSBitmapImageRep.imageRepWithData(img.TIFFRepresentation);
 var png=rep.representationUsingTypeProperties(\$.NSBitmapImageFileTypePNG, \$({}));
 png.writeToFileAtomically("$B/qa/$1-"+(i+1)+".png", true); }
"pages: "+n
JXA
