/* BootScreen.jsx — schermata di caricamento mostrata mentre si ripristinano i dati salvati */
import { C } from "../data/theme.js";

export function BootScreen() {
  return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,fontFamily:"'Inter',sans-serif"}}>
      <div style={{fontSize:48,animation:"pulse 1.2s ease-in-out infinite"}}>🥗</div>
      <div style={{fontSize:13,color:C.muted}}>Carico i tuoi dati…</div>
    </div>
  );
}
