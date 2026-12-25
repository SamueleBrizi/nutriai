/* foodIndex.js — costruisce (una sola volta) l'indice di ricerca sul database USDA caricato come script globali. */
import { normalizeText } from "./textUtils.js";

let INDEX = null;
const stem = w => w.length>4 ? w.replace(/(ies|es|s)$/,m=>m==="ies"?"y":"") : w;
export function getFoodIndex() {
  if (INDEX) return INDEX;
  INDEX = [];
  const cats = (typeof window!=="undefined" && window.USDA_CATEGORIES) || [];
  for (const cat of cats) {
    const rows = window["USDA_"+cat.toUpperCase()] || [];
    for (const r of rows) {
      const tokens = normalizeText(r[0]).split(" ").filter(Boolean).map(stem);
      /* nomi di marca (parole tutte MAIUSCOLE in origine) penalizzati: scelta generica preferita */
      const brand = /\b[A-Z]{3,}\b/.test(r[0]);
      INDEX.push({ cat, name:r[0], tokens, set:new Set(tokens), kcal:r[1], p:r[2], c:r[3], f:r[4], fiber:r[5], brand });
    }
  }
  return INDEX;
}
export { stem };
