/* ProductSearch.jsx — finestra "Prodotto confezionato": cerca su Open Food Facts per nome o codice a barre,
   scegli i grammi (di default la porzione indicata in etichetta) e aggiungi il prodotto al pasto. */
import { useState, useRef } from "react";
import { C } from "../data/theme.js";
import { searchProducts, isBarcode } from "../utils/openFoodFacts.js";

export function ProductSearch({ onAdd, onClose }) {
  const [q,setQ]             = useState("");
  const [busy,setBusy]       = useState(false);
  const [results,setResults] = useState(null);
  const [error,setError]     = useState("");
  const [picked,setPicked]   = useState(null);
  const [grams,setGrams]     = useState("");
  const fileRef = useRef(null);
  const canScan = typeof window !== "undefined" && "BarcodeDetector" in window;

  const run = async (text) => {
    const query = (text ?? q).trim(); if (!query) return;
    setBusy(true); setError(""); setResults(null); setPicked(null);
    try {
      const r = await searchProducts(query);
      setResults(r);
      if (!r.length) setError(isBarcode(query) ? "Codice non trovato nel database." : "Nessun prodotto trovato: prova con marca e nome (es. “Nutella Ferrero”).");
    } catch (e) {
      setError("Serve internet (funziona solo nell'app installata, non nella pagina dentro Claude).");
    }
    setBusy(false);
  };

  const scan = async (e) => {
    const file = e.target.files?.[0]; e.target.value = ""; if (!file) return;
    try {
      const det = new window.BarcodeDetector({ formats:["ean_13","ean_8","upc_a","upc_e"] });
      const codes = await det.detect(await createImageBitmap(file));
      if (!codes.length) { setError("Codice non letto: riprova con la foto più vicina, oppure scrivi il numero sotto il codice."); return; }
      setQ(codes[0].rawValue); run(codes[0].rawValue);
    } catch { setError("Lettura del codice non disponibile: scrivi il numero sotto il codice a barre."); }
  };

  const pick = (p) => { setPicked(p); setGrams(String(Math.round(p.servingG || 100))); };
  const g = Math.max(0, parseFloat(String(grams).replace(",", ".")) || 0);
  const k = picked ? picked.per100 : null;
  const tot = k ? { kcal:Math.round(k.kcal*g/100), p:Math.round(k.p*g)/100, c:Math.round(k.c*g)/100, f:Math.round(k.f*g)/100 } : null;

  const box = {background:"#0a0c14",border:`1px solid ${C.border}`,borderRadius:13,color:C.text,padding:"12px",fontSize:14,fontFamily:"inherit",outline:"none",boxSizing:"border-box"};
  return (
    <div style={{position:"fixed",inset:0,background:"#000000cc",zIndex:60,display:"flex",alignItems:"flex-end",justifyContent:"center"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:520,maxHeight:"88vh",overflowY:"auto",background:C.surface,border:`1px solid ${C.border}`,borderRadius:"22px 22px 0 0",padding:"18px 16px 26px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <span style={{fontSize:13,color:C.text,fontWeight:700}}>🔎 Prodotto confezionato</span>
          <button onClick={onClose} style={{background:"none",border:"none",color:C.muted,fontSize:20,cursor:"pointer"}}>✕</button>
        </div>
        <div style={{display:"flex",gap:8}}>
          <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")run();}} placeholder="Nome e marca, o codice a barre" inputMode="search" style={{...box,flex:1,minWidth:0}}/>
          {canScan && <>
            <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={scan} style={{display:"none"}}/>
            <button onClick={()=>fileRef.current?.click()} title="Scatta il codice a barre" style={{...box,width:48,cursor:"pointer",fontSize:20,padding:0}}>▮▯</button>
          </>}
          <button onClick={()=>run()} disabled={busy||!q.trim()} style={{...box,width:48,cursor:"pointer",fontSize:18,padding:0,background:`linear-gradient(135deg,${C.teal},${C.purple})`,border:"none"}}>{busy?"…":"🔍"}</button>
        </div>
        <p style={{margin:"6px 2px 0",fontSize:11,color:C.dim,lineHeight:1.4}}>Valori dell'etichetta da Open Food Facts (gratuito). Prodotti con calorie incoerenti vengono nascosti.</p>
        {error && <p style={{margin:"12px 2px 0",fontSize:13,color:C.pink||"#ff6b8a"}}>{error}</p>}

        {!picked && results && results.length>0 && (
          <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:12}}>
            {results.map(p=>(
              <button key={p.code+p.name} onClick={()=>pick(p)} style={{...box,textAlign:"left",cursor:"pointer",padding:"10px 12px"}}>
                <div style={{fontSize:14,fontWeight:600}}>{p.name}</div>
                <div style={{fontSize:11,color:C.muted,marginTop:2}}>{p.brand?p.brand+" · ":""}{p.per100.kcal} kcal/100g · P {p.per100.p} · C {p.per100.c} · G {p.per100.f}</div>
              </button>
            ))}
          </div>
        )}

        {picked && (
          <div style={{marginTop:14}}>
            <div style={{fontSize:15,fontWeight:700}}>{picked.name}</div>
            <div style={{fontSize:12,color:C.muted,marginBottom:10}}>{picked.brand} · {picked.per100.kcal} kcal/100g{picked.servingLabel?` · porzione: ${picked.servingLabel}`:""}</div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <input value={grams} onChange={e=>setGrams(e.target.value)} inputMode="decimal" style={{...box,width:110}}/>
              <span style={{color:C.muted,fontSize:14}}>grammi</span>
              {picked.servingG && <button onClick={()=>setGrams(String(picked.servingG))} style={{...box,cursor:"pointer",padding:"8px 10px",fontSize:12}}>1 porzione</button>}
              <button onClick={()=>setGrams("100")} style={{...box,cursor:"pointer",padding:"8px 10px",fontSize:12}}>100 g</button>
            </div>
            <div style={{margin:"12px 0",padding:"10px 12px",background:"#0a0c14",borderRadius:13,border:`1px solid ${C.border}`,fontSize:14}}>
              <b style={{color:C.teal}}>{tot.kcal} kcal</b> · P {tot.p} g · C {tot.c} g · G {tot.f} g
            </div>
            <button onClick={()=>{ if(g>0) onAdd(picked, g); }} disabled={g<=0} style={{width:"100%",height:48,border:"none",borderRadius:13,fontWeight:700,fontSize:15,cursor:g>0?"pointer":"not-allowed",fontFamily:"inherit",
              background:g>0?`linear-gradient(135deg,${C.teal},${C.purple})`:C.dim,color:g>0?"#07080f":C.muted}}>✅ Aggiungi al pasto</button>
          </div>
        )}
      </div>
    </div>
  );
}
