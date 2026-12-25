/* searchEngine.js — cerca un alimento nel database USDA partendo da testo italiano (o inglese).
   Tutti i termini "alimento" tradotti devono comparire nel nome USDA; gli stati di cottura sono preferenze. */
import { IT_EN, IT_PHRASES, IT_STATE } from "../data/translations/itEn.js";
import { getFoodIndex, stem } from "./foodIndex.js";
import { normalizeText } from "./textUtils.js";

const STOP = new Set(["di","del","della","dello","dei","delle","al","alla","allo","con","e","il","lo","la","le","un","uno","una","in","da","a","the","and","of","with","d"]);
const DISH_TOKENS = new Set(["soup","pizza","cake","cookie","chip","pie","pudding","doughnut","bar","popcorn","lasagna","ravioli","tortellini","gnocchi","sauce","bisque","oil","butter","margarine","lard","mayonnaise","pesto","cracker","cereal","broth","ice","cream","juice"]);
const SECONDARY_CATS = new Set(["zuppe","piatti","snack","dolci","grassi","salse","colazione"]);
const PENALTY = /\b(imitation|babyfood|baby|infant|formula|dehydrated|powder|mix|diet|restaurant|fast|fortified|enriched|unenriched|low sodium|with added|school)\b/i;

export function parseQuery(text) {
  let t = " " + normalizeText(text) + " ";
  for (const [k,v] of Object.entries(IT_PHRASES)) t = t.replace(new RegExp(` ${normalizeText(k)} `)," "+v+" ");
  const must = [], prefer = [];
  for (const w of t.split(" ").filter(Boolean)) {
    if (STOP.has(w) || /^\d/.test(w)) continue;
    if (IT_STATE[w]) { prefer.push(IT_STATE[w]); continue; }
    if (IT_EN[w]) { if (IT_EN[w].length) must.push(IT_EN[w].map(stem)); }            // gruppo di token inglesi tutti richiesti
    else must.push([stem(w)]);                                // parola non in dizionario: provata così com'è (utile per l'inglese)
  }
  return { must, prefer };
}

export function searchFoods(text, limit = 8) {
  const { must, prefer } = parseQuery(text);
  if (!must.length) return [];
  const flat = must.flat();
  const out = [];
  for (const e of getFoodIndex()) {
    if (!flat.every(tok => e.set.has(tok) || e.tokens.some(t => t.startsWith(tok)))) continue;
    let s = 0;
    const firstTok = must[0][0];
    if (e.tokens[0] === firstTok) s += 6;                    // l'ingrediente principale apre il nome USDA
    else if (e.tokens.indexOf(firstTok) >= 0 && e.tokens.indexOf(firstTok) < 3) s += 3;
    s -= Math.min(3.5, Math.max(0, e.tokens.length - flat.length) * 0.9);   // meno parole extra = più generico
    for (const p of prefer) if (e.set.has(p)) s += 3;
    if (SECONDARY_CATS.has(e.cat) && !flat.some(t=>DISH_TOKENS.has(t))) s -= 8;   // 'aragosta' -> crostaceo, non 'lobster bisque'
    if (e.brand) s -= 4;
    if (PENALTY.test(e.name)) s -= 4;
    if (!prefer.length && e.set.has("raw")) s += 0.5;       // a parità, il crudo (valori più "puliti") non cotto con grassi aggiunti
    out.push({ s, e });
  }
  out.sort((a,b)=>b.s-a.s);
  return out.slice(0, limit).map(x=>x.e);
}
