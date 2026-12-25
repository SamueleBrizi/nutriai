/* Header.jsx — barra superiore con titolo, profilo, streak e tab */
import { C, GOAL_LABELS } from "../data/theme.js";

export function Header({ profile, streak, tab, setTab, onOpenSettings }) {
  return (
    <div style={{background:`${C.surface}f0`,backdropFilter:"blur(20px)",borderBottom:`1px solid ${C.border}`,padding:"0 18px",position:"sticky",top:0,zIndex:20}}>
      <div style={{maxWidth:580,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 0 11px"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:36,height:36,borderRadius:11,background:`linear-gradient(135deg,${C.teal},${C.purple})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🥗</div>
            <div>
              <div style={{fontSize:16,fontWeight:800,background:`linear-gradient(135deg,${C.teal},${C.purple})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>NutriAI</div>
              <div style={{fontSize:11,color:C.muted,marginTop:-1}}>
                {profile.name} · {GOAL_LABELS[profile.goalType]||GOAL_LABELS.mantenimento}
                {streak>0 && <span style={{marginLeft:6,color:C.amber}}>🔥{streak}g</span>}
              </div>
            </div>
          </div>
          <button onClick={onOpenSettings} style={{background:"none",border:`1px solid ${C.border}`,borderRadius:10,color:C.muted,padding:"6px 11px",cursor:"pointer",fontSize:12,fontFamily:"inherit"}}>⚙️</button>
        </div>
        <div style={{display:"flex"}}>
          {[["oggi","📅 Oggi"],["storico","📊 Storico"]].map(([id,lb])=>(
            <button key={id} onClick={()=>setTab(id)} style={{flex:1,padding:"10px 0",background:"none",border:"none",borderBottom:`2px solid ${tab===id?C.teal:"transparent"}`,color:tab===id?C.teal:C.muted,fontSize:12,fontWeight:tab===id?700:400,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase",letterSpacing:".08em",transition:"all .2s"}}>{lb}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
