/* openFoodFacts.js — prodotti confezionati da Open Food Facts (gratuito, senza chiavi, nessun credito Claude).
   Valori = quelli stampati sull'etichetta (per 100 g). Prima di mostrare un prodotto si controlla che le calorie
   tornino con i macro (4·P + 4·C + 9·F): i dati inseriti a mano da volontari a volte sono sbagliati e vengono scartati. */
const OFF = "https://world.openfoodfacts.org";
const FIELDS = "code,product_name,product_name_it,brands,nutriments,serving_size,serving_quantity,quantity";

const offNum = (v) => { const n = typeof v === "string" ? parseFloat(v.replace(",", ".")) : v; return Number.isFinite(n) ? n : null; };

/* Trasforma un prodotto grezzo di Open Food Facts in { code, name, brand, per100:{kcal,p,c,f}, servingG, servingLabel } oppure null */
export function parseProduct(raw) {
  if (!raw) return null;
  const n = raw.nutriments || {};
  let kcal = offNum(n["energy-kcal_100g"]);
  if (kcal == null) { const kj = offNum(n["energy_100g"]); if (kj != null) kcal = kj / 4.184; }
  const p = offNum(n["proteins_100g"]), c = offNum(n["carbohydrates_100g"]), f = offNum(n["fat_100g"]);
  const name = (raw.product_name_it || raw.product_name || "").trim();
  if (!name || kcal == null || p == null || c == null || f == null) return null;
  if (kcal < 0 || kcal > 900 || p + c + f > 105) return null;                       // impossibile
  const atwater = 4 * p + 4 * c + 9 * f;
  if (Math.abs(kcal - atwater) > Math.max(40, 0.25 * Math.max(kcal, atwater))) return null;   // etichetta inserita male
  const sg = offNum(raw.serving_quantity);
  return {
    code: String(raw.code || ""), name, brand: (raw.brands || "").split(",")[0].trim(),
    per100: { kcal: Math.round(kcal), p: Math.round(p * 10) / 10, c: Math.round(c * 10) / 10, f: Math.round(f * 10) / 10 },
    servingG: sg && sg > 0 && sg < 1000 ? sg : null, servingLabel: raw.serving_size || "",
  };
}

async function getJson(url) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 12000);
  try { const r = await fetch(url, { signal: ctl.signal }); if (!r.ok) throw new Error("HTTP " + r.status); return await r.json(); }
  finally { clearTimeout(t); }
}

export const isBarcode = (q) => /^\d{8,14}$/.test(String(q).replace(/\s/g, ""));

/* Cerca per nome (o per codice a barre se il testo è un numero di 8-14 cifre). Lancia un errore se manca la rete. */
export async function searchProducts(query) {
  const q = String(query).trim();
  if (!q) return [];
  if (isBarcode(q)) {
    const d = await getJson(`${OFF}/api/v2/product/${q.replace(/\s/g, "")}.json?fields=${FIELDS}`);
    const p = d.status === 1 ? parseProduct({ ...d.product, code: d.code || q }) : null;
    return p ? [p] : [];
  }
  const d = await getJson(`${OFF}/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=24&sort_by=unique_scans_n&lc=it&fields=${FIELDS}`);
  return (d.products || []).map(parseProduct).filter(Boolean).slice(0, 12);
}
