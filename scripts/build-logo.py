# Genera public/logo.svg (testo convertito in tracciati) e public/logo.png
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

NAVY, NAVY2, GOLD = "#0f2f66", "#0a2150", "#c8953e"

def text_path(font_file, text, size, x, y, track, width=None):
    f = TTFont(font_file); gs = f.getGlyphSet(); cmap = f.getBestCmap()
    s = size / f["head"].unitsPerEm
    adv = [f["hmtx"][cmap[ord(c)]][0] * s for c in text]
    if width:  # distribuisce la spaziatura per riempire la larghezza
        track = (width - sum(adv)) / (len(text) - 1)
    out, cx = [], x
    for c, a in zip(text, adv):
        pen = SVGPathPen(gs)
        gs[cmap[ord(c)]].draw(TransformPen(pen, (s, 0, 0, -s, cx, y)))
        out.append((c, pen.getCommands()))
        cx += a + track
    return out, cx - track

W = 640
word, _ = text_path(r"C:\Windows\Fonts\segoeuib.ttf", "ADEKRO", 118, 40, 548, 0, width=560)
wp = "".join(f'<path d="{d}" fill="{GOLD if c=="K" else NAVY}"/>' for c, d in word)
tag, _ = text_path(r"C:\Windows\Fonts\segoeuib.ttf", "SOFTWARE SOLUTIONS", 46, 40, 624, 0, width=560)
tp = "".join(f'<path d="{d}" fill="{NAVY}"/>' for c, d in tag)

ticks = "".join(
    f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{GOLD}" stroke-width="5" stroke-linecap="round"/>'
    for x1, y1, x2, y2 in [(330,52,330,72),(412,86,398,100),(446,168,426,168),(412,250,398,236),(330,284,330,264)])

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} 660" width="{W}" height="660" role="img" aria-label="Adekro Software Solutions">
<circle cx="330" cy="168" r="122" fill="none" stroke="{GOLD}" stroke-width="5"/>
<circle cx="330" cy="168" r="96" fill="none" stroke="{GOLD}" stroke-width="1.6"/>
{ticks}
<!-- corpo a "A" -->
<path d="M252 236 L336 250 L330 300 C372 316 410 348 446 428 L402 428 C376 384 350 364 320 352 L252 428 L196 428 Z" fill="{NAVY}"/>
<path d="M176 420 C240 396 300 370 332 318 L344 326 C310 386 250 416 196 430 Z" fill="{GOLD}"/>
<!-- volto -->
<path d="M296 200 L336 230 L340 262 L300 252 Z" fill="{NAVY2}"/>
<path d="M372 150 L378 170 L400 198 L390 204 L394 214 L386 220 L388 234 C380 254 358 260 338 254 L334 232 L300 176 Z" fill="{NAVY2}"/>
<path d="M352 180 L374 186 L358 192 Z" fill="#fff"/>
<!-- cimiero -->
<path d="M346 74 C330 24 250 14 190 70 C236 52 280 62 300 84 Z" fill="{NAVY}"/>
<path d="M326 52 C290 28 240 32 212 54" fill="none" stroke="{GOLD}" stroke-width="5" stroke-linecap="round"/>
<!-- elmo -->
<path d="M240 222 C226 130 270 72 340 72 C372 76 384 112 376 152 C340 160 310 176 290 206 L278 240 L244 242 Z" fill="{NAVY}"/>
<path d="M376 152 C340 160 310 176 290 206" fill="none" stroke="{GOLD}" stroke-width="5" stroke-linecap="round"/>
<path d="M248 150 C262 104 300 86 344 94" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
<!-- scritta -->
{wp}
<g>{tp}</g>
</svg>'''
open(r"C:\pj\promoadekro\public\logo.svg", "w", encoding="utf-8").write(svg)
