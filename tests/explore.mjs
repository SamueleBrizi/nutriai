/* explore.mjs — stampa kcal e macro per frasi di prova. Uso: node tests/explore.mjs "frase 1" "frase 2" …  (-c = una riga per frase) */
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
globalThis.window = globalThis;
for (const f of fs.readdirSync(path.join(root,"data/usda"))) new Function(fs.readFileSync(path.join(root,"data/usda",f),"utf8")).call(globalThis);
const tmp = fs.mkdtempSync("/tmp/nutri-x-"); fs.cpSync(root,tmp,{recursive:true,filter:s=>!s.includes("data/usda")}); fs.writeFileSync(path.join(tmp,"package.json"),'{"type":"module"}');
const { analyzeLocal } = await import(pathToFileURL(path.join(tmp,"utils/nutritionEngine.js")));
const compact = process.argv.includes("-c"); const r1 = n => Math.round(n);
for (const t of process.argv.slice(2).filter(a=>a!=="-c")) {
  const r = analyzeLocal(t), T = r.totals;
  if (compact) { console.log(`${t} → ${r1(T.kcal)} kcal P${r1(T.p)} C${r1(T.c)} F${r1(T.f)} | ` + (r.items||[]).map(i=>`${i.label||i.name} ${r1(i.grams??0)}g`).join(" + ") + (r.unmatchedText?` | ?${r.unmatchedText}`:"")); continue; }
  console.log(`\n"${t}" → ${r1(T.kcal)} kcal P${r1(T.p)} C${r1(T.c)} F${r1(T.f)}`);
  for (const i of r.items||[]) console.log(`   · ${i.label||i.name} ${r1(i.grams??0)}g → ${r1(i.kcal)} kcal`);
}
