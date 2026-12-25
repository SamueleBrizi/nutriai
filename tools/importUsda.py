#!/usr/bin/env python3 -I
"""importUsda.py — converte il dataset tempo-food-db (USDA SR Legacy, CC-BY-4.0) in moduli JS compatti.
Uso: python3 -I tools/importUsda.py <tempolife-foods.json> <cartella_output>
Filtri: duplicati (nome normalizzato), coerenza Atwater (4P+4C+9F vs kcal; tolleranza larga,
ignorata per bevande alcoliche e spezie), valori fuori scala, categoria 'Eesti toidud' (duplicati di piatti generici)."""
import json, re, sys, os

SRC, OUT = sys.argv[1], sys.argv[2]
CAT = {  # categoria estone -> chiave
 'Liha ja linnuliha':'carne','Köögivili':'verdura','Leivad ja pagarittooted':'pane','Valmistoidud':'piatti',
 'Puuviljad ja marjad':'frutta','Magustoidud ja küpsetised':'dolci','Joogid':'bevande','Piimatooted':'latticini',
 'Kaunviljad':'legumi','Kala ja mereannid':'pesce','Rasvad ja õlid':'grassi','Hommikusöögid':'colazione',
 'Teravili ja pasta':'cereali','Pähklid ja seemned':'secca','Supid':'zuppe','Snäkid ja suupisti':'snack',
 'Snäkid ja suupisted':'snack','Kartulid ja mugulad':'tuberi','Kastmed ja maitsed':'salse',
 'Vürtsid ja maitseained':'spezie','Munad':'uova','Salatid':'insalate'}
d = json.load(open(SRC))
seen, rows, dropped = set(), [], {'dup':0,'atwater':0,'range':0,'eesti':0}
def norm(n):
    n = n.lower()
    n = re.sub(r',?\s*(with|without)\s+(added\s+)?salt\b','',n)
    n = re.sub(r',?\s*(drained solids|solids and liquids?)\b','',n)
    return re.sub(r'[^a-z0-9]+',' ',n).strip()
for r in d:
    if r['category']=='Eesti toidud': dropped['eesti']+=1; continue
    k = CAT.get(r['category'])
    if not k: continue
    try: kc,p,c,f = (float(r[x]) for x in ('kcal_per_100g','protein_g','carbs_g','fat_g'))
    except Exception: continue
    fib = float(r.get('fiber_g') or 0)
    if kc<0 or kc>905 or p<0 or c<0 or f<0 or p+c+f>102: dropped['range']+=1; continue
    est = 4*p+4*c+9*f
    if k not in ('bevande','spezie') and abs(est-kc) > max(0.25*kc, 30): dropped['atwater']+=1; continue
    key = norm(r['name'])
    if key in seen: dropped['dup']+=1; continue
    seen.add(key)
    rows.append((k, re.sub(r'\s+',' ',r['name']).strip(), round(kc), round(p,1), round(c,1), round(f,1), round(fib,1)))
by = {}
for x in rows: by.setdefault(x[0],[]).append(x[1:])
os.makedirs(OUT, exist_ok=True)
for k, lst in by.items():
    name = 'USDA_'+k.upper()
    body = ',\n'.join('  '+json.dumps(v, ensure_ascii=False) for v in lst)
    open(f'{OUT}/{k}.js','w').write(
      f"/* {k}.js — alimenti USDA ({len(lst)}). Riga = [nome EN, kcal, proteine, carboidrati, grassi, fibre] per 100g.\n"
      f"   Fonte: TempoLife (tempolife.app), CC-BY-4.0, da USDA SR Legacy (pubblico dominio). Generato da tools/importUsda.py */\n"
      f"window.{name} = [\n{body}\n];\n")
open(f'{OUT}/index.js','w').write(
 "/* index.js — registro delle categorie USDA e attribuzione. Dati caricati come script semplici (non Babel) per velocità. */\n"
 "window.USDA_CATEGORIES = " + json.dumps(list(by.keys())) + ";\n"
 "window.USDA_ATTRIBUTION = \"Dati nutrizionali: TempoLife (tempolife.app), licenza CC-BY-4.0, derivati da USDA FoodData Central SR Legacy.\";\n")
print({k:len(v) for k,v in by.items()}, 'tot', len(rows), dropped)
