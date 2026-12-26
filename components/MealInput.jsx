/* MealInput.jsx — riquadro "Aggiungi pasto": tipo pasto, testo, suggerimenti rapidi, foto allegata */
import { useState, useRef } from "react";
import { C, MEAL_META, QUICK_ADDS } from "../data/theme.js";
import { compressImage } from "../utils/image.js";
import { ProductSearch } from "./ProductSearch.jsx";

export function MealInput({ onSubmit, onAddProduct }) {
  const [input,setInput]               = useState("");
  const [mealType,setMealType]         = useState("pranzo");
  const [quickVisible,setQuickVisible] = useState(false);
  const [photo,setPhoto]               = useState(null);
  const [showProduct,setShowProduct]   = useState(false);
  const fileRef = useRef(null);

  const submit = (text) => {
    const ok = onSubmit(text, photo, mealType);
    if (ok) { setInput(""); setPhoto(null); setQuickVisible(false); }
  };

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const data = await compressImage(file);
    if (data) setPhoto(data);
    e.target.value = "";
  };

  const empty = !input.trim();

  return (
    <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:22,padding:"18px",marginBottom:10}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <p style={{margin:0,fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:".1em"}}>✏️ Aggiungi pasto</p>
        <button onClick={()=>setQuickVisible(v=>!v)} style={{background:`${C.purple}15`,border:`1px solid ${C.purple}30`,borderRadius:8,color:C.purple,padding:"4px 10px",cursor:"pointer",fontSize:11,fontFamily:"inherit",fontWeight:600}}>
          {quickVisible?"Chiudi":"⚡ Veloci"}
        </button>
      </div>

      {quickVisible && (
        <div style={{marginBottom:12}}>
          <div style={{fontSize:11,color:C.dim,marginBottom:6}}>Suggerimenti {MEAL_META[mealType].label.toLowerCase()}:</div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {QUICK_ADDS[mealType].map(s=>(
              <button key={s} onClick={()=>submit(s)} style={{background:C.dim,border:"none",borderRadius:8,color:C.muted,padding:"6px 10px",cursor:"pointer",fontSize:12,fontFamily:"inherit",transition:"all .2s"}}
                onMouseEnter={e=>e.currentTarget.style.background=`${C.teal}20`}
                onMouseLeave={e=>e.currentTarget.style.background=C.dim}>{s}</button>
            ))}
          </div>
        </div>
      )}

      <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap"}}>
        {Object.entries(MEAL_META).map(([k,m])=>(
          <button key={k} onClick={()=>setMealType(k)} style={{padding:"7px 13px",background:mealType===k?`${m.color}18`:"#0a0c14",border:`1px solid ${mealType===k?m.color:C.border}`,borderRadius:20,color:mealType===k?m.color:C.muted,fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:mealType===k?700:400,transition:"all .2s",display:"flex",alignItems:"center",gap:4}}>{m.icon} {m.label}</button>
        ))}
      </div>

      <textarea value={input} onChange={e=>setInput(e.target.value)}
        onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();submit(input);} }}
        placeholder={`Descrivi la tua ${MEAL_META[mealType].label.toLowerCase()}… es. "pasta al pomodoro 180g"`}
        style={{width:"100%",minHeight:84,background:"#0a0c14",border:`1px solid ${C.border}`,borderRadius:13,color:C.text,padding:"13px",fontSize:14,fontFamily:"inherit",resize:"vertical",outline:"none",boxSizing:"border-box",lineHeight:1.55,transition:"border-color .2s"}}
        onFocus={e=>e.target.style.borderColor=C.teal} onBlur={e=>e.target.style.borderColor=C.border}
      />
      <p style={{margin:"6px 2px 0",fontSize:11,color:C.dim,lineHeight:1.4}}>💡 Valori da tabelle INRAN/USDA, calcolo locale gratuito. Carne, pesce, pasta e riso sono intesi a CRUDO (pesati prima della cottura): scrivi "cotto", "alla griglia" o "al forno" per i valori da cotto. Indica i grammi (es. "pollo 150g", "pasta 80g").</p>

      {photo && (
        <div style={{position:"relative",marginTop:10}}>
          <img src={photo} alt="Foto pasto" style={{width:"100%",maxHeight:200,objectFit:"cover",borderRadius:13,border:`1px solid ${C.teal}40`}}/>
          <button onClick={()=>setPhoto(null)} style={{position:"absolute",top:8,right:8,background:"#00000099",border:"none",borderRadius:20,color:"#fff",width:28,height:28,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
          <div style={{position:"absolute",bottom:8,left:8,background:"#00000099",borderRadius:8,padding:"3px 8px",fontSize:11,color:C.teal}}>📸 Allegata (solo diario)</div>
        </div>
      )}

      <div style={{display:"flex",gap:8,marginTop:10}}>
        <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{display:"none"}}/>
        <button onClick={()=>fileRef.current?.click()} style={{
          width:50,height:50,flexShrink:0,background:photo?`${C.teal}20`:"#0a0c14",border:`1px solid ${photo?C.teal:C.border}`,
          borderRadius:13,cursor:"pointer",fontSize:22,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s",
        }} title="Allega una foto al diario (non analizzata)">📷</button>
        <button onClick={()=>setShowProduct(true)} style={{
          width:50,height:50,flexShrink:0,background:"#0a0c14",border:`1px solid ${C.border}`,borderRadius:13,cursor:"pointer",fontSize:22,
          display:"flex",alignItems:"center",justifyContent:"center",
        }} title="Cerca un prodotto confezionato (nome o codice a barre)">🔎</button>
        <button onClick={()=>submit(input)} disabled={empty} style={{
          flex:1,height:50,background:empty?C.dim:`linear-gradient(135deg,${C.teal},${C.purple})`,border:"none",borderRadius:13,
          color:empty?C.muted:"#07080f",fontSize:15,fontWeight:700,cursor:empty?"not-allowed":"pointer",fontFamily:"inherit",transition:"all .2s",
          display:"flex",alignItems:"center",justifyContent:"center",gap:8,
        }}>✅ Aggiungi pasto</button>
      </div>
      {showProduct && <ProductSearch onClose={()=>setShowProduct(false)} onAdd={(p,g)=>{ onAddProduct(p,g,mealType); setShowProduct(false); }}/>}
    </div>
  );
}
