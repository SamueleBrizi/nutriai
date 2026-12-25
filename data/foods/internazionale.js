/* internazionale.js — piatti di cucina internazionale
   portion = porzione standard in grammi usata come default senza quantità indicata.
   Gli elementi piccoli e contabili (involtini, gyoza, pierogi...) sono "piece". */
export const INTERNAZIONALE_FOODS = [
  /* Messicana / tex-mex */
  { kind:"piece",  label:"Burrito", aliases:["burrito"], pieceGrams:250, kcal:450, p:17, c:55, f:17 },
  { kind:"weight", label:"Tacos", aliases:["tacos"], kcal:220, p:9, c:22, f:11, portion:150 },
  { kind:"weight", label:"Nachos", aliases:["nachos"], kcal:350, p:7, c:36, f:20, portion:150 },
  { kind:"piece",  label:"Quesadilla", aliases:["quesadilla"], pieceGrams:150, kcal:380, p:15, c:33, f:21 },
  { kind:"weight", label:"Enchiladas", aliases:["enchiladas"], kcal:210, p:9, c:20, f:11, portion:250 },
  { kind:"weight", label:"Chili con carne", aliases:["chili con carne","chili"], kcal:150, p:11, c:12, f:6, portion:300 },
  { kind:"piece",  label:"Empanada", aliases:["empanada"], pieceGrams:100, kcal:270, p:8, c:28, f:14 },

  /* Mediorientale */
  { kind:"piece",  label:"Kebab", aliases:["kebab"], pieceGrams:350, kcal:600, p:30, c:50, f:30 },
  { kind:"piece",  label:"Shawarma", aliases:["shawarma"], pieceGrams:300, kcal:520, p:26, c:45, f:26 },
  { kind:"piece",  label:"Souvlaki / gyros", aliases:["souvlaki","gyros"], pieceGrams:250, kcal:460, p:28, c:30, f:24 },
  { kind:"piece",  label:"Samosa", aliases:["samosa"], pieceGrams:50, kcal:140, p:3, c:15, f:7.5 },
  { kind:"weight", label:"Tajine", aliases:["tajine","tagine"], kcal:140, p:12, c:9, f:6, portion:300 },

  /* Indiana */
  { kind:"weight", label:"Pollo tikka masala", aliases:["pollo tikka masala","tikka masala"], kcal:180, p:16, c:7, f:10, portion:300 },
  { kind:"weight", label:"Butter chicken", aliases:["butter chicken"], kcal:200, p:15, c:6, f:13, portion:300 },
  { kind:"weight", label:"Biryani", aliases:["biryani"], kcal:170, p:7, c:25, f:4.5, portion:300 },
  { kind:"weight", label:"Dal / lenticchie indiane", aliases:["dal indiano"], kcal:116, p:8, c:18, f:1.5, portion:250 },

  /* Spagnola */
  { kind:"weight", label:"Paella", aliases:["paella"], kcal:180, p:9, c:24, f:5, portion:300 },
  { kind:"weight", label:"Tortilla spagnola", aliases:["tortilla spagnola","tortilla di patate"], kcal:190, p:7, c:14, f:12, portion:150 },
  { kind:"weight", label:"Gazpacho", aliases:["gazpacho"], kcal:35, p:1, c:5, f:1.5, portion:250 },
  { kind:"weight", label:"Tapas (porzione mista)", aliases:["tapas"], kcal:150, p:7, c:12, f:8, portion:150 },

  /* Est Europa */
  { kind:"weight", label:"Goulash", aliases:["goulash"], kcal:150, p:14, c:8, f:7, portion:300 },
  { kind:"piece",  label:"Pierogi", aliases:["pierogi"], pieceGrams:30, defaultCount:6, kcal:19.5, p:0.6, c:3, f:0.5 },
  { kind:"weight", label:"Borscht", aliases:["borscht"], kcal:50, p:1.5, c:9, f:1, portion:300 },
  { kind:"weight", label:"Moussaka", aliases:["moussaka"], kcal:160, p:8, c:9, f:10, portion:250 },

  /* Giapponese (oltre al sushi, già in secondiPesce.js) */
  { kind:"weight", label:"Tempura", aliases:["tempura"], kcal:230, p:6, c:22, f:13, portion:150 },
  { kind:"piece",  label:"Katsu", aliases:["katsu","chicken katsu"], pieceGrams:150, kcal:350, p:22, c:25, f:18 },
  { kind:"weight", label:"Teriyaki (pollo)", aliases:["pollo teriyaki","teriyaki chicken"], kcal:180, p:18, c:12, f:6, portion:200 },
  { kind:"piece",  label:"Gyoza", aliases:["gyoza"], pieceGrams:20, defaultCount:6, kcal:40, p:1.7, c:4.5, f:1.7 },
  { kind:"weight", label:"Miso soup", aliases:["zuppa di miso","miso soup"], kcal:35, p:2.5, c:3, f:1.5, portion:200 },
  { kind:"weight", label:"Edamame (snack)", aliases:["edamame"], kcal:122, p:11, c:9, f:5, portion:100 },

  /* Cinese */
  { kind:"piece",  label:"Involtino primavera", aliases:["involtini primavera","spring roll"], pieceGrams:50, defaultCount:2, kcal:100, p:2, c:12, f:5 },
  { kind:"piece",  label:"Dumplings", aliases:["dumplings"], pieceGrams:20, defaultCount:6, kcal:40, p:1.7, c:4.5, f:1.7 },
  { kind:"weight", label:"Riso alla cantonese", aliases:["riso alla cantonese"], kcal:180, p:5, c:28, f:5, portion:250 },
  { kind:"weight", label:"Pollo in agrodolce", aliases:["pollo in agrodolce","sweet and sour chicken"], kcal:200, p:12, c:22, f:8, portion:250 },
  { kind:"weight", label:"Kung pao chicken", aliases:["kung pao chicken","pollo kung pao"], kcal:190, p:16, c:10, f:10, portion:250 },
  { kind:"weight", label:"Anatra alla pechinese", aliases:["anatra alla pechinese"], kcal:337, p:19, c:0, f:28, portion:150 },

  /* Thailandese / sud-est asiatico */
  { kind:"weight", label:"Nasi goreng", aliases:["nasi goreng"], kcal:165, p:5, c:24, f:5.5, portion:300 },
  { kind:"weight", label:"Satay (spiedini)", aliases:["satay"], kcal:200, p:18, c:5, f:12, portion:150 },
  { kind:"weight", label:"Curry verde thailandese", aliases:["curry verde thailandese","curry verde"], kcal:140, p:8, c:7, f:9, portion:300 },

  /* Coreana */
  { kind:"weight", label:"Bibimbap", aliases:["bibimbap"], kcal:150, p:6, c:22, f:4, portion:350 },
  { kind:"weight", label:"Kimchi", aliases:["kimchi"], kcal:15, p:1.1, c:2.4, f:0.5, portion:50 },
  { kind:"weight", label:"Bulgogi", aliases:["bulgogi"], kcal:180, p:18, c:6, f:9, portion:200 },
  { kind:"weight", label:"Japchae", aliases:["japchae"], kcal:150, p:3, c:28, f:3, portion:250 },
];
