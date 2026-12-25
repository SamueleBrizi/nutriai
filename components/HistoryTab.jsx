/* HistoryTab.jsx — tab "Storico": ultimi 7 giorni con calorie e macro */
import { C } from "../data/theme.js";
import { safePct, safeNum } from "../utils/helpers.js";

export function HistoryTab({ histDays, macros, kcalGoal, streak }) {
  return (
    <>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <span style={{fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:".1em"}}>Ultimi 7 giorni</span>
        {streak>0 && <span style={{fontSize:13,color:C.amber,fontWeight:700}}>🔥 Streak: {streak}gg</span>}
      </div>
      {histDays.length===0 ? (
        <div style={{textAlign:"center",padding:"50px"}}>
          <div style={{fontSize:40,marginBottom:10,opacity:.3}}>📅</div>
          <p style={{color:C.muted}}>Nessuno storico disponibile</p>
        </div>
      ) : histDays.map(([d,ms])=>{
        const dc=ms.reduce((s,m)=>s+safeNum(m.calories),0);
        const dp=ms.reduce((s,m)=>s+safeNum(m.protein),0);
        const dcarb=ms.reduce((s,m)=>s+safeNum(m.carbs),0);
        const df=ms.reduce((s,m)=>s+safeNum(m.fat),0);
        const pct=safePct(dc,kcalGoal), over=dc>kcalGoal;
        const col=over?C.red:pct>.88?C.amber:C.teal;
        const lbl=new Date(d).toLocaleDateString("it-IT",{weekday:"short",day:"numeric",month:"short"});
        return (
          <div key={d} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:"16px 18px",marginBottom:8}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <span style={{fontSize:13,color:C.muted,textTransform:"capitalize"}}>{lbl}</span>
              <span style={{color:col,fontSize:15,fontWeight:800,fontFamily:"'DM Mono',monospace"}}>{dc} <span style={{fontSize:11,fontWeight:400,color:C.muted}}>kcal</span></span>
            </div>
            <div style={{background:C.dim,borderRadius:6,height:5,overflow:"hidden",marginBottom:10}}>
              <div style={{width:`${pct*100}%`,height:"100%",background:col,borderRadius:6}}/>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:5}}>
              {[["🥩 P",dp,macros.p,C.teal],["🍞 C",dcarb,macros.c,C.purple],["🥑 G",df,macros.f,C.pink]].map(([lb2,val,goal,c])=>(
                <div key={lb2} style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:11,color:C.muted,width:32}}>{lb2}</span>
                  <div style={{flex:1,background:C.dim,borderRadius:4,height:4,overflow:"hidden"}}>
                    <div style={{width:`${safePct(val,goal)*100}%`,height:"100%",background:c,borderRadius:4}}/>
                  </div>
                  <span style={{fontSize:11,color:c,fontFamily:"'DM Mono',monospace",width:48,textAlign:"right"}}>{val}g</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}
