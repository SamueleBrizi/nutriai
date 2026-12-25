/* Toast.jsx — messaggio temporaneo in alto */
import { C } from "../data/theme.js";

export function Toast({ toast }) {
  if (!toast) return null;
  const err = toast.type==="error";
  return (
    <div style={{position:"fixed",top:16,left:"50%",transform:"translateX(-50%)",background:err?"#2a1015":"#0f2a20",border:`1px solid ${err?C.red:C.green}`,borderRadius:14,padding:"10px 18px",color:err?C.red:C.green,fontSize:13,fontWeight:700,zIndex:999,boxShadow:"0 8px 32px #00000060",animation:"fadeIn .25s ease",maxWidth:"92vw",textAlign:"center"}}>
      {toast.msg}
    </div>
  );
}
