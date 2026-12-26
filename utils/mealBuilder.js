/* mealBuilder.js — trasforma il testo digitato in un record "pasto" pronto da salvare */
import { analyzeLocal } from "./nutritionEngine.js";
import { checkItems } from "./sanity.js";
import { makeItem } from "./mealMath.js";

export function buildMeal(text, mealType, photo) {
  const clean = (text||"").trim();
  if (!clean) return { error:"empty" };
  const { totals, matched, items, unmatchedText } = analyzeLocal(clean);
  if (matched.length===0) return { error:"unrecognized" };
  let note = `Stima locale: ${matched.join(", ")}`;
  if (unmatchedText) note += ` · non riconosciuto: "${unmatchedText}"`;
  const warnings = checkItems(items, Math.round(totals.kcal));
  return { warnings, meal:{
    id: Date.now() + Math.floor(Math.random()*1000),
    description: clean, mealType,
    calories: Math.round(totals.kcal), protein: Math.round(totals.p), carbs: Math.round(totals.c), fat: Math.round(totals.f),
    note: note.slice(0,160),
    items: items || [],
    photo: photo || null,
    time: new Date().toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"}),
  }};
}

/* pasto da un prodotto confezionato (Open Food Facts): un solo ingrediente, modificabile nei grammi */
export function buildProductMeal(product, grams, mealType) {
  const v = product.per100;
  const label = product.brand ? `${product.name} (${product.brand})` : product.name;
  const item = makeItem({ label, grams, v, refGrams: 100, source: "Open Food Facts" });
  return { id: Date.now() + Math.floor(Math.random()*1000),
    description: `${label} ${Math.round(grams)}g`, mealType,
    calories: item.kcal, protein: Math.round(item.p), carbs: Math.round(item.c), fat: Math.round(item.f),
    note: "Valori dell'etichetta · Open Food Facts", items: [item], photo: null,
    time: new Date().toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"}) };
}
