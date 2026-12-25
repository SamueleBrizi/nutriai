/* helpers.js — funzioni di utilità generiche usate in tutta l'app */

export const todayKey = () => new Date().toDateString();
export const todayLabel = () => new Date().toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"});
export const safePct = (a,b) => b>0 ? Math.min(Math.max(a/b,0),1) : 0;
export const safeNum = (v,fb=0) => { const n=Number(v); return isFinite(n)&&n>=0 ? Math.round(n) : fb; };

export function calcMacros(goalType, kcal, weight) {
  const w = Math.max(parseFloat(weight)||70, 30);
  const k = Math.max(safeNum(kcal,2000), 800);
  const pG = goalType==="perdita" ? w*2.2 : goalType==="massa" ? w*2.0 : w*1.8;
  const fG = goalType==="perdita" ? k*0.25/9 : goalType==="massa" ? k*0.30/9 : k*0.28/9;
  const cG = Math.max((k - pG*4 - fG*9)/4, 50);
  return { p:Math.round(pG), c:Math.round(cG), f:Math.round(fG) };
}

/* chiavi giorno: l'app usa toDateString() in locale, il cloud usa YYYY-MM-DD */
export const isoOf = (d) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
export const dayKeyToIso = (key) => { const d=new Date(key); return isNaN(d) ? null : isoOf(d); };
export const isoToDayKey = (iso) => { const [y,m,d]=iso.split("-").map(Number); return new Date(y,m-1,d).toDateString(); };

/* giorni consecutivi (ieri e indietro) con almeno un pasto registrato */
export function calcStreak(history) {
  let s=0, d=new Date(); d.setDate(d.getDate()-1);
  while (history[d.toDateString()]?.length>0) { s++; d.setDate(d.getDate()-1); }
  return s;
}
