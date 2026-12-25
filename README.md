# NutriAI

Tracker gratuito di calorie, macro e acqua. Il calcolo avviene sul telefono (nessuna IA a pagamento, funziona offline).

## Installare sul telefono (Android)
Vai su **Releases**, scarica `NutriAI.apk` e installalo. Per aggiornare installa il nuovo APK sopra il vecchio: profilo e pasti restano.

## Struttura del codice (modulare)
- `data/foods/` tabelle alimenti curate (una categoria per file) · `data/usda/` database USDA (generato da `tools/importUsda.py`) · `data/translations/` dizionario IT→EN
- `utils/` motore: pulizia testo, misure, ricerca, calcolo ingredienti, controlli di plausibilità
- `hooks/`, `components/`, `App.jsx` interfaccia React
- `build/` + `tools/buildPwa.mjs` creano la versione web · `android/` guscio Android · `tests/` test di precisione

Dati nutrizionali: INRAN/CREA (tabelle italiane) e TempoLife (tempolife.app, CC-BY-4.0) da USDA FoodData Central SR Legacy.
