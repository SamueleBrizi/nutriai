/* Atoms.jsx — componenti atomici riutilizzabili */
import { C } from "../data/theme.js";

export function GradBtn({ children, onClick, disabled, style={} }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      background: disabled?C.dim:`linear-gradient(135deg,${C.teal},${C.purple})`,
      border:"none", borderRadius:14, color:disabled?C.muted:"#07080f",
      padding:"15px 20px", fontSize:15, fontWeight:700,
      cursor:disabled?"not-allowed":"pointer",
      fontFamily:"inherit", transition:"all .2s", width:"100%", ...style,
    }}>{children}</button>
  );
}

export function Tag({ children, color }) {
  return <span style={{ background:`${color}18`,color,borderRadius:8,padding:"3px 9px",fontSize:12,fontWeight:700,fontFamily:"'DM Mono',monospace" }}>{children}</span>;
}
