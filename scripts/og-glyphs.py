"""Writes src/lib/og-glyphs.json: Public Sans outlines for the social images (src/lib/og.ts).

Run it again only when the font file or the weights/characters below change:
    python3 -m venv /tmp/og-venv && /tmp/og-venv/bin/pip install fonttools brotli
    /tmp/og-venv/bin/python scripts/og-glyphs.py
"""
import json
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "public/fonts/public-sans-var.woff2"
OUT = ROOT / "src/lib/og-glyphs.json"
WEIGHTS = (420, 650, 750)
CHARS = [chr(c) for c in range(32, 127)] + list("’‘“”–—·…×")

out = {"unitsPerEm": None, "weights": {}}
for weight in WEIGHTS:
    font = instantiateVariableFont(TTFont(FONT), {"wght": weight})
    out["unitsPerEm"] = font["head"].unitsPerEm
    cmap, glyphs, hmtx = font.getBestCmap(), font.getGlyphSet(), font["hmtx"]
    table = {}
    for ch in CHARS:
        name = cmap.get(ord(ch))
        if not name:
            continue
        pen = SVGPathPen(glyphs, ntos=lambda v: str(int(round(v))))
        glyphs[name].draw(pen)
        table[ch] = [hmtx[name][0], pen.getCommands()]
    out["weights"][str(weight)] = table

OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"Wrote {OUT.relative_to(ROOT)}")
