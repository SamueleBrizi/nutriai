/* theme.js — palette colori, metadati dei tipi di pasto, suggerimenti rapidi */

export const C = {
  bg:"#07080f", surface:"#0d1018", card:"#111520", border:"#1c2232",
  teal:"#3de8df", purple:"#9b7dff", amber:"#ffb740", pink:"#ff6eb4",
  red:"#ff5252", green:"#4ade80", text:"#e8ecf4", muted:"#5a6278", dim:"#222840",
};

export const MEAL_META = {
  colazione:{ icon:"☀️", color:C.amber,  label:"Colazione" },
  pranzo:   { icon:"🍽️", color:C.teal,   label:"Pranzo"    },
  cena:     { icon:"🌙", color:C.purple, label:"Cena"      },
  spuntino: { icon:"🍎", color:C.pink,   label:"Spuntino"  },
};

export const QUICK_ADDS = {
  colazione: ["Caffè con latte","Cornetto","Uova strapazzate 2","Yogurt greco 150g","Avena 60g con frutta","Pancake con miele","Toast con marmellata"],
  pranzo:    ["Pasta al pomodoro 180g","Pasta alla carbonara","Insalata di pollo","Riso con verdure","Panino prosciutto","Zuppa di legumi","Poke bowl","Pasta al pesto"],
  cena:      ["Salmone 150g","Petto di pollo 200g","Minestrone","Bistecca 200g","Pesce al forno","Parmigiana di melanzane","Cotoletta alla milanese"],
  spuntino:  ["Mela","Mandorle 30g","Yogurt greco","Banana","Barretta proteica","Frutta secca 30g","Cracker"],
};

export const GOAL_LABELS = { perdita:"📉 Perdita peso", mantenimento:"⚖️ Mantenimento", massa:"📈 Aumento massa" };
