#!/usr/bin/env python3
"""makeIcons.py — disegna l'icona di NutriAI (anello di avanzamento + foglia, stile sobrio) con cairo.
Uso (solo in locale, le icone generate sono già nel repository):
  python3 tools/makeIcons.py <cartella_web_icons> <res_android>
Richiede:  pip install cairocffi
"""
import sys, os, math
import cairocffi as cairo

S = 1024
BG_TOP, BG_BOT = (0.047, 0.075, 0.110), (0.027, 0.043, 0.067)       # blu notte
TEAL, VIOLET = (0.18, 0.83, 0.75), (0.55, 0.40, 0.95)
WHITE = (0.96, 0.98, 1.0)


def new(size=S):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size)
    return s, cairo.Context(s)


def draw_background(c, size=S):
    g = cairo.LinearGradient(0, 0, size * 0.3, size)
    g.add_color_stop_rgb(0, *BG_TOP); g.add_color_stop_rgb(1, *BG_BOT)
    c.set_source(g); c.paint()


def draw_mark(c, scale, size=S):
    """Anello 290° con sfumatura teal→viola e foglia bianca al centro. scale = diametro esterno / tela."""
    cx = cy = size / 2; R = size * scale / 2; w = R * 0.15; r = R - w / 2
    c.set_line_width(w); c.set_source_rgba(1, 1, 1, 0.08)                      # binario tenue
    c.arc(cx, cy, r, 0, 2 * math.pi); c.stroke()
    g = cairo.LinearGradient(cx - R, cy - R, cx + R, cy + R)                  # arco di avanzamento
    g.add_color_stop_rgb(0, *TEAL); g.add_color_stop_rgb(1, *VIOLET)
    c.set_source(g); c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_width(w)
    c.arc(cx, cy, r, math.radians(-90 + 14), math.radians(-90 + 14 + 290)); c.stroke()
    L = (R - w) * 0.56                                                          # foglia
    c.save(); c.translate(cx + L * 0.02, cy - L * 0.04); c.rotate(math.radians(38)); c.scale(L, L)
    c.move_to(0, 0.92)
    c.curve_to(-1.00, 0.40, -0.72, -0.62, 0.04, -1.08)      # lato sinistro
    c.curve_to(0.98, -0.42, 0.88, 0.66, 0, 0.92)            # lato destro, più pieno
    c.close_path(); c.set_source_rgb(*WHITE); c.fill()
    c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_width(0.10)   # piccolo gambo
    c.move_to(0, 0.85); c.line_to(-0.10, 1.22); c.stroke()
    c.set_line_cap(cairo.LINE_CAP_ROUND)                     # nervatura centrale (incisa)
    c.set_line_width(0.075); c.set_source_rgb(*BG_BOT)
    c.move_to(0.0, 0.70); c.curve_to(0.02, 0.2, 0.03, -0.3, 0.05, -0.68); c.stroke()
    c.restore()


def surface_to(s, path, size):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if size == S: s.write_to_png(path); return
    t, c = new(size); c.scale(size / S, size / S)
    p = cairo.SurfacePattern(s); p.set_filter(cairo.FILTER_BEST); c.set_source(p); c.paint()
    t.write_to_png(path)


def icon(scale, shape):     # shape: "square" (angoli arrotondati), "round", None (pieno)
    s, c = new()
    if shape == "round": c.arc(S / 2, S / 2, S / 2, 0, 2 * math.pi); c.clip()
    elif shape == "square":
        r = S * 0.22
        c.new_sub_path()
        for cxx, cyy, a in ((S - r, r, -90), (S - r, S - r, 0), (r, S - r, 90), (r, r, 180)):
            c.arc(cxx, cyy, r, math.radians(a), math.radians(a + 90))
        c.close_path(); c.clip()
    draw_background(c); draw_mark(c, scale)
    return s


def layer(kind):
    s, c = new()
    if kind == "bg": draw_background(c)
    else: draw_mark(c, 0.60)       # primo piano adattivo: dentro il 66% centrale
    return s


def web_icons(out):
    surface_to(icon(0.76, "square"), os.path.join(out, "icon-512.png"), 512)
    surface_to(icon(0.76, "square"), os.path.join(out, "icon-192.png"), 192)
    surface_to(icon(0.60, None), os.path.join(out, "icon-maskable-512.png"), 512)
    surface_to(icon(0.76, None), os.path.join(out, "apple-touch-icon.png"), 180)


def android_icons(res):
    layers = {"mdpi": 108, "hdpi": 162, "xhdpi": 216, "xxhdpi": 324, "xxxhdpi": 432}
    legacy = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
    bg, fg, sq, rd = layer("bg"), layer("fg"), icon(0.74, "square"), icon(0.74, "round")
    for d in layers:
        f = os.path.join(res, f"mipmap-{d}")
        surface_to(bg, os.path.join(f, "ic_launcher_background.png"), layers[d])
        surface_to(fg, os.path.join(f, "ic_launcher_foreground.png"), layers[d])
        surface_to(sq, os.path.join(f, "ic_launcher.png"), legacy[d])
        surface_to(rd, os.path.join(f, "ic_launcher_round.png"), legacy[d])
    any26 = os.path.join(res, "mipmap-anydpi-v26"); os.makedirs(any26, exist_ok=True)
    xml = ('<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
           '    <background android:drawable="@mipmap/ic_launcher_background"/>\n'
           '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n</adaptive-icon>\n')
    for n in ("ic_launcher.xml", "ic_launcher_round.xml"):
        open(os.path.join(any26, n), "w").write(xml)


if __name__ == "__main__":
    web_icons(sys.argv[1])
    if len(sys.argv) > 2: android_icons(sys.argv[2])
    print("icone create")
