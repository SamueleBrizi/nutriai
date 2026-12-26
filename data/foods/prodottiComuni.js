/* prodottiComuni.js — alimenti e prodotti di uso quotidiano che prima venivano riconosciuti male
   (es. "brioche", "mais", "cereali", "tonno in scatola", "hamburger", "toast", "wurstel").
   Valori per 100 g (kind:"weight") o per pezzo (kind:"piece"); fonti: tabelle INRAN/CREA e USDA SR Legacy.
   Ogni voce è verificata da tests/consistency.test.mjs (kcal ≈ 4·P + 4·C + 9·F). */
export const PRODOTTI_COMUNI_FOODS = [
  // — Colazione e cereali
  { kind:"weight", label:"Cereali da colazione", aliases:["cereali da colazione","cereali colazione","cereali","fiocchi di cereali"], kcal:375, p:7.5, c:78, f:3, portion:40 },
  { kind:"weight", label:"Fiocchi di latte", aliases:["fiocchi di latte","cottage cheese"], kcal:98, p:11.1, c:3.4, f:4.3, portion:125 },
  { kind:"weight", label:"Proteine whey (polvere)", aliases:["proteine whey","whey protein","whey","proteine in polvere","proteine"], kcal:400, p:80, c:10, f:5, portion:30 },
  // — Verdure in scatola
  { kind:"weight", label:"Mais in scatola", aliases:["mais in scatola","mais dolce","mais"], kcal:81, p:2.9, c:14, f:1.2, portion:50 },
  // — Tonno in scatola (sgocciolato)
  { kind:"weight", label:"Tonno sott'olio (scatoletta)", aliases:["tonno in scatola","tonno sott olio","tonno sott'olio","tonno in scatoletta","scatoletta di tonno","tonno scatola","tonno all'olio"], kcal:192, p:25.2, c:0, f:10.3, portion:80 },
  { kind:"weight", label:"Tonno al naturale (scatoletta)", aliases:["tonno al naturale","tonno naturale","tonno in scatola al naturale"], kcal:103, p:24.4, c:0, f:0.9, portion:80 },
  // — Salumi e secondi
  { kind:"weight", label:"Affettato misto", aliases:["affettato misto","affettati misti","affettati","tagliere di salumi"], kcal:250, p:17, c:0.5, f:20, portion:80 },
  { kind:"weight", label:"Tagliata di manzo (cotta)", aliases:["tagliata di manzo","tagliata di controfiletto","tagliata"], kcal:200, p:28, c:0, f:9.5, portion:180 },
  { kind:"weight", label:"Involtini di carne", aliases:["involtini di carne","involtini di vitello","involtini"], kcal:180, p:22, c:2, f:9, portion:150 },
  { kind:"piece",  label:"Wurstel", aliases:["wurstel","würstel","wuerstel","salsicce wurstel"], pieceGrams:50, defaultCount:2, kcal:135, p:6, c:1, f:12 },
  // — Panini e piatti pronti
  { kind:"piece",  label:"Hamburger con panino", aliases:["hamburger","burger","hamburger con panino"], pieceGrams:180, kcal:410, p:25, c:33, f:20 },
  { kind:"piece",  label:"Cheeseburger", aliases:["cheeseburger","hamburger con formaggio"], pieceGrams:200, kcal:470, p:29, c:34, f:25 },
  { kind:"piece",  label:"Toast prosciutto e formaggio", aliases:["toast prosciutto e formaggio","toast prosciutto cotto e formaggio","toast al prosciutto","toast"], pieceGrams:140, kcal:330, p:17, c:27, f:17 },
  { kind:"weight", label:"Pasta allo scoglio", aliases:["pasta allo scoglio","spaghetti allo scoglio","linguine allo scoglio","scoglio"], kcal:190, p:9, c:28, f:5, dryYield:2.2, portion:350 },
  // — Riso: varianti (a crudo e cotto)
  { kind:"weight", label:"Riso integrale", aliases:["riso integrale"], kcal:123, p:2.7, c:25.6, f:1, portion:200, dry:{ kcal:337, p:7.5, c:73, f:2.4, maxGrams:130 } },
  { kind:"weight", label:"Riso basmati", aliases:["riso basmati","basmati"], kcal:121, p:3.5, c:25, f:0.4, portion:200, dry:{ kcal:350, p:8.5, c:77.5, f:0.7, maxGrams:130 } },
  { kind:"weight", label:"Riso venere", aliases:["riso venere","riso nero"], kcal:125, p:3.3, c:25.6, f:1, portion:200, dry:{ kcal:350, p:8.5, c:74, f:2.5, maxGrams:130 } },
];
