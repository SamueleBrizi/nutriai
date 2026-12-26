/* off.test.mjs — prova di parseProduct (Open Food Facts) senza rete: prodotti validi, incoerenti e incompleti. */
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tmp = fs.mkdtempSync("/tmp/nutri-off-"); fs.cpSync(root,tmp,{recursive:true,filter:s=>!s.includes("data/usda")}); fs.writeFileSync(path.join(tmp,"package.json"),'{"type":"module"}');
const { parseProduct, isBarcode } = await import(pathToFileURL(path.join(tmp,"utils/openFoodFacts.js")));
let fail = 0; const eq = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) { fail++; console.log("✗", name, got, "≠", want); } else console.log("OK  ", name); };
const nutella = { code:"3017620422003", product_name:"Nutella", brands:"Ferrero,Nutella", serving_quantity:"15", serving_size:"15 g", nutriments:{ "energy-kcal_100g":539, proteins_100g:6.3, carbohydrates_100g:57.5, fat_100g:30.9 } };
eq("Nutella valido", parseProduct(nutella)?.per100, { kcal:539, p:6.3, c:57.5, f:30.9 });
eq("marca = prima", parseProduct(nutella)?.brand, "Ferrero"); eq("porzione 15 g", parseProduct(nutella)?.servingG, 15);
eq("solo kJ → kcal", parseProduct({ ...nutella, nutriments:{ energy_100g:2255, proteins_100g:6.3, carbohydrates_100g:57.5, fat_100g:30.9 } })?.per100.kcal, 539);
eq("kcal incoerenti scartate", parseProduct({ ...nutella, nutriments:{ "energy-kcal_100g":150, proteins_100g:6.3, carbohydrates_100g:57.5, fat_100g:30.9 } }), null);
eq("macro mancanti scartati", parseProduct({ ...nutella, nutriments:{ "energy-kcal_100g":539 } }), null);
eq("senza nome scartato", parseProduct({ ...nutella, product_name:"" }), null);
eq("oltre 900 kcal scartato", parseProduct({ ...nutella, nutriments:{ "energy-kcal_100g":2000, proteins_100g:0, carbohydrates_100g:0, fat_100g:100 } }), null);
eq("codice a barre", [isBarcode("3017620422003"), isBarcode("nutella"), isBarcode("123")], [true,false,false]);
process.exit(fail ? 1 : 0);
