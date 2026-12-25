/* engine.test.mjs — test di precisione del motore (curato + USDA). Uso: node tests/engine.test.mjs */
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
globalThis.window = globalThis;
for (const f of fs.readdirSync(path.join(root,"data/usda")).sort((a,b)=>a==="index.js"?1:b==="index.js"?-1:0)) new Function(fs.readFileSync(path.join(root,"data/usda",f),"utf8")).call(globalThis);
// copia in cartella ESM temporanea
const tmp = fs.mkdtempSync("/tmp/nutri-esm-"); fs.cpSync(root, tmp, { recursive:true, filter:s=>!s.includes("data/usda") }); fs.writeFileSync(path.join(tmp,"package.json"),'{"type":"module"}');
const { analyzeLocal } = await import(pathToFileURL(path.join(tmp,"utils/nutritionEngine.js")));
let fail = 0;
function check(text, kLo, kHi, opts={}) {
  const r = analyzeLocal(text); const k = r.totals.kcal;
  const ok = k>=kLo && k<=kHi && (!opts.noUnmatched || !r.unmatchedText);
  if (!ok) fail++;
  console.log(ok?"OK  ":"FAIL", text.padEnd(42), Math.round(k)+" kcal", "P"+Math.round(r.totals.p),"C"+Math.round(r.totals.c),"F"+Math.round(r.totals.f), "|", r.matched.join("; "), r.unmatchedText?`| ?${r.unmatchedText}`:"");
}
check("6 mandorle", 35, 50);
check("100g petto di pollo", 98, 104);
check("100g petto di pollo cotto", 160, 170);
check("80g pasta e 150g pomodoro", 280, 360);
check("200g salmone", 380, 440);
check("150g calamari", 100, 160);
check("100g aragosta", 70, 120);
check("2 kiwi", 60, 130);
check("200g cavolfiore", 40, 70);
check("100g zucchine", 12, 30);
check("150g trota", 140, 200);
check("1 birra", 80, 200);
check("100g fegato di vitello", 120, 200);
check("200g tofu", 120, 260);
check("100g lamponi", 40, 65);
check("30g burro", 200, 230);
check("100g sardine", 150, 230);
check("50g ananas", 20, 35);
check("100g carne di cavallo", 90, 160);
process.exit(fail?1:0);
