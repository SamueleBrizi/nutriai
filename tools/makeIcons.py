#!/usr/bin/env python3 -I
"""makeIcons.py — genera le icone dell'app (anello calorie teal→viola su sfondo scuro). Uso: python3 -I tools/makeIcons.py <cartella_out>"""
import sys, os, math
from PIL import Image, ImageDraw
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
S = 1024  # disegno a 1024 e poi riduzione (antialias)
def lerp(a,b,t): return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))
TEAL, PURPLE, BG = (61,232,223), (155,125,255), (7,8,15)
def draw(maskable):
    img = Image.new("RGB",(S,S),BG)
    d = ImageDraw.Draw(img)
    # alone sfumato
    for y in range(S):
        t = y/S; d.line([(0,y),(S,y)], fill=lerp((13,16,24),(24,18,46),t))
    scale = 0.62 if maskable else 0.80          # le icone maskable tengono il disegno nella zona sicura (80%)
    r_out = int(S*scale/2); w = int(r_out*0.30); cx = cy = S//2
    ring = Image.new("RGBA",(S,S),(0,0,0,0)); rd = ImageDraw.Draw(ring)
    rd.ellipse([cx-r_out,cy-r_out,cx+r_out,cy+r_out], outline=(34,40,64,255), width=w)       # binario
    # arco 78% con gradiente: segmenti piccoli
    start, sweep = -90, 280
    n = 140
    for i in range(n):
        a0 = start + sweep*i/n; a1 = start + sweep*(i+1)/n + 0.6
        col = lerp(TEAL,PURPLE,i/(n-1)) + (255,)
        rd.arc([cx-r_out,cy-r_out,cx+r_out,cy+r_out], a0, a1, fill=col, width=w)
    for ang, col in ((start, TEAL), (start+sweep, PURPLE)):                                   # estremità arrotondate
        x = cx + (r_out - w/2)*math.cos(math.radians(ang)); y = cy + (r_out - w/2)*math.sin(math.radians(ang))
        rd.ellipse([x-w/2,y-w/2,x+w/2,y+w/2], fill=col+(255,))
    img.paste(ring,(0,0),ring)
    # foglia al centro
    lf = Image.new("RGBA",(S,S),(0,0,0,0)); ld = ImageDraw.Draw(lf)
    L = int(r_out*0.62)
    pts = []
    for i in range(0,181,3):                                         # profilo foglia: due archi
        t = math.radians(i); pts.append((cx + L*0.9*math.cos(t - math.pi/2)*0.55, cy - L + L*2*i/180))
    leaf = [(cx, cy-L)]
    for i in range(0,101):
        t = i/100; leaf.append((cx + L*0.62*math.sin(math.pi*t)**0.9, cy - L + 2*L*t))
    for i in range(100,-1,-1):
        t = i/100; leaf.append((cx - L*0.62*math.sin(math.pi*t)**0.9, cy - L + 2*L*t))
    ld.polygon(leaf, fill=(240,244,252,255))
    ld.line([(cx, cy-L*0.7),(cx, cy+L*0.95)], fill=(34,40,64,255), width=max(6,int(L*0.06)))
    lf = lf.rotate(-35, resample=Image.BICUBIC, center=(cx,cy))
    img.paste(lf,(0,0),lf)
    return img
def save(img, name, size): img.resize((size,size), Image.LANCZOS).save(os.path.join(OUT,name))
a, m = draw(False), draw(True)
save(a,"icon-512.png",512); save(a,"icon-192.png",192); save(m,"icon-maskable-512.png",512); save(m,"apple-touch-icon.png",180)
print("icone create in", OUT)
