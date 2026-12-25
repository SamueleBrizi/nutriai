/* WaterTracker.jsx — tracciamento bicchieri d'acqua giornalieri */
import { C } from "../data/theme.js";
import { safePct } from "../utils/helpers.js";

export function WaterTracker({ glasses, setGlasses }) {
  const goal=8;
  return (
    <div style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:20,padding:"16px 18px" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12 }}>
        <span style={{ fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:".1em" }}>💧 Acqua</span>
        <span style={{ fontSize:13,color:C.teal,fontFamily:"'DM Mono',monospace",fontWeight:700 }}>{glasses}/{goal} bicchieri</span>
      </div>
      <div style={{ display:"flex",gap:6,flexWrap:"wrap",marginBottom:10 }}>
        {Array.from({length:goal}).map((_,i)=>(
          <button key={i} onClick={()=>setGlasses(i<glasses?i:i+1)} style={{ width:34,height:34,borderRadius:10,border:`1px solid ${i<glasses?"#3de8df55":C.border}`,background:i<glasses?"#3de8df18":C.dim,cursor:"pointer",fontSize:16,transition:"all .2s" }}>💧</button>
        ))}
      </div>
      <div style={{ background:C.dim,borderRadius:6,height:5,overflow:"hidden" }}>
        <div style={{ width:`${safePct(glasses,goal)*100}%`,height:"100%",background:C.teal,borderRadius:6,transition:"width .4s" }}/>
      </div>
    </div>
  );
}
