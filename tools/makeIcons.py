#!/usr/bin/env python3
"""makeIcons.py — genera le icone di NutriAI: tre anelli (calorie, proteine, carboidrati) con una mela al centro.
Uso:
  python3 tools/makeIcons.py <cartella_web_icons>            -> icone per la versione web
  python3 tools/makeIcons.py <cartella_web_icons> <res_android> -> anche le icone adattive Android (mipmap-*)
"""
import sys, os, math
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageChops

S = 1536  # tela di disegno (poi ridotta con antialias)

def lerp(a, b, t): return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(len(a)))

# Palette
BG_A, BG_B, GLOW = (22, 14, 52), (5, 7, 18), (92, 70, 230)
RINGS = [  # (colore inizio, colore fine, ampiezza in gradi)
    ((54, 240, 214), (70, 170, 255), 300),    # calorie  (teal -> azzurro)
    ((150, 120, 255), (225, 110, 245), 250),  # proteine (viola -> magenta)
    ((255, 190, 90), (255, 110, 120), 200),   # carboidrati (ambra -> corallo)
]
APPLE, LEAF = (248, 250, 255), (70, 235, 190)


def background(size=S):
    """Sfondo: gradiente diagonale scuro con un alone viola dietro agli anelli."""
    diag = Image.linear_gradient("L").resize((size, size))   # sfumatura verticale (niente bande diagonali)
    base = Image.composite(Image.new("RGB", (size, size), BG_B), Image.new("RGB", (size, size), BG_A), diag)
    halo = ImageOps.invert(Image.radial_gradient("L")).resize((size, size))
    halo = halo.point(lambda v: int(v * 0.50))
    return Image.composite(Image.new("RGB", (size, size), GLOW), base, halo)


def apple_layer(cx, cy, r):
    """Mela stilizzata: corpo a due lobi, incavo in cima, foglia e picciolo. r = raggio del corpo."""
    lay = Image.new("RGBA", (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    for dx in (-0.30, 0.30):                                    # due lobi
        d.ellipse([cx + dx * r - 0.78 * r, cy - 0.70 * r, cx + dx * r + 0.78 * r, cy + 0.92 * r], fill=APPLE + (255,))
    d.ellipse([cx - 0.78 * r, cy - 0.20 * r, cx + 0.78 * r, cy + 1.00 * r], fill=APPLE + (255,))
    notch = Image.new("L", (S, S), 0); nd = ImageDraw.Draw(notch)  # incavo superiore (trasparente)
    nd.ellipse([cx - 0.20 * r, cy - 0.98 * r, cx + 0.20 * r, cy - 0.46 * r], fill=255)
    lay.putalpha(ImageChops.subtract(lay.getchannel("A"), notch))
    d = ImageDraw.Draw(lay)
    d.line([(cx, cy - 0.60 * r), (cx + 0.07 * r, cy - 1.02 * r)], fill=(120, 90, 70, 255), width=max(4, int(r * 0.09)))  # picciolo
    leaf = Image.new("RGBA", (S, S), (0, 0, 0, 0)); ld = ImageDraw.Draw(leaf)
    lx, ly = cx + 0.46 * r, cy - 0.86 * r
    ld.ellipse([lx - 0.42 * r, ly - 0.17 * r, lx + 0.42 * r, ly + 0.17 * r], fill=LEAF + (255,))
    leaf = leaf.rotate(28, resample=Image.BICUBIC, center=(lx, ly))
    lay.alpha_composite(leaf)
    return lay


def foreground(scale):
    """Livello trasparente con anelli + mela. scale = diametro esterno rispetto alla tela."""
    fg = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    cx = cy = S // 2
    R = S * scale / 2
    w = R * 0.165; gap = R * 0.055
    radius = R
    ring = Image.new("RGBA", (S, S), (0, 0, 0, 0)); rd = ImageDraw.Draw(ring)
    for c0, c1, sweep in RINGS:
        mid = radius - w / 2
        box = [cx - radius, cy - radius, cx + radius, cy + radius]
        rd.ellipse(box, outline=(255, 255, 255, 26), width=int(w))             # binario tenue
        start, n = -90, 160
        for i in range(n):
            a0 = start + sweep * i / n; a1 = start + sweep * (i + 1) / n + 0.7
            rd.arc(box, a0, a1, fill=lerp(c0, c1, i / (n - 1)) + (255,), width=int(w))
        for ang, col in ((start, c0), (start + sweep, c1)):                     # estremità arrotondate
            x = cx + mid * math.cos(math.radians(ang)); y = cy + mid * math.sin(math.radians(ang))
            rd.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=col + (255,))
        radius -= w + gap
    glow = ring.filter(ImageFilter.GaussianBlur(S * 0.012))                    # bagliore morbido
    glow.putalpha(glow.getchannel("A").point(lambda v: int(v * 0.55)))
    fg.alpha_composite(glow); fg.alpha_composite(ring)
    fg.alpha_composite(apple_layer(cx, cy + radius * 0.06, radius * 0.86))
    return fg


def compose(scale, mask=None):
    img = background().convert("RGBA"); img.alpha_composite(foreground(scale))
    if mask: img.putalpha(mask)
    return img


def rounded_mask(round_icon=False):
    m = Image.new("L", (S, S), 0); d = ImageDraw.Draw(m)
    if round_icon: d.ellipse([0, 0, S - 1, S - 1], fill=255)
    else: d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=255)
    return m


def save(img, path, size):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.resize((size, size), Image.LANCZOS).save(path)


def web_icons(out):
    full = compose(0.80)                       # "any": disegno ampio, angoli arrotondati
    save(compose(0.80, rounded_mask()), os.path.join(out, "icon-512.png"), 512)
    save(compose(0.80, rounded_mask()), os.path.join(out, "icon-192.png"), 192)
    save(compose(0.62), os.path.join(out, "icon-maskable-512.png"), 512)   # maskable: zona sicura
    save(full.convert("RGB"), os.path.join(out, "apple-touch-icon.png"), 180)


def android_icons(res):
    # Icona adattiva (Android 8+): sfondo e primo piano separati; il primo piano sta nel 66% centrale.
    layers = {"mdpi": 108, "hdpi": 162, "xhdpi": 216, "xxhdpi": 324, "xxxhdpi": 432}
    legacy = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
    bg, fg = background().convert("RGBA"), foreground(0.60)
    sq, rd = compose(0.78, rounded_mask()), compose(0.78, rounded_mask(True))
    for d in layers:
        folder = os.path.join(res, f"mipmap-{d}")
        save(bg, os.path.join(folder, "ic_launcher_background.png"), layers[d])
        save(fg, os.path.join(folder, "ic_launcher_foreground.png"), layers[d])
        save(sq, os.path.join(folder, "ic_launcher.png"), legacy[d])
        save(rd, os.path.join(folder, "ic_launcher_round.png"), legacy[d])
    any26 = os.path.join(res, "mipmap-anydpi-v26"); os.makedirs(any26, exist_ok=True)
    xml = ('<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
           '    <background android:drawable="@mipmap/ic_launcher_background"/>\n'
           '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n</adaptive-icon>\n')
    for name in ("ic_launcher.xml", "ic_launcher_round.xml"):
        open(os.path.join(any26, name), "w").write(xml)


if __name__ == "__main__":
    web_icons(sys.argv[1])
    if len(sys.argv) > 2: android_icons(sys.argv[2])
    print("icone create")
