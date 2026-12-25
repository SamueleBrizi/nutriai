/* MealItemsEditor.jsx — elenco ingredienti di un pasto con grammi modificabili: i totali si ricalcolano esatti. */

import { C } from "../data/theme.js";
import { withGrams } from "../utils/mealMath.js";

export function MealItemsEditor({ items, onChange }) {
  const [drafts, setDrafts] = useState({});
  const editable = items.every(i => i.perG);
  if (!editable) return null;      // pasti salvati con la versione precedente: nessun dettaglio modificabile

  const commit = (idx) => {
    const raw = drafts[idx];
    if (raw === undefined) return;
    const g = parseFloat(String(raw).replace(",", "."));
    setDrafts(d => { const n = { ...d }; delete n[idx]; return n; });
    if (!isFinite(g) || g < 0 || g === items[idx].grams) return;
    onChange(items.map((it, i) => i === idx ? withGrams(it, g) : it));
  };
  const remove = (idx) => onChange(items.filter((_, i) => i !== idx));

  return (
    <div style={{ margin:"0 0 8px",fontSize:12,color:C.muted }}>
      {items.map((it, i) => (
        <div key={i} style={{ display:"flex",alignItems:"center",gap:6,padding:"3px 0" }}>
          <span style={{ flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{it.label}</span>
          <input inputMode="decimal" value={drafts[i] ?? String(Math.round(it.grams))}
            onChange={e => setDrafts(d => ({ ...d, [i]: e.target.value }))}
            onBlur={() => commit(i)} onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur(); }}
            style={{ width:54,background:"#0a0c14",border:`1px solid ${C.border}`,borderRadius:8,color:C.text,padding:"3px 6px",fontSize:12,textAlign:"right",fontFamily:"'DM Mono',monospace" }}/>
          <span style={{ width:14 }}>g</span>
          <span style={{ width:58,textAlign:"right",color:C.amber,fontFamily:"'DM Mono',monospace" }}>{it.kcal} kcal</span>
          <button onClick={() => remove(i)} title="Rimuovi" style={{ background:"none",border:"none",color:C.dim,cursor:"pointer",fontSize:12,padding:"0 2px" }}>✕</button>
        </div>
      ))}
    </div>
  );
}
