/* bevande.js — bevande analcoliche e alcoliche
   portion = quantità standard in ml/g usata come default senza quantità indicata */
export const BEVANDE_FOODS = [
  { kind:"weight", label:"Coca cola / bibita gassata", aliases:["coca cola","bibita gassata","cola"], kcal:42, p:0, c:10.6, f:0, portion:330 },
  { kind:"weight", label:"Tè freddo", aliases:["te freddo"], kcal:30, p:0, c:7.5, f:0, portion:330 },
  { kind:"weight", label:"Energy drink", aliases:["energy drink","red bull"], kcal:45, p:0, c:11, f:0, portion:250 },
  { kind:"weight", label:"Orzata", aliases:["orzata"], kcal:35, p:0, c:9, f:0, portion:200 },
  { kind:"weight", label:"Birra", aliases:["birra"], kcal:43, p:0.5, c:3.6, f:0, portion:330 },
  { kind:"weight", label:"Vino", aliases:["vino"], kcal:83, p:0.1, c:2.6, f:0, portion:125 },
  { kind:"piece",  label:"Aperol spritz", aliases:["aperol spritz","spritz"], pieceGrams:200, kcal:170, p:0, c:16, f:0 },
  { kind:"piece",  label:"Negroni", aliases:["negroni"], pieceGrams:100, kcal:220, p:0, c:8, f:0 },
  { kind:"piece",  label:"Mojito", aliases:["mojito"], pieceGrams:200, kcal:150, p:0, c:15, f:0 },
  { kind:"piece",  label:"Gin tonic", aliases:["gin tonic"], pieceGrams:200, kcal:170, p:0, c:14, f:0 },
  { kind:"weight", label:"Frullato / smoothie", aliases:["frullato","smoothie"], kcal:60, p:1, c:14, f:0.3, portion:250 },
];
