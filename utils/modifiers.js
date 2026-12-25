/* modifiers.js — condimenti dichiarati nel testo ("al sugo") aggiunti come ingrediente separato. */
import { makeItem } from "./mealMath.js";

/* sugo di pomodoro cotto con un filo d'olio: ~60 kcal/100g (passata ~25 + olio) */
const SUGO = { label: "Sugo di pomodoro", v: { kcal: 60, p: 1.4, c: 6, f: 3.5 }, refGrams: 100 };
const SUGO_RATIO = 0.3;      // grammi di sugo ogni grammo di pasta/carne condita

export function applySauce(items) {
  const base = items.filter(i => i.sauceable).reduce((s, i) => s + i.grams, 0);
  if (base <= 0) return items;
  return [...items, makeItem({ label: SUGO.label, grams: Math.round(base * SUGO_RATIO), v: SUGO.v, refGrams: SUGO.refGrams, source: "curated" })];
}
