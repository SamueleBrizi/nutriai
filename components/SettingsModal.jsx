/* SettingsModal.jsx — impostazioni: stato salvataggio e modifica profilo (senza mai cancellare i dati) */
import { C, GOAL_LABELS } from "../data/theme.js";
import { GradBtn } from "./Atoms.jsx";

export function SettingsModal({ profile, cloudReady, onEditProfile, onClose }) {
  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"#000000b0",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:380,background:C.surface,border:`1px solid ${C.border}`,borderRadius:22,padding:22,display:"flex",flexDirection:"column",gap:14}}>
        <div style={{fontSize:16,fontWeight:800,color:C.text}}>⚙️ Impostazioni</div>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:"12px 14px",fontSize:13,color:C.muted,lineHeight:1.7}}>
          <div><span style={{color:C.text,fontWeight:700}}>{profile.name}</span> · {GOAL_LABELS[profile.goalType]||GOAL_LABELS.mantenimento}</div>
          <div>Obiettivo: <span style={{color:C.teal,fontFamily:"'DM Mono',monospace"}}>{profile.kcal} kcal</span> · P {profile.macros?.p}g · C {profile.macros?.c}g · G {profile.macros?.f}g</div>
        </div>
        <div style={{fontSize:12,color:C.muted,lineHeight:1.5}}>
          {cloudReady ? "☁️ Backup attivo: profilo e pasti sono salvati anche nel tuo account e restano disponibili se riapri l'app." : "💾 Profilo e pasti sono salvati su questo dispositivo, non devi registrarti di nuovo."}
        </div>
        <GradBtn onClick={onEditProfile}>✏️ Modifica profilo e obiettivo</GradBtn>
        <div style={{fontSize:11,color:C.dim,lineHeight:1.5}}>
          Valori nutrizionali stimati, calcolati sul dispositivo (nessun costo). Piatti italiani: tabelle curate. Altri alimenti: {(typeof window!=="undefined" && window.USDA_ATTRIBUTION) || "database USDA (CC-BY-4.0)"}
        </div>
        <button onClick={onClose} style={{background:"none",border:`1px solid ${C.border}`,borderRadius:14,color:C.muted,padding:"12px",cursor:"pointer",fontSize:14,fontFamily:"inherit"}}>Chiudi</button>
      </div>
    </div>
  );
}
