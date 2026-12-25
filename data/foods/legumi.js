/* legumi.js — legumi e piatti a base di legumi
   portion = porzione standard in grammi usata come default senza quantità indicata */
export const LEGUMI_FOODS = [
  { kind:"weight", label:"Lenticchie", aliases:["lenticchie"], kcal:116, p:9, c:20, f:0.4, portion:200 },
  { kind:"weight", label:"Fagioli", aliases:["fagioli"], kcal:127, p:8.7, c:23, f:0.5, portion:200 },
  { kind:"weight", label:"Ceci", aliases:["ceci"], kcal:164, p:8.9, c:27, f:2.6, portion:200 },
  { kind:"weight", label:"Piselli", aliases:["piselli"], kcal:81, p:5.4, c:14, f:0.4, portion:150 },
  { kind:"weight", label:"Fave", aliases:["fave"], kcal:88, p:7.6, c:17, f:0.6, portion:150 },
  { kind:"weight", label:"Hummus", aliases:["hummus"], kcal:166, p:8, c:14, f:9.6, portion:50 },
  { kind:"piece",  label:"Falafel", aliases:["falafel"], pieceGrams:20, kcal:57, p:2.2, c:5.4, f:3 },
  { kind:"weight", label:"Dal / lenticchie indiane", aliases:["dal"], kcal:116, p:8, c:18, f:1.5, portion:250 },
  { kind:"weight", label:"Edamame", aliases:["edamame"], kcal:122, p:11, c:9, f:5, portion:100 },
  { kind:"weight", label:"Tofu", aliases:["tofu"], kcal:76, p:8, c:1.9, f:4.8, portion:150 },
  { kind:"weight", label:"Tempeh", aliases:["tempeh"], kcal:193, p:19, c:9, f:11, portion:150 },
  { kind:"weight", label:"Mapo tofu", aliases:["mapo tofu"], kcal:120, p:8, c:5, f:8, portion:250 },
];
