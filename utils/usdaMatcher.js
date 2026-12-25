/* usdaMatcher.js — secondo livello: ciò che i piatti curati non riconoscono viene cercato nel database USDA.
   Il testo residuo viene spezzato in segmenti "quantità + nome". */
import { searchFoods } from "./searchEngine.js";
import { makeItem } from "./mealMath.js";
import { parseNumber, UNITS } from "./quantity.js";
import { IT_STATE, USDA_PORTIONS } from "../data/translations/itEn.js";

const SEP = new Set(["e","con","piu","and","plus","poi"]);
const NOISE = new Set(["di","del","della","dello","dei","delle","al","alla","allo","il","lo","la","le","un","uno","una","d","in","da","a","the","of"]);

export function segmentLeftover(text) {
  const toks = text.replace(/(\d)([a-z])/g,"$1 $2").split(" ").filter(Boolean);
  const segs = [];
  let cur = { words:[], qty:null, unit:null };
  const flush = () => { if (cur.words.length || cur.qty!=null) segs.push(cur); cur = { words:[], qty:null, unit:null }; };
  for (let i=0;i<toks.length;i++) {
    const t = toks[i];
    if (SEP.has(t)) { flush(); continue; }
    const n = parseNumber(t);
    if (n!=null && !(t==="un"||t==="uno"||t==="una") || (n!=null && toks[i+1] && !(toks[i+1] in UNITS) && (t==="un"||t==="uno"||t==="una"))) {
      flush();
      cur.qty = n;
      if (toks[i+1] && toks[i+1] in UNITS) { cur.unit = toks[i+1]; i++; }
      continue;
    }
    if (n!=null) { flush(); cur.qty = n; if (toks[i+1] && toks[i+1] in UNITS) { cur.unit=toks[i+1]; i++; } continue; }
    if (t in UNITS && cur.words.length && cur.qty==null) { /* "pollo g" improbabile */ continue; }
    if (NOISE.has(t) && !cur.words.length) continue;
    cur.words.push(t);
  }
  flush();
  /* quantità finale rimasta senza nome ("pollo 150 g") -> assegnata al segmento precedente senza quantità */
  const merged = [];
  for (const s of segs) {
    if (!s.words.length && merged.length && merged[merged.length-1].qty==null) { merged[merged.length-1].qty=s.qty; merged[merged.length-1].unit=s.unit; }
    else if (s.words.length) merged.push(s);
  }
  return merged;
}

export function matchUsda(leftover) {
  const items = [], unmatched = [];
  for (const seg of segmentLeftover(leftover)) {
    const words = seg.words.filter(w => !IT_STATE[w]);          // "cotta", "crudo"… da soli non sono un alimento
    if (!words.length) continue;
    const query = words.join(" ");
    const hit = searchFoods(query, 1)[0];
    if (!hit) { unmatched.push(query); continue; }
    let grams;
    if (seg.qty!=null && seg.unit) grams = seg.qty * UNITS[seg.unit];
    else if (seg.qty!=null && seg.qty>=10) grams = seg.qty;                              // "pollo 200": ≥10 senza unità = grammi
    else if (seg.qty!=null)        grams = seg.qty * (USDA_PORTIONS[hit.cat] || 100);   // numero piccolo = N porzioni standard
    else                           grams = USDA_PORTIONS[hit.cat] || 100;
    items.push(makeItem({ label: hit.name, grams, v: hit, refGrams: 100, source: "usda" }));
  }
  return { items, unmatched };
}
