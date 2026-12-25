/* cloudSync.js — copia di sicurezza di profilo, pasti e acqua nel database dell'artifact (capability "db").
   I dati stanno in data/users/<id>/: privati e legati all'account Claude, quindi ritrovi tutto anche se il
   browser o la scorciatoia in home cancellano lo storage locale. Se il db non è disponibile (utente non
   connesso) ogni funzione diventa un no-op e l'app usa solo lo storage locale. */
import { dayKeyToIso, isoToDayKey } from "./helpers.js";

let cloudCtx = null;
let cloudInitPromise = null;
const cloudQueues = {};
const cloudTimers = {};
const cloudLastCore = {};

function withTimeout(promise, ms) { return Promise.race([promise, new Promise(r=>setTimeout(()=>r(null), ms))]); }

export function initCloud() {
  if (cloudInitPromise) return cloudInitPromise;
  cloudInitPromise = (async () => {
    try {
      if (!window.claude || typeof window.claude.use !== "function") return null;
      const [db, user] = await Promise.all([ withTimeout(window.claude.use("db"), 8000), withTimeout(window.claude.use("user"), 8000) ]);
      if (!db || !user) return null;
      const uid = await user.id();
      if (!uid) return null;
      cloudCtx = { col: db.collection("data/users/"+uid) };
      return cloudCtx;
    } catch { return null; }
  })();
  return cloudInitPromise;
}

/* legge profilo e giorni salvati. null = cloud non disponibile / non raggiungibile */
export async function loadCloud() {
  const c = await initCloud();
  if (!c) return null;
  try {
    const snap = await withTimeout(c.col.limit(1000).get(), 10000);
    if (!snap) return null;
    const out = { profile:null, days:{} };
    snap.docs.forEach(d => {
      const data = d.data() || {};
      if (d.id === "profile") {
        out.profile = data.profile || null;
        cloudLastCore.profile = JSON.stringify({ profile: out.profile });
      } else if (d.id.startsWith("day-")) {
        const meals = Array.isArray(data.meals) ? data.meals : [];
        const water = Number(data.water) || 0;
        out.days[isoToDayKey(d.id.slice(4))] = { meals, water };
        cloudLastCore[d.id] = JSON.stringify({ meals, water });
      }
    });
    return out;
  } catch { return null; }
}

function schedule(id, core, extra) {
  const coreStr = JSON.stringify(core);
  if (cloudLastCore[id] === coreStr) return;                          // niente è cambiato: nessuna scrittura
  clearTimeout(cloudTimers[id]);
  cloudTimers[id] = setTimeout(async () => {
    const c = await initCloud();
    if (!c) return;
    const prev = cloudQueues[id] || Promise.resolve();                // una scrittura alla volta per documento
    cloudQueues[id] = prev.then(async () => {
      try { await c.col.doc(id).set({ ...core, ...extra }); cloudLastCore[id] = coreStr; } catch {}
    });
  }, 800);
}

export function cloudSaveProfile(profile) { schedule("profile", { profile }, {}); }

export function cloudSaveDay(dayKey, meals, water) {
  const iso = dayKeyToIso(dayKey);
  if (!iso) return;
  const id = "day-"+iso;
  const stripped = meals.map(m => ({ ...m, photo:null }));            // le foto restano solo sul dispositivo
  if (stripped.length===0 && !water && cloudLastCore[id]===undefined) return;   // non creo documenti vuoti
  schedule(id, { meals: stripped, water }, { updatedAt: Date.now() });
}
