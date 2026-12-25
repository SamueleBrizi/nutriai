/* mealBuilder.js — trasforma il testo digitato in un record "pasto" pronto da salvare */
import { analyzeLocal } from "./nutritionEngine.js";
import { checkItems } from "./sanity.js";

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
