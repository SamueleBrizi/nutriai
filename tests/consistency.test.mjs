/* consistency.test.mjs — controlla che in tutto il database curato le calorie tornino con i macro (4·P + 4·C + 9·F).
   Scarto massimo 12% (15 kcal): più alto = valore sbagliato. Eccezioni note: alcolici (l'alcol dà 7 kcal/g) e fibre.
   Uso: node tests/consistency.test.mjs */
import path from "path"; import fs from "fs"; import { fileURLToPath, pathToFileURL } from "url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tmp = fs.mkdtempSync("/tmp/nutri-cons-"); fs.cpSync(root,tmp,{recursive:true,filter:s=>!s.includes("data/usda")}); fs.writeFileSync(path.join(tmp,"package.json"),'{"type":"module"}');
const { FOOD_DB } = await import(pathToFileURL(path.join(tmp,"data/foods/index.js")));
const ALCOHOL = /birra|vino|aperol|negroni|mojito|gin tonic|spritz|prosecco|whisky|vodka|rum|amaro|grappa|limoncello|liquore|cocktail|margarita|sangria|champagne|spumante|cognac|brandy/i;
const FIBER_OK = /fave|legum|lenticch|ceci|fagioli|piselli|crusca|semi|spezie/i;   // le fibre abbassano l'energia rispetto alla formula
let fail = 0, n = 0;
const chk = (tag, l, o) => { n++;
  const a = 4*o.p + 4*o.c + 9*o.f, tol = Math.max(15, 0.12*o.kcal);
  if (Math.abs(o.kcal - a) > tol && !ALCOHOL.test(l) && !FIBER_OK.test(l)) { fail++; console.log(`✗ ${tag} ${l}: ${o.kcal} kcal ma P${o.p} C${o.c} F${o.f} → ${Math.round(a)} kcal`); } };
for (const f of FOOD_DB) { chk(f.kind, f.label, f); if (f.cooked) chk("cotto", f.label, f.cooked); if (f.dry) chk("a crudo", f.label, f.dry); }
console.log(`${n} valori controllati, ${fail} incoerenti`); process.exit(fail ? 1 : 0);
