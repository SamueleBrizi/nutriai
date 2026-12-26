/* textCleaner.js — pulisce il testo prima dell'analisi: toglie parole di contorno ("circa", "tutto"),
   riconosce i ripieni di una pasta ripiena (già inclusi nei valori del piatto) e il condimento "al sugo". */
import { normalizeText } from "./textUtils.js";
import { expandUnits } from "./units.js";

const FILLED = "tortellini|tortelloni|ravioli|agnolotti|cappelletti|tortelli|panzerotti|pansoti|culurgiones";
const FILL = "ricotta|spinaci|carne|prosciutto|funghi|porcini|zucca|formaggio|formaggi|erbette|bieta|speck|pesce|branzino|salmone|mortadella|radicchio|noci|pere|gorgonzola|asparagi|limone|patate|basilico|brasato|stracotto";
const FILLED_RE = new RegExp(`\\b(${FILLED})\\b(?:\\s+(?:con|di|alla|alle|ai|al|e|ripieni|ripieni di))*\\s+(?:${FILL})(?:\\s+(?:e|ed|con|e di)\\s+(?:${FILL}))*`, "g");
const NOISE_RE = /\b(circa|ca|piu o meno|approssimativamente|approssimativo|tipo|tutto|tutta|tutti|tutte|un po di|abbondante|abbondanti|piccolo|piccola|grande|medio|media|col|coi|colla)\b/g;
const SAUCE_RE = /\b(al sugo|col sugo|con il sugo|con sugo|di sugo|sugo|al ragu di pomodoro)\b/g;

// "tonno" dentro insalate, panini, pasta, ecc. è quasi sempre il tonno in scatola, non il filetto fresco
const TUNA_CONTEXT_RE = /\b(insalata|insalatona|pasta|pizza|panino|piadina|tramezzino|bruschett\w+|riso|couscous|farro|poke)\b/;
const TUNA_PLAIN_RE = /(?<!\bal )\btonno\b(?!\s+(?:fresco|in scatola|in scatoletta|scatola|sott|al naturale|naturale|all olio|rosso))/g;

export function cleanText(raw) {
  let t = normalizeText(raw);
  const fillings = [];
  t = t.replace(FILLED_RE, (m, head) => { fillings.push(m.replace(head, "").trim()); return head; });
  let sauce = false;
  t = t.replace(SAUCE_RE, () => { sauce = true; return " "; });
  if (TUNA_CONTEXT_RE.test(t)) t = t.replace(TUNA_PLAIN_RE, "tonno in scatola");
  t = t.replace(NOISE_RE, " ").replace(/\s+/g, " ").trim();
  t = expandUnits(t);
  return { text: t, sauce, fillings };
}
