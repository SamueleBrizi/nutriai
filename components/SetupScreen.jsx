/* SetupScreen.jsx — wizard di onboarding (nome, dati fisici, obiettivo) */
import { useState } from "react";
import { C } from "../data/theme.js";
import { calcMacros } from "../utils/helpers.js";
import { GradBtn } from "./Atoms.jsx";

export function SetupScreen({ onSave, onCancel, initial }) {
  const [name,setName]=useState(initial?.name||""); const [age,setAge]=useState(initial?.age||"");
  const [weight,setWeight]=useState(initial?.weight||""); const [height,setHeight]=useState(initial?.height||"");
  const [sex,setSex]=useState(initial?.sex||"m"); const [activity,setActivity]=useState(initial?.activity||"moderato");
  const [goalType,setGoalType]=useState(initial?.goalType||"mantenimento"); const [step,setStep]=useState(0);

  const actMult={sedentario:1.2,leggero:1.375,moderato:1.55,attivo:1.725,moltattivo:1.9};
  const goalDelta={perdita:-500,mantenimento:0,massa:300};
  const calcKcal=()=>{
    if(!weight||!height||!age) return 2000;
    const bmr=sex==="m"?10*+weight+6.25*+height-5*+age+5:10*+weight+6.25*+height-5*+age-161;
    return Math.max(Math.round(bmr*actMult[activity]+goalDelta[goalType]),1200);
  };
  const kcal=calcKcal(); const macros=calcMacros(goalType,kcal,weight);

  const inp={background:"#0a0c14",border:`1px solid ${C.border}`,borderRadius:14,color:C.text,padding:"13px 15px",fontSize:15,width:"100%",fontFamily:"inherit",outline:"none",boxSizing:"border-box",transition:"border-color .2s"};
  const lbl={color:C.muted,fontSize:11,marginBottom:6,display:"block",textTransform:"uppercase",letterSpacing:".1em"};

  const steps=[
    <div key="s0" style={{display:"flex",flexDirection:"column",gap:18}}>
      <div style={{textAlign:"center",padding:"8px 0 16px"}}>
        <div style={{fontSize:52,marginBottom:8}}>👋</div>
        <h2 style={{margin:0,fontSize:24,fontWeight:800,color:C.text}}>Benvenuto!</h2>
        <p style={{margin:"6px 0 0",color:C.muted,fontSize:14}}>Inizia il tuo percorso nutrizionale</p>
      </div>
      <div><label style={lbl}>Come ti chiami?</label>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Il tuo nome" style={inp}
          onFocus={e=>e.target.style.borderColor=C.teal} onBlur={e=>e.target.style.borderColor=C.border}/>
      </div>
      <div style={{display:"flex",gap:8}}>
        {[["m","👨 Uomo"],["f","👩 Donna"]].map(([v,lb])=>(
          <button key={v} onClick={()=>setSex(v)} style={{flex:1,padding:"12px",background:sex===v?`${C.teal}15`:"#0a0c14",border:`1px solid ${sex===v?C.teal:C.border}`,borderRadius:12,color:sex===v?C.teal:C.muted,cursor:"pointer",fontFamily:"inherit",fontSize:14,fontWeight:sex===v?700:400,transition:"all .2s"}}>{lb}</button>
        ))}
      </div>
      <GradBtn onClick={()=>setStep(1)} disabled={!name.trim()}>Avanti →</GradBtn>
      {onCancel && <button onClick={onCancel} style={{background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>Annulla</button>}
      <p style={{margin:0,textAlign:"center",fontSize:11,color:C.dim,lineHeight:1.5}}>Lo fai una volta sola: i tuoi dati restano salvati.</p>
    </div>,

    <div key="s1" style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{textAlign:"center",padding:"8px 0 14px"}}>
        <div style={{fontSize:44,marginBottom:6}}>📏</div>
        <h2 style={{margin:0,fontSize:20,fontWeight:800,color:C.text}}>Dati fisici</h2>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
        {[["Età","30",age,setAge],["Peso kg","70",weight,setWeight],["Altezza cm","175",height,setHeight]].map(([l,ph,v,sv])=>(
          <div key={l}><label style={lbl}>{l}</label>
            <input value={v} onChange={e=>sv(e.target.value)} type="number" placeholder={ph} style={inp}
              onFocus={e=>e.target.style.borderColor=C.teal} onBlur={e=>e.target.style.borderColor=C.border}/>
          </div>
        ))}
      </div>
      <div><label style={lbl}>Attività fisica</label>
        <select value={activity} onChange={e=>setActivity(e.target.value)} style={{...inp,appearance:"none"}}>
          <option value="sedentario">😴 Sedentario</option>
          <option value="leggero">🚶 Leggero (1-3 gg/sett)</option>
          <option value="moderato">🏃 Moderato (3-5 gg/sett)</option>
          <option value="attivo">💪 Attivo (6-7 gg/sett)</option>
          <option value="moltattivo">🔥 Molto attivo</option>
        </select>
      </div>
      <div style={{display:"flex",gap:8}}>
        <button onClick={()=>setStep(0)} style={{flex:"0 0 48px",background:"none",border:`1px solid ${C.border}`,borderRadius:12,color:C.muted,cursor:"pointer",fontSize:18}}>←</button>
        <GradBtn onClick={()=>setStep(2)} disabled={!age||!weight||!height} style={{flex:1}}>Avanti →</GradBtn>
      </div>
    </div>,

    <div key="s2" style={{display:"flex",flexDirection:"column",gap:12}}>
      <div style={{textAlign:"center",padding:"8px 0 14px"}}>
        <div style={{fontSize:44,marginBottom:6}}>🎯</div>
        <h2 style={{margin:0,fontSize:20,fontWeight:800,color:C.text}}>Obiettivo</h2>
      </div>
      {[["perdita","📉","Perdita peso","Deficit -500 kcal"],["mantenimento","⚖️","Mantenimento","Equilibrio calorico"],["massa","📈","Aumento massa","Surplus +300 kcal"]].map(([v,ic,lb,sub])=>(
        <button key={v} onClick={()=>setGoalType(v)} style={{background:goalType===v?`linear-gradient(135deg,${C.teal}15,${C.purple}15)`:"#0a0c14",border:`1px solid ${goalType===v?C.teal:C.border}`,borderRadius:14,padding:"13px 16px",cursor:"pointer",display:"flex",alignItems:"center",gap:12,textAlign:"left",transition:"all .2s"}}>
          <span style={{fontSize:24}}>{ic}</span>
          <div><div style={{color:goalType===v?C.text:C.muted,fontWeight:700,fontSize:14,fontFamily:"inherit"}}>{lb}</div><div style={{color:C.muted,fontSize:12,fontFamily:"inherit"}}>{sub}</div></div>
          {goalType===v&&<span style={{marginLeft:"auto",color:C.teal,fontSize:16}}>✓</span>}
        </button>
      ))}
      {weight&&height&&age&&(
        <div style={{background:`${C.teal}0a`,border:`1px solid ${C.teal}25`,borderRadius:14,padding:"14px"}}>
          <div style={{textAlign:"center",marginBottom:10}}>
            <span style={{color:C.muted,fontSize:12}}>Fabbisogno: </span>
            <span style={{color:C.teal,fontSize:22,fontWeight:800,fontFamily:"'DM Mono',monospace"}}>{kcal} kcal/g</span>
          </div>
          <div style={{display:"flex",gap:8}}>
            {[["🥩","P",macros.p,C.teal],["🍞","C",macros.c,C.purple],["🥑","G",macros.f,C.pink]].map(([ic,lb,v,col])=>(
              <div key={lb} style={{flex:1,background:`${col}10`,borderRadius:10,padding:"8px 4px",textAlign:"center"}}>
                <div style={{fontSize:15}}>{ic}</div>
                <div style={{fontSize:14,fontWeight:800,color:col,fontFamily:"'DM Mono',monospace"}}>{v}g</div>
                <div style={{fontSize:9,color:C.muted}}>{lb}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div style={{display:"flex",gap:8}}>
        <button onClick={()=>setStep(1)} style={{flex:"0 0 48px",background:"none",border:`1px solid ${C.border}`,borderRadius:12,color:C.muted,cursor:"pointer",fontSize:18}}>←</button>
        <GradBtn onClick={()=>onSave({name:name.trim(),kcal,macros,goalType,weight,age,height,sex,activity})} style={{flex:1}}>Inizia 🚀</GradBtn>
      </div>
    </div>,
  ];

  return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:24,fontFamily:"'Inter',sans-serif"}}>
      <div style={{width:"100%",maxWidth:420}}>
        <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:28}}>
          {[0,1,2].map(i=><div key={i} style={{width:i===step?22:8,height:8,borderRadius:4,background:i<=step?C.teal:C.dim,transition:"all .3s"}}/>)}
        </div>
        {steps[step]}
      </div>
    </div>
  );
}
