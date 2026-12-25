/* reference.test.mjs — riscontro con fonti online + verifica matematica.
   Ogni riga: testo, kcal attese [min,max], fonte. I valori vengono da tabelle INRAN (torrinomedica.it / my-personaltrainer.it)
   e USDA SR Legacy (fdc.nal.usda.gov). Controlla anche: totale = somma degli ingredienti e coerenza Atwater (4P+4C+9F ≈ kcal).
   Uso: node tests/reference.test.mjs */
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
globalThis.window = globalThis;
for (const f of fs.readdirSync(path.join(root,"data/usda"))) new Function(fs.readFileSync(path.join(root,"data/usda",f),"utf8")).call(globalThis);
const tmp = fs.mkdtempSync("/tmp/nutri-ref-"); fs.cpSync(root,tmp,{recursive:true,filter:s=>!s.includes("data/usda")}); fs.writeFileSync(path.join(tmp,"package.json"),'{"type":"module"}');
const { analyzeLocal } = await import(pathToFileURL(path.join(tmp,"utils/nutritionEngine.js")));
const { FOOD_DB } = await import(pathToFileURL(path.join(tmp,"data/foods/index.js")));
let fail = 0;
const REF = [
  ["100g petto di pollo",          98, 104, "INRAN: pollo petto crudo 100 kcal (torrinomedica.it, my-personaltrainer.it)"],
  ["100g petto di pollo cotto",   160, 170, "USDA: chicken breast meat only roasted 165 kcal"],
  ["100g pollo alla griglia",     160, 170, "USDA 165 kcal (cotto)"],
  ["100g prosciutto cotto",       134, 142, "INRAN salumi 2011: 138 kcal (my-personaltrainer.it)"],
  ["100g pasta",                  348, 358, "INRAN: pasta di semola cruda 353 kcal (torrinomedica.it)"],
  ["100g pasta cotta",            150, 165, "USDA: pasta cotta 157-158 kcal"],
  ["100g salmone",                183, 210, "INRAN 185 / USDA farmed raw 208"],
  ["100g tacchino",               110, 118, "USDA: turkey breast raw 114 kcal"],
  ["100g merluzzo",                80,  84, "USDA: cod Atlantic raw 82 kcal"],
  ["100g gamberi",                 82,  88, "USDA: shrimp raw 85 kcal"],
  ["100g aragosta",                74,  80, "USDA: lobster northern raw 77 kcal"],
  ["100g fegato di vitello",      125, 145, "USDA: veal liver raw ~140 kcal"],
  ["6 mandorle",                   35,  50, "USDA: almonds 579 kcal/100g, ~1.2 g l'una"],
  ["30g burro",                   210, 220, "USDA: butter 717 kcal/100g"],
  ["tortellini con ricotta e spinaci circa 150g e 3 polpette tutto al sugo", 700, 900, "INRAN tortellini freschi 300 kcal/100g ×150g=450 + 3 polpette ~285 + sugo (regressione: prima 1651)"],
  ["150g tortellini ricotta e spinaci", 440, 460, "INRAN tortellini freschi 300 kcal/100g (my-personaltrainer.it)"],
  ["3 polpette", 250, 320, "fatsecret 81 kcal / dica33 123 kcal per polpetta da ~43 g"],
  ["80g pasta al pomodoro", 270, 330, "80g pasta secca (INRAN 353 kcal/100g) = 282 + sugo"],
  ["sushi 8 pezzi", 300, 420, "regressione: prima 3000 kcal (8 porzioni da 250g); sushi ~150 kcal/100g × 30g × 8"],
  ["10 olive", 40, 80, "regressione: prima 2175 kcal (olio d'oliva); olive verdi ~145 kcal/100g, ~4 g l'una"],
  ["pollo 200", 190, 210, "numero senza unità ≥20 = grammi (non 200 porzioni)"],
  ["2 fette di pane e 1 cucchiaio di olio", 235, 270, "pane 30g/fetta (INRAN ~270 kcal/100g) + olio 10g"],
  ["gelato 2 palline", 180, 240, "gelato ~207 kcal/100g × 50g a pallina"],
  ["200g tofu",                   140, 160, "USDA: tofu raw firm ~76 kcal/100g"],
];
for (const [t,lo,hi,src] of REF) {
  const r = analyzeLocal(t); const k = r.totals.kcal; const ok = k>=lo && k<=hi; if(!ok) fail++;
  console.log(ok?"OK  ":"FAIL", t.padEnd(28), String(Math.round(k)).padStart(4), `kcal (attesi ${lo}-${hi})`, "|", src);
}
/* matematica: totale = somma ingredienti; Atwater sul risultato */
for (const t of ["100g petto di pollo e 80g pasta e 150g pomodoro e 10g olio", "200g salmone, 150g patate, 100g broccoli"]) {
  const r = analyzeLocal(t);
  const sum = r.items.reduce((a,i)=>a+i.kcal,0);
  const ok1 = Math.abs(sum-r.totals.kcal) <= r.items.length;          // arrotondamenti ±1 kcal per voce
  const atw = 4*r.totals.p+4*r.totals.c+9*r.totals.f; const ok2 = Math.abs(atw-r.totals.kcal)/r.totals.kcal < 0.15;
  if(!ok1||!ok2) fail++;
  console.log(ok1&&ok2?"OK  ":"FAIL","somma/Atwater:",t,"| tot",Math.round(r.totals.kcal),"somma",sum,"atwater",Math.round(atw));
}
/* modifica dei grammi: i totali si ricalcolano esatti */
{
  const { mealFromItems, withGrams } = await import(pathToFileURL(path.join(tmp,"utils/mealMath.js")));
  const r = analyzeLocal("200g petto di pollo");
  const m = mealFromItems({ id:1 }, [withGrams(r.items[0], 100)]);
  const ok = m.calories === 100 && m.protein === 23;
  if(!ok) fail++; console.log(ok?"OK  ":"FAIL","modifica grammi 200->100g:", m.calories, "kcal");
  const { checkItems } = await import(pathToFileURL(path.join(tmp,"utils/sanity.js")));
  const w = checkItems(analyzeLocal("2000g riso").items, 7000); const ok2 = w.length>0;
  if(!ok2) fail++; console.log(ok2?"OK  ":"FAIL","plausibilità segnala 2000g riso:", w[0]);
}
/* coerenza interna di tutto il database curato (bevande alcoliche escluse: l'alcol da 7 kcal/g non è in P/C/G) */
const ALC = /birra|vino|spritz|negroni|mojito|gin|cocktail|liquore/i;
for (const e of FOOD_DB) {
  if (ALC.test(e.label)) continue;
  for (const [tag,v] of [["",e], ...(e.cooked?[["cotto",e.cooked]]:[]), ...(e.dry?[["crudo",e.dry]]:[])]) {
    const atw = 4*v.p+4*v.c+9*v.f; const err = Math.abs(atw-v.kcal)/Math.max(v.kcal,1);
    const tol = v.kcal<80 ? 0.35 : 0.2;                                // verdure/fibre: Atwater sovrastima
    if (err>tol && v.kcal>20) { fail++; console.log("FAIL incoerente", e.label, tag, "kcal",v.kcal,"atwater",Math.round(atw)); }
  }
}
console.log(fail?`\n${fail} problemi`:"\nTutto coerente");
process.exit(fail?1:0);
