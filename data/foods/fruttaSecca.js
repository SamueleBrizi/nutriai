/* fruttaSecca.js — frutta secca, semi e creme derivate
   Nocciole, mandorle ecc. sono alimenti "piece": pieceGrams = peso di UN singolo pezzo,
   defaultCount = quanti pezzi assumere se non viene indicato alcun numero (porzione tipica).
   Così "6 mandorle" = 6 pezzi, non 6 porzioni da 100g. */
export const FRUTTA_SECCA_FOODS = [
  { kind:"piece",  label:"Mandorla", aliases:["mandorle","mandorla"], pieceGrams:1.2, defaultCount:20, kcal:6.95,  p:0.25,  c:0.26,  f:0.60 },
  { kind:"piece",  label:"Noce", aliases:["noci","noce"], pieceGrams:4,   defaultCount:5,  kcal:26.16, p:0.60,  c:0.56,  f:2.60 },
  { kind:"piece",  label:"Nocciola", aliases:["nocciole","nocciola"], pieceGrams:1.2, defaultCount:15, kcal:7.54,  p:0.18,  c:0.20,  f:0.73 },
  { kind:"piece",  label:"Pistacchio", aliases:["pistacchi","pistacchio"], pieceGrams:0.7, defaultCount:30, kcal:3.92,  p:0.14,  c:0.20,  f:0.32 },
  { kind:"piece",  label:"Anacardo", aliases:["anacardi","anacardo"], pieceGrams:1.5, defaultCount:15, kcal:8.30,  p:0.27,  c:0.45,  f:0.66 },
  { kind:"piece",  label:"Arachide", aliases:["arachidi","noccioline","arachide"], pieceGrams:0.5, defaultCount:30, kcal:2.84,  p:0.13,  c:0.08,  f:0.25 },
  { kind:"piece",  label:"Noce pecan", aliases:["noci pecan","pecan"], pieceGrams:2,   defaultCount:10, kcal:13.82, p:0.18,  c:0.28,  f:1.44 },
  { kind:"piece",  label:"Noce macadamia", aliases:["noci macadamia","macadamia"], pieceGrams:2.5, defaultCount:8,  kcal:17.95, p:0.20,  c:0.35,  f:1.90 },
  { kind:"weight", label:"Frutta secca mista", aliases:["frutta secca"], kcal:600, p:18, c:20, f:52, portion:30 },
  { kind:"weight", label:"Uvetta / uva passa", aliases:["uvetta","uva passa"], kcal:299, p:3.1, c:79, f:0.5, portion:20 },
  { kind:"weight", label:"Semi di chia", aliases:["semi di chia"], kcal:486, p:17, c:42, f:31, portion:15 },
  { kind:"weight", label:"Semi di lino", aliases:["semi di lino"], kcal:534, p:18, c:29, f:42, portion:15 },
  { kind:"weight", label:"Semi di zucca", aliases:["semi di zucca"], kcal:559, p:30, c:11, f:49, portion:20 },
  { kind:"weight", label:"Semi di girasole", aliases:["semi di girasole"], kcal:584, p:21, c:20, f:51, portion:20 },
];
