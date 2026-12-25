/* units.js — converte misure casalinghe ("2 fette di pane", "1 cucchiaio di olio") in grammi PRIMA dell'analisi.
   Pesi tipici per alimento; se l'alimento non è in tabella si usa il peso generico dell'unità. */
const SLICE_G = { pane: 30, "pane integrale": 30, prosciutto: 15, "prosciutto cotto": 15, "prosciutto crudo": 15, salame: 10, mortadella: 15, speck: 12, bresaola: 12,
  formaggio: 25, scamorza: 25, provola: 25, torta: 80, pizza: 120, crostata: 80, panettone: 60, pandoro: 60, tacchino: 15, "pane tostato": 15, "pancarre": 25 };
const SPOON_G = { olio: 10, zucchero: 12, miele: 20, burro: 12, marmellata: 20, nutella: 20, maionese: 15, parmigiano: 8, "burro di arachidi": 16, farina: 10, "olio d oliva": 10, latte: 15, pesto: 15, ketchup: 17 };
const TSP_G = { olio: 4, zucchero: 4, miele: 7, burro: 5, marmellata: 7, nutella: 7, maionese: 5, "burro di arachidi": 5, farina: 3, pesto: 5 };
const PIECE_G = { sushi: 30, uramaki: 30, "california roll": 30, gelato: 50, sorbetto: 50, torta: 100, crostata: 100, pizza: 100, focaccia: 60, cioccolato: 5, cioccolatino: 12, biscotti: 10, gnocchi: 25, ravioli: 25, tortellini: 6, polpette: 43, arancini: 150, olive: 4, ciliegie: 8, fragole: 15, uva: 5, gamberi: 25, cozze: 20 };
const GLASS_ML = 200, CUP_ML = 150;

const W = "(?:di |d |del |della )?([a-z]+(?: (?:di|d|al|alla) [a-z]+)?|[a-z]+)";
function food(name, table) {
  const key = Object.keys(table).sort((a, b) => b.length - a.length).find(k => name === k || name.startsWith(k + " "));
  return key;
}

export function expandUnits(t) {
  const num = "(\\d+(?:[.,]\\d+)?|un|uno|una|mezza|mezzo|due|tre|quattro)";
  const val = (n) => ({ un: 1, uno: 1, una: 1, mezza: .5, mezzo: .5, due: 2, tre: 3, quattro: 4 }[n] ?? parseFloat(String(n).replace(",", ".")));
  const conv = (re, table, fallback) => {
    t = t.replace(re, (m, n, name) => {
      const k = food(name, table);
      const g = (k ? table[k] : fallback) * val(n);
      return ` ${Math.round(g)}g ${name} `;
    });
  };
  conv(new RegExp(`\\b${num} (?:fetta|fette) ${W}`, "g"), SLICE_G, 30);
  conv(new RegExp(`\\b${num} (?:cucchiai|cucchiaio) ${W}`, "g"), SPOON_G, 12);
  conv(new RegExp(`\\b${num} (?:cucchiaini|cucchiaino) ${W}`, "g"), TSP_G, 5);
  t = t.replace(new RegExp(`\\b${num} (?:bicchieri|bicchiere) ${W}`, "g"), (m, n, name) => ` ${Math.round(GLASS_ML * val(n))}g ${name} `);
  t = t.replace(new RegExp(`\\b${num} (?:tazze|tazza|tazzine|tazzina) ${W}`, "g"), (m, n, name) => ` ${Math.round((/caffe/.test(name) ? 30 : CUP_ML) * val(n))}g ${name} `);
  /* "8 pezzi di sushi", "sushi 8 pezzi", "gelato 2 palline": peso del pezzo se noto, altrimenti si toglie l'unità */
  const pk = (name) => Object.keys(PIECE_G).sort((a, b) => b.length - a.length).find(k => name === k || name.startsWith(k + " "));
  t = t.replace(new RegExp(`\\b${num} (?:pezzi|pezzo|palline|pallina|fette|fetta) (?:di |d )?([a-z]+(?: [a-z]+)?)`, "g"), (m, n, name) => { const k = pk(name); return k ? ` ${Math.round(PIECE_G[k] * val(n))}g ${name} ` : ` ${n} ${name} `; });
  t = t.replace(new RegExp(`\\b([a-z]+(?: [a-z]+)?) ${num} (?:pezzi|pezzo|palline|pallina)\\b`, "g"), (m, name, n) => { const k = pk(name); return k ? ` ${Math.round(PIECE_G[k] * val(n))}g ${name} ` : ` ${n} ${name} `; });
  return t.replace(/\s+/g, " ").trim();
}
