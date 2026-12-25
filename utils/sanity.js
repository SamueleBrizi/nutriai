/* sanity.js — controlli di plausibilità: segnala quantità o totali irrealistici invece di mostrarli come veri. */
const MAX_ITEM_G = 900;       // un singolo alimento oltre questo peso è quasi sempre un errore di digitazione
const MAX_ITEM_KCAL = 1200;
const MAX_MEAL_KCAL = 1800;

export function checkItems(items, totalKcal) {
  const warn = [];
  for (const i of items) {
    if (i.grams > MAX_ITEM_G) warn.push(`${i.label}: ${Math.round(i.grams)}g sembrano troppi`);
    else if (i.kcal > MAX_ITEM_KCAL) warn.push(`${i.label}: ${i.kcal} kcal sembrano troppe`);
  }
  if (totalKcal > MAX_MEAL_KCAL) warn.push(`Totale ${totalKcal} kcal molto alto per un pasto`);
  return warn;
}
