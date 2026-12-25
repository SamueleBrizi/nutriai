/* mealMath.js — matematica dei pasti: ogni ingrediente conserva i valori PER GRAMMO, così cambiando i grammi
   (o togliendo un ingrediente) i totali si ricalcolano in modo esatto, senza rifare l'analisi del testo. */
const round1 = (n) => Math.round(n * 10) / 10;

/* v = valori (kcal,p,c,f) riferiti a refGrams grammi di alimento */
export function makeItem({ label, grams, v, refGrams, source, sauceable }) {
  const g = Math.max(0, grams);
  const k = { kcal: v.kcal / refGrams, p: v.p / refGrams, c: v.c / refGrams, f: v.f / refGrams };
  return withGrams({ label, source, sauceable: !!sauceable, perG: k }, g);
}

export function withGrams(item, grams) {
  const g = Math.max(0, Math.round(grams * 10) / 10);
  const k = item.perG;
  return { ...item, grams: g, kcal: Math.round(k.kcal * g), p: round1(k.p * g), c: round1(k.c * g), f: round1(k.f * g) };
}

export function sumItems(items) {
  return items.reduce((a, i) => ({ kcal: a.kcal + i.perG.kcal * i.grams, p: a.p + i.perG.p * i.grams, c: a.c + i.perG.c * i.grams, f: a.f + i.perG.f * i.grams }), { kcal: 0, p: 0, c: 0, f: 0 });
}

/* aggiorna un pasto dopo la modifica degli ingredienti */
export function mealFromItems(meal, items) {
  const t = sumItems(items);
  return { ...meal, items, calories: Math.round(t.kcal), protein: Math.round(t.p), carbs: Math.round(t.c), fat: Math.round(t.f) };
}
