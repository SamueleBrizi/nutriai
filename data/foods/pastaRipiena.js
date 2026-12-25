/* pastaRipiena.js — pasta fresca ripiena. Valori dei prodotti FRESCHI/CRUDI (peso del pacco, prima della cottura).
   Fonte: tabelle INRAN "tortellini freschi" 300 kcal/100g (my-personaltrainer.it). sauceable = accetta "al sugo". */
export const PASTA_RIPIENA_FOODS = [
  { kind:"weight", label:"Tortellini / tortelloni freschi (ripieni)", aliases:["tortellini","tortelloni","tortelli","agnolotti","cappelletti"], kcal:300, p:12.2, c:49.9, f:7.1, portion:150, sauceable:true },
  { kind:"weight", label:"Ravioli freschi (ripieni)", aliases:["ravioli","pansoti","culurgiones"], kcal:290, p:11.5, c:46, f:7.5, portion:150, sauceable:true },
  { kind:"weight", label:"Tortellini in brodo", aliases:["tortellini in brodo"], kcal:150, p:7, c:22, f:4, portion:350 },
];
