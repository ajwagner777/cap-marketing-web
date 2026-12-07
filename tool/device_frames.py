"""device_frames.py RAW_DIR OUT_DIR [WIDTH]

The apps' raw store screenshots (icons/app-icons/<app>/screenshots/raw in
hoa-autopilot: <app>-<ios|android>-NN-<name>.png) drawn inside a phone on a
transparent background: an iPhone (rounded titanium frame, Dynamic Island) for
the iOS captures, an Android phone (slimmer frame, punch-hole camera) for the
Android ones. Writes <app>-<ios|android>-NN.png, WIDTH pixels wide (default 720).
"""
import os, re, sys
from PIL import Image, ImageDraw, ImageFilter

RAW, OUT = sys.argv[1], sys.argv[2]
WIDTH = int(sys.argv[3]) if len(sys.argv) > 3 else 720
SS = 2  # draw at twice the size, then shrink, for smooth edges

# Proportions of the screen's width.
STYLE = {
    'ios': dict(bezel=0.045, rim=0.012, radius=0.165, body=(0x2a, 0x2d, 0x2f), rim_col=(0x8e, 0x92, 0x96), inner=(0x05, 0x06, 0x06),
                buttons=[('l', 0.155, 0.035), ('l', 0.215, 0.07), ('l', 0.30, 0.07), ('r', 0.25, 0.10)]),
    'android': dict(bezel=0.032, rim=0.008, radius=0.085, body=(0x1d, 0x21, 0x1f), rim_col=(0x5c, 0x63, 0x60), inner=(0x05, 0x06, 0x06),
                    buttons=[('r', 0.17, 0.06), ('r', 0.27, 0.12)]),
}


def frame(shot: Image.Image, plat: str) -> Image.Image:
    st = STYLE[plat]
    sw = WIDTH * SS
    # Leave room either side for the buttons.
    side = int(sw * 0.012)
    bez = int(sw * st['bezel'])
    rim = int(sw * st['rim'])
    scr_w = sw - 2 * (bez + side)
    scr_h = round(shot.height * scr_w / shot.width)
    W, H = sw, scr_h + 2 * bez
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    body = [side, 0, W - side - 1, H - 1]
    R = int(scr_w * st['radius']) + bez
    # Buttons sit under the body's edge.
    for edge, top, length in st['buttons']:
        y0, y1 = int(H * top), int(H * (top + length))
        x0, x1 = (0, side + 4 * SS) if edge == 'l' else (W - side - 4 * SS, W - 1)
        d.rounded_rectangle([x0, y0, x1, y1], radius=side, fill=st['rim_col'])
    # The metal edge, the body and the black border round the glass.
    d.rounded_rectangle(body, radius=R, fill=st['rim_col'])
    d.rounded_rectangle([body[0] + rim, rim, body[2] - rim, H - 1 - rim], radius=R - rim, fill=st['body'])
    inner = int(bez * 0.55)
    d.rounded_rectangle([body[0] + inner, inner, body[2] - inner, H - 1 - inner], radius=R - inner, fill=st['inner'])
    # The screen.
    x, y = side + bez, bez
    r = int(scr_w * st['radius'])
    pic = shot.convert('RGBA').resize((scr_w, scr_h), Image.LANCZOS)
    mask = Image.new('L', (scr_w, scr_h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, scr_w - 1, scr_h - 1], radius=r, fill=255)
    im.paste(pic, (x, y), mask)
    # The camera.
    if plat == 'ios':
        iw, ih = int(scr_w * 0.30), int(scr_w * 0.085)
        top = y + int(scr_w * 0.027)
        d.rounded_rectangle([x + (scr_w - iw) // 2, top, x + (scr_w + iw) // 2, top + ih], radius=ih // 2, fill=(0, 0, 0))
    else:
        cr = int(scr_w * 0.022)
        cx, cy = x + scr_w // 2, y + int(scr_w * 0.035)
        d.ellipse([cx - cr, cy - cr, cx + cr, cy + cr], fill=(0, 0, 0))
    # A faint highlight along the rim.
    hl = Image.new('L', (W, H), 0)
    ImageDraw.Draw(hl).rounded_rectangle(body, radius=R, outline=255, width=max(2, SS))
    hl = hl.filter(ImageFilter.GaussianBlur(SS))
    hl = Image.composite(hl, Image.new('L', (W, H), 0), im.getchannel('A')).point(lambda v: v * 3 // 10)
    im.paste((255, 255, 255, 70), (0, 0), hl)
    return im.resize((W // SS, H // SS), Image.LANCZOS)


os.makedirs(OUT, exist_ok=True)
for f in sorted(os.listdir(RAW)):
    m = re.match(r'(member|staff)-(ios|android)-(\d\d)-(.+)\.png$', f)
    if not m:
        continue
    app, plat, nn, _ = m.groups()
    out = os.path.join(OUT, f'{app}-{plat}-{nn}.png')
    frame(Image.open(os.path.join(RAW, f)), plat).save(out, optimize=True)
    print(out, os.path.getsize(out) // 1024, 'KB')
