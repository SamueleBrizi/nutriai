/* storage.js — persistenza locale (localStorage) di profilo, pasti, acqua e storico.
   Ogni funzione è protetta da try/catch: se lo storage non è disponibile l'app continua a funzionare. */

const PROFILE_KEY = "nutriai_v3_profile";
const MEALS_PREFIX = "nutriai_v3_meals_";
const WATER_PREFIX = "nutriai_water_";

function parse(s, fallback) { try { const v = JSON.parse(s); return v ?? fallback; } catch { return fallback; } }

export function loadProfile() { try { return parse(localStorage.getItem(PROFILE_KEY), null); } catch { return null; } }
export function saveProfile(p) { try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); return true; } catch { return false; } }

export function loadMeals(dayKey) { try { return parse(localStorage.getItem(MEALS_PREFIX+dayKey), []); } catch { return []; } }
export function saveMeals(dayKey, meals) {
  try { localStorage.setItem(MEALS_PREFIX+dayKey, JSON.stringify(meals)); return true; }
  catch {
    // quota piena (di solito per le foto): riprovo senza foto così i pasti non si perdono
    try { localStorage.setItem(MEALS_PREFIX+dayKey, JSON.stringify(meals.map(m=>({ ...m, photo:null })))); return true; }
    catch { return false; }
  }
}

export function loadWater(dayKey) { try { return parseInt(localStorage.getItem(WATER_PREFIX+dayKey)) || 0; } catch { return 0; } }
export function saveWater(dayKey, n) { try { localStorage.setItem(WATER_PREFIX+dayKey, String(n)); } catch {} }

export function loadHistory() {
  const out = {};
  try {
    Object.keys(localStorage).filter(k=>k.startsWith(MEALS_PREFIX)).forEach(k=>{
      out[k.slice(MEALS_PREFIX.length)] = parse(localStorage.getItem(k), []);
    });
  } catch {}
  return out;
}

/* chiede al browser di non cancellare i dati del sito quando libera spazio */
export function requestPersistence() { try { navigator.storage?.persist?.(); } catch {} }
