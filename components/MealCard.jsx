/* MealCard.jsx — scheda di un singolo pasto registrato */
import { C, MEAL_META } from "../data/theme.js";
import { safeNum } from "../utils/helpers.js";
import { Tag } from "./Atoms.jsx";
import { MealItemsEditor } from "./MealItemsEditor.jsx";
import { mealFromItems } from "../utils/mealMath.js";
import { checkItems } from "../utils/sanity.js";

export function MealCard({ meal, onDelete, onUpdate }) {
  const meta = MEAL_META[meal.mealType]||MEAL_META.spuntino;
  return (
    <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:18,padding:"15px 17px",display:"flex",gap:13,alignItems:"flex-start",position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",left:0,top:0,bottom:0,width:3,background:meta.color }}/>
      <div style={{ width:40,height:40,borderRadius:12,flexShrink:0,background:`${meta.color}15`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,marginLeft:4 }}>{meta.icon}</div>
      <div style={{ flex:1,minWidth:0 }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start" }}>
          <div style={{ flex:1,paddingRight:8 }}>
            <span style={{ fontSize:10,fontWeight:700,color:meta.color,textTransform:"uppercase",letterSpacing:".1em" }}>{meta.label}</span>
            {meal.time && <span style={{ fontSize:10,color:C.dim,marginLeft:8 }}>{meal.time}</span>}
            <p style={{ margin:"3px 0 8px",fontSize:14,color:C.text,lineHeight:1.4 }}>{meal.description}</p>
          </div>
          <button onClick={()=>onDelete(meal.id)} style={{ background:"none",border:"none",color:C.dim,cursor:"pointer",fontSize:14,padding:"2px 5px",borderRadius:6,transition:"color .2s" }}
            onMouseEnter={e=>e.currentTarget.style.color=C.red} onMouseLeave={e=>e.currentTarget.style.color=C.dim}>✕</button>
        </div>
        <div style={{ display:"flex",gap:5,flexWrap:"wrap",marginBottom:meal.photo?8:0 }}>
          <Tag color={C.amber}>{safeNum(meal.calories)} kcal</Tag>
          {safeNum(meal.protein)>0 && <Tag color={C.teal}>P {safeNum(meal.protein)}g</Tag>}
          {safeNum(meal.carbs)>0   && <Tag color={C.purple}>C {safeNum(meal.carbs)}g</Tag>}
          {safeNum(meal.fat)>0     && <Tag color={C.pink}>G {safeNum(meal.fat)}g</Tag>}
        </div>
        {Array.isArray(meal.items) && meal.items.length>0 && (
          <MealItemsEditor items={meal.items} onChange={items => onUpdate && onUpdate(mealFromItems(meal, items))}/>
        )}
        {Array.isArray(meal.items) && checkItems(meal.items, safeNum(meal.calories)).map((w,i)=>(
          <p key={i} style={{ margin:"0 0 6px",fontSize:12,color:C.amber }}>⚠️ {w} – tocca i grammi per correggere</p>
        ))}
        {meal.note && !(Array.isArray(meal.items) && meal.items.length>0) && <p style={{ margin:"0 0 6px",fontSize:12,color:C.muted,fontStyle:"italic",lineHeight:1.35 }}>💡 {meal.note}</p>}
        {meal.photo && <img src={meal.photo} alt="pasto" style={{ width:"100%",maxHeight:140,objectFit:"cover",borderRadius:10,border:`1px solid ${C.border}` }}/>}
      </div>
    </div>
  );
}
