/* App.jsx — componente principale: collega dati persistenti, schede e schermate */
import { useState, useCallback } from "react";
import { C } from "./data/theme.js";
import { safeNum, calcStreak } from "./utils/helpers.js";
import { buildMeal, buildProductMeal } from "./utils/mealBuilder.js";
import { useAppData } from "./hooks/useAppData.js";
import { SetupScreen } from "./components/SetupScreen.jsx";
import { BootScreen } from "./components/BootScreen.jsx";
import { Header } from "./components/Header.jsx";
import { Toast } from "./components/Toast.jsx";
import { TodayTab } from "./components/TodayTab.jsx";
import { HistoryTab } from "./components/HistoryTab.jsx";
import { SettingsModal } from "./components/SettingsModal.jsx";
import { GlobalStyles } from "./components/GlobalStyles.jsx";

export default function NutriAI() {
  const data = useAppData();
  const [tab,setTab]                     = useState("oggi");
  const [toast,setToast]                 = useState(null);
  const [showSettings,setShowSettings]   = useState(false);
  const [editingProfile,setEditingProfile] = useState(false);

  const showToast = useCallback((msg,type="success") => { setToast({msg,type}); setTimeout(()=>setToast(null),2800); }, []);

  const handleAddMeal = (text, photo, mealType) => {
    const r = buildMeal(text, mealType, photo);
    if (r.error==="empty") return false;
    if (r.error) { showToast('⚠️ Alimento non riconosciuto, prova a riformulare (es. "pasta 180g")',"error"); return false; }
    data.addMeal(r.meal);
    if (r.warnings?.length) showToast(`⚠️ +${r.meal.calories} kcal – controlla: ${r.warnings[0]}`,"error");
    else showToast(`✅ +${r.meal.calories} kcal aggiunte`);
    return true;
  };

  const handleAddProduct = (product, grams, mealType) => {
    const meal = buildProductMeal(product, grams, mealType);
    data.addMeal(meal); showToast(`✅ +${meal.calories} kcal aggiunte`);
  };

  const handleDeleteMeal = (id) => { data.deleteMeal(id); showToast("🗑️ Pasto eliminato"); };

  if (data.booting) return <><BootScreen/><GlobalStyles/></>;

  if (!data.profile?.setup || editingProfile) {
    return (
      <>
        <SetupScreen
          initial={data.profile}
          onCancel={data.profile?.setup ? ()=>setEditingProfile(false) : null}
          onSave={p=>{ data.updateProfile(p); setEditingProfile(false); setShowSettings(false); }}
        />
        <GlobalStyles/>
      </>
    );
  }

  const profile  = data.profile;
  const macros   = profile.macros || {p:150,c:200,f:65};
  const kcalGoal = Math.max(safeNum(profile.kcal||profile.goal||2000,2000),800);
  const totals   = data.meals.reduce((a,m)=>({
    cal:a.cal+safeNum(m.calories), p:a.p+safeNum(m.protein), c:a.c+safeNum(m.carbs), f:a.f+safeNum(m.fat),
  }),{cal:0,p:0,c:0,f:0});
  const streak   = calcStreak(data.history);
  const histDays = Object.entries(data.history)
    .filter(([d,ms])=>d!==data.dayKey && ms.length>0)
    .sort((a,b)=>new Date(b[0])-new Date(a[0]))
    .slice(0,7);

  return (
    <div style={{minHeight:"100vh",background:C.bg,color:C.text,fontFamily:"'Inter','DM Sans',sans-serif",paddingBottom:80}}>
      <Toast toast={toast}/>
      <Header profile={profile} streak={streak} tab={tab} setTab={setTab} onOpenSettings={()=>setShowSettings(true)}/>

      <div style={{maxWidth:580,margin:"0 auto",padding:"18px 15px"}}>
        {tab==="oggi" && (
          <TodayTab
            meals={data.meals} totals={totals} macros={macros} kcalGoal={kcalGoal}
            glasses={data.glasses} setGlasses={data.setGlasses}
            onAddMeal={handleAddMeal} onAddProduct={handleAddProduct} onDeleteMeal={handleDeleteMeal} onUpdateMeal={data.updateMeal}
          />
        )}
        {tab==="storico" && <HistoryTab histDays={histDays} macros={macros} kcalGoal={kcalGoal} streak={streak}/>}
      </div>

      {showSettings && (
        <SettingsModal
          profile={profile} cloudReady={data.cloudReady}
          onEditProfile={()=>{ setShowSettings(false); setEditingProfile(true); }}
          onClose={()=>setShowSettings(false)}
        />
      )}
      <GlobalStyles/>
    </div>
  );
}
