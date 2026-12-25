/* GlobalStyles.jsx — font, scrollbar e animazioni globali */
import { C } from "../data/theme.js";

export function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500;700&family=Inter:wght@400;500;700;800&display=swap');
      *{box-sizing:border-box;-webkit-font-smoothing:antialiased;}
      ::-webkit-scrollbar{width:4px;}
      ::-webkit-scrollbar-track{background:${C.bg};}
      ::-webkit-scrollbar-thumb{background:${C.dim};border-radius:4px;}
      @keyframes fadeIn{from{opacity:0;transform:translateX(-50%) translateY(-8px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
      @keyframes pulse{0%,100%{opacity:.5}50%{opacity:1}}
    `}</style>
  );
}
