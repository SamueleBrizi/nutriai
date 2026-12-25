/* nutritionEngine.js — riconosce alimenti nel testo libero e calcola ingredienti e totali. Tutto locale, gratis.

   Scale: weight = valori per 100 g (numero senza unità = N porzioni standard); piece = valori per UN pezzo da pieceGrams
   (numero senza unità = N pezzi). Numero con unità (g, gr, grammi, ml) = grammi espliciti.
   Livelli: 1) piatti/alimenti curati  2) database USDA (dizionario IT->EN) per ciò che resta.
   Crudo/cotto: entry.cooked (valori da cotto) si attiva con "cotto/grigliato/al forno…"; entry.dry (pasta, riso a secco)
   per grammature esplicite ≤ maxGrams. */
import { FOOD_DB } from "../data/foods/index.js";
import { normalizeText, escapeRegex } from "./textUtils.js";
import { cleanText } from "./textCleaner.js";
import { makeItem, withGrams, sumItems } from "./mealMath.js";
import { applySauce } from "./modifiers.js";
import { matchUsda } from "./usdaMatcher.js";

const COOK_WORDS = ["cotto","cotta","grigliato","grigliata","alla griglia","alla piastra","arrosto","al forno","lesso","lessato","bollito","in padella","fritto","fritta","brasato","stufato"];
const COOKED_ANY = /\b(cott[aoie]|bollit[aoie]|lessat[aoie])\b/;
const FOOD_PAIRS = FOOD_DB.flatMap(entry => {
  const base = entry.aliases.map(a => ({ alias: normalizeText(a), entry, cooked: false }));
  if (!entry.cooked) return base;
  const variants = entry.aliases.flatMap(a => COOK_WORDS.map(w => ({ alias: normalizeText(`${a} ${w}`), entry, cooked: true })));
  return [...base, ...variants];
}).sort((a, b) => b.alias.length - a.alias.length);

const num = (s) => parseFloat(String(s).replace(",", "."));

export function analyzeLocal(text) {
  const { text: norm, sauce } = cleanText(text);
  let remaining = " " + norm + " ";
  const found = [];   // { idx, explicit, entry, v, refGrams, label, isPiece }

  for (const { alias, entry, cooked } of FOOD_PAIRS) {
    if (!alias) continue;
    const re = new RegExp(`(\\d+(?:[.,]\\d+)?)?\\s*(g|gr|grammi|ml)?\\s*\\b${escapeRegex(alias)}\\b\\s*(\\d+(?:[.,]\\d+)?)?\\s*(g|gr|grammi|ml)?`);
    const m = remaining.match(re);
    if (!m) continue;
    const [full, ln, lu, tn, tu] = m;
    const isPiece = entry.kind !== "weight";
    const refGrams = isPiece ? (entry.pieceGrams || 100) : 100;

    let grams = null, count = null;
    if (ln && lu) grams = num(ln); else if (tn && tu) grams = num(tn);
    else if (ln) count = num(ln); else if (tn) count = num(tn);
    const explicit = grams != null;

    let v = entry, label = entry.label;
    if (entry.cooked) { if (cooked) { v = entry.cooked; label += " (cotto)"; } else label += " (crudo)"; }
    found.push({ idx: m.index, explicit, count, grams, entry, v, refGrams, label, isPiece, cooked });
    remaining = remaining.slice(0, m.index) + " ".repeat(full.length) + remaining.slice(m.index + full.length);   // posizioni stabili
  }

  /* quantità "orfane" (es. "tortellini ricotta e spinaci circa 150g"): vanno all'alimento precedente senza grammi */
  const orphanRe = /(\d+(?:[.,]\d+)?)\s*(g|gr|grammi|ml)\b/g;
  let o;
  while ((o = orphanRe.exec(remaining))) {
    const target = found.filter(f => !f.explicit && f.idx < o.index).sort((a, b) => b.idx - a.idx)[0]
                || found.filter(f => !f.explicit).sort((a, b) => a.idx - b.idx)[0];
    if (!target) continue;                       // nessun alimento curato a cui attaccarla: la gestisce il livello USDA
    target.grams = num(o[1]); target.explicit = true;
    remaining = remaining.slice(0, o.index) + " ".repeat(o[0].length) + remaining.slice(o.index + o[0].length);
  }

  let items = found.sort((a, b) => a.idx - b.idx).map(f => {
    let grams = f.grams;
    if (grams == null) {
      /* "pollo 200" senza unità: per un piatto a peso un numero ≥ 20 sono grammi, non 200 porzioni */
      if (f.count != null && !f.isPiece && f.count >= 20) { grams = f.count; f.explicit = true; }
      else if (f.count != null) grams = f.isPiece ? f.count * f.refGrams : f.count * (f.entry.portion || 100);
      else grams = f.isPiece ? (f.entry.defaultCount || 1) * f.refGrams : (f.entry.portion || 100);
    }
    let v = f.v, label = f.label;
    if (f.entry.dry && !COOKED_ANY.test(norm)) {
      const bare = !f.explicit && f.count == null;                          // "pasta" senza quantità = 80 g a crudo
      if (bare) grams = f.entry.dry.defaultGrams || 80;
      if (bare || (f.explicit && grams <= f.entry.dry.maxGrams)) { v = f.entry.dry; label += " (a crudo)"; }
    }
    /* "80g pasta al pomodoro": 80g sono di pasta a crudo -> peso cotto ≈ ×2,2 (resa di cottura) */
    if (f.entry.dryYield && f.explicit && grams <= 130 && !COOKED_ANY.test(norm)) { label += ` (da ${Math.round(grams)}g di pasta cruda)`; grams = grams * f.entry.dryYield; }
    return makeItem({ label, grams, v, refGrams: f.refGrams, source: "curated", sauceable: f.entry.sauceable });
  });

  /* livello 2: ciò che resta -> USDA */
  const usda = matchUsda(remaining.replace(/\s+/g, " ").trim());
  items.push(...usda.items);

  if (sauce) items = applySauce(items);

  const totals = sumItems(items);
  return {
    totals,
    items,
    matched: items.map(i => `${i.label} ${Math.round(i.grams)}g`),
    unmatchedText: usda.unmatched.join(", "),
  };
}
