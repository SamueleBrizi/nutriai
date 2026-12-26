/* TodayTab.jsx — tab "Oggi": calorie, macro, acqua, inserimento e lista pasti */
import { C, MEAL_META } from "../data/theme.js";
import { todayLabel, safeNum } from "../utils/helpers.js";
import { Ring, MacroCard } from "./Rings.jsx";
import { WaterTracker } from "./WaterTracker.jsx";
import { MealInput } from "./MealInput.jsx";
import { MealCard } from "./MealCard.jsx";

export function TodayTab({ meals, totals, macros, kcalGoal, glasses, setGlasses, onAddMeal, onAddProduct, onDeleteMeal, onUpdateMeal }) {
  return (
    <>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <span style={{fontSize:13,color:C.muted,background:C.surface,border:`1px solid ${C.border}`,borderRadius:20,padding:"5px 13px",textTransform:"capitalize"}}>📅 {todayLabel()}</span>
        <span style={{fontSize:12,color:C.dim,fontFamily:"'DM Mono',monospace"}}>{meals.length} pasti</span>
      </div>

      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:22,padding:"22px 18px",marginBottom:10,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
        <div style={{fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:".1em",marginBottom:4}}>🔥 Calorie</div>
        <Ring eaten={totals.cal} goal={kcalGoal}/>
        <div style={{display:"flex",gap:16,marginTop:4}}>
          {Object.entries(MEAL_META).map(([type,m])=>(
            <div key={type} style={{textAlign:"center"}}>
              <div style={{fontSize:10,color:C.dim}}>{m.icon}</div>
              <div style={{fontSize:12,color:m.color,fontFamily:"'DM Mono',monospace",fontWeight:700}}>{meals.filter(x=>x.mealType===type).reduce((s,x)=>s+safeNum(x.calories),0)}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:22,padding:"18px 14px",marginBottom:10}}>
        <div style={{fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:".1em",marginBottom:12}}>💊 Macronutrienti</div>
        <div style={{display:"flex",gap:8}}>
          <MacroCard label="Proteine"    eaten={totals.p} goal={macros.p} color={C.teal}   icon="🥩"/>
          <MacroCard label="Carboidrati" eaten={totals.c} goal={macros.c} color={C.purple} icon="🍞"/>
          <MacroCard label="Grassi"      eaten={totals.f} goal={macros.f} color={C.pink}   icon="🥑"/>
        </div>
      </div>

      <div style={{marginBottom:10}}>
        <WaterTracker glasses={glasses} setGlasses={setGlasses}/>
      </div>

      <MealInput onSubmit={onAddMeal} onAddProduct={onAddProduct}/>

      {meals.length>0 ? (
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <span style={{fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:".1em"}}>Pasti di oggi</span>
            <span style={{fontSize:12,color:C.dim,fontFamily:"'DM Mono',monospace"}}>{meals.length} · {totals.cal} kcal</span>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:7}}>
            {[...meals].reverse().map(m=><MealCard key={m.id} meal={m} onDelete={onDeleteMeal} onUpdate={onUpdateMeal}/>)}
          </div>
        </div>
      ) : (
        <div style={{textAlign:"center",padding:"44px 20px"}}>
          <div style={{fontSize:48,marginBottom:10,filter:"grayscale(1)",opacity:.3}}>🍽️</div>
          <p style={{margin:0,fontSize:14,color:C.muted}}>Nessun pasto ancora</p>
          <p style={{margin:"5px 0 0",fontSize:12,color:C.dim}}>Scrivi cosa hai mangiato, es. "2 uova e un panino"</p>
        </div>
      )}
    </>
  );
}
