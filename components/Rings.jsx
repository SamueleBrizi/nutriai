/* Rings.jsx — anello di progresso calorie/macro */
import { C } from "../data/theme.js";
import { safePct, safeNum } from "../utils/helpers.js";

export function Ring({ eaten, goal, size=180, strokeW=10, color=C.teal, label="Rimanenti", unit="kcal" }) {
  const pct = safePct(eaten,goal);
  const over = goal>0 && eaten>goal;
  const col = over?C.red:pct>.88?C.amber:color;
  const r=(size/2)-strokeW-4, cx=size/2, cy=size/2;
  const circ=2*Math.PI*r, dash=pct*circ;
  const id=`g${color.replace(/[^a-z0-9]/gi,"")}${size}`;
  return (
    <div style={{ position:"relative",width:size,height:size,flexShrink:0 }}>
      <svg width={size} height={size} style={{ display:"block" }}>
        <defs><filter id={id}><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1a2035" strokeWidth={strokeW}/>
        {pct>0 && <circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeWidth={strokeW}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          transform={`rotate(-90 ${cx} ${cy})`} filter={`url(#${id})`}
          style={{ transition:"stroke-dasharray .65s cubic-bezier(.4,0,.2,1),stroke .35s" }}/>}
        {[0,25,50,75].map(p=>{ const a=(p/100*360-90)*Math.PI/180; return <line key={p} x1={cx+r*Math.cos(a)} y1={cy+r*Math.sin(a)} x2={cx+(r+5)*Math.cos(a)} y2={cy+(r+5)*Math.sin(a)} stroke={C.dim} strokeWidth={1.5}/>; })}
      </svg>
      <div style={{ position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",pointerEvents:"none" }}>
        <span style={{ fontSize:10,color:C.muted,textTransform:"uppercase",letterSpacing:".1em" }}>{over?"Eccesso":label}</span>
        <span style={{ fontSize:size>120?32:20,fontWeight:800,color:over?C.red:C.text,fontFamily:"'DM Mono',monospace",lineHeight:1.1,marginTop:2 }}>{over?`+${eaten-goal}`:Math.max(goal-eaten,0)}</span>
        <span style={{ fontSize:10,color:C.muted,marginTop:2 }}>{unit}</span>
        {goal>0 && <span style={{ fontSize:10,color:C.dim,marginTop:4 }}>{eaten} / {goal}</span>}
      </div>
    </div>
  );
}

export function MacroCard({ label, eaten, goal, color, icon }) {
  const pct=safePct(eaten,goal), over=goal>0&&eaten>goal;
  const col=over?C.red:pct>.9?C.amber:color;
  return (
    <div style={{ background:`${color}0c`,border:`1px solid ${color}22`,borderRadius:18,padding:"16px 10px",display:"flex",flexDirection:"column",alignItems:"center",gap:8,flex:"1 1 0" }}>
      <span style={{ fontSize:20 }}>{icon}</span>
      <Ring eaten={safeNum(eaten)} goal={safeNum(goal)} size={88} strokeW={7} color={color} label="left" unit="g"/>
      <div style={{ textAlign:"center",width:"100%" }}>
        <div style={{ fontSize:10,color:C.muted,textTransform:"uppercase",letterSpacing:".08em",marginBottom:4 }}>{label}</div>
        <div style={{ background:C.dim,borderRadius:6,height:5,overflow:"hidden" }}>
          <div style={{ width:`${Math.round(pct*100)}%`,height:"100%",background:col,borderRadius:6,transition:"width .6s" }}/>
        </div>
        <div style={{ display:"flex",justifyContent:"space-between",marginTop:4 }}>
          <span style={{ fontSize:10,color:C.dim }}>{eaten}g</span>
          <span style={{ fontSize:10,color:over?C.red:col,fontWeight:700 }}>{over?`+${eaten-goal}g`:`${Math.max(goal-eaten,0)}g left`}</span>
        </div>
      </div>
    </div>
  );
}
