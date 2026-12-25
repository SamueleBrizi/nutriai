/* quantity.js — interpreta quantità testuali: numeri, parole-numero e unità (g, kg, etto, ml, l, cucchiaio...). */
export const NUMBER_WORDS = { un:1, uno:1, una:1, due:2, tre:3, quattro:4, cinque:5, sei:6, sette:7, otto:8, nove:9, dieci:10, dodici:12, mezzo:0.5, mezza:0.5 };
/* unità -> grammi (ml trattati come grammi: densità ~1, valido per bevande e oli con ~10% di errore) */
export const UNITS = { g:1, gr:1, grammi:1, grammo:1, kg:1000, chili:1000, chilo:1000, etto:100, etti:100, hg:100,
  ml:1, l:1000, litro:1000, litri:1000, cl:10, dl:100, cucchiaio:15, cucchiai:15, cucchiaino:5, cucchiaini:5, tazza:200, tazze:200, bicchiere:200, bicchieri:200 };
export function parseNumber(tok) {
  if (tok in NUMBER_WORDS) return NUMBER_WORDS[tok];
  if (/^\d+(?:[.,]\d+)?$/.test(tok)) return parseFloat(tok.replace(",","."));
  return null;
}
