#!/usr/bin/env bash
# build.sh — unisce tutti i moduli in un'unica pagina HTML autonoma (NutriAI.html).
# Uso: bash build/build.sh [percorso_output]
# Ordine = dipendenze: dati -> utilità -> hook -> componenti -> App.
set -e
cd "$(dirname "$0")/.."
OUT="${1:-NutriAI.html}"

strip() {
  sed -e '/^import /d' \
      -e '/^export {/d' \
      -e 's/^export default function/function/' \
      -e 's/^export function/function/' \
      -e 's/^export async function/async function/' \
      -e 's/^export const/const/' \
      "$1"
}

MODULES=(
  data/foods/colazione.js data/foods/primi.js data/foods/pastaRipiena.js data/foods/secondiCarne.js data/foods/secondiPesce.js
  data/foods/contorni.js data/foods/legumi.js data/foods/paneLievitati.js data/foods/formaggi.js
  data/foods/frutta.js data/foods/fruttaSecca.js data/foods/dolciSnack.js data/foods/bevande.js
  data/foods/condimenti.js data/foods/internazionale.js data/foods/prodottiComuni.js data/foods/index.js
  data/theme.js
  data/translations/itEn.js
  utils/helpers.js utils/textUtils.js utils/units.js utils/textCleaner.js utils/mealMath.js utils/sanity.js utils/openFoodFacts.js utils/modifiers.js utils/foodIndex.js utils/searchEngine.js utils/quantity.js utils/usdaMatcher.js utils/nutritionEngine.js utils/mealBuilder.js utils/storage.js utils/image.js utils/cloudSync.js
  hooks/useAppData.js
  components/Atoms.jsx components/Rings.jsx components/MealItemsEditor.jsx components/MealCard.jsx components/WaterTracker.jsx
  components/SetupScreen.jsx components/BootScreen.jsx components/Toast.jsx components/Header.jsx
  components/ProductSearch.jsx components/MealInput.jsx components/TodayTab.jsx components/HistoryTab.jsx components/SettingsModal.jsx
  components/GlobalStyles.jsx
  App.jsx
)

{
  # Dati USDA come <script> semplici (niente Babel: caricamento rapido). Inseriti prima dello script React.
  awk '/<script type="text\/babel"/{ while((getline l < "/dev/stdin")>0) print l } {print}' build/header.html < <(
    for f in data/usda/*.js; do [ "$f" = data/usda/index.js ] && continue; echo "<script>"; cat "$f"; echo "</script>"; done
    echo "<script>"; cat data/usda/index.js; echo "</script>")
  echo "const { useState, useEffect, useCallback, useRef } = React;"
  for f in "${MODULES[@]}"; do echo ""; echo "/* ===== $f ===== */"; strip "$f"; done
  cat build/footer.html
} > "$OUT"

if grep -nE "^(import|export) " "$OUT"; then echo "ERRORE: import/export residui"; exit 1; fi
echo "Creato $OUT ($(wc -l < "$OUT") righe, $(grep -c '^  { kind:' "$OUT") alimenti)"
