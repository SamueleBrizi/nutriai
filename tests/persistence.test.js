const fs = require("fs");
const babel = require("@babel/core");
const { JSDOM } = require("jsdom");

const html = fs.readFileSync("/tmp/NutriAI_test.html","utf8");
const m = html.match(/<script type="text\/babel"[^>]*>([\s\S]*?)<\/script>/);
const code = babel.transformSync(m[1], { presets:[["@babel/preset-react",{runtime:"classic"}]] }).code;   // verifica sintassi JSX
console.log("JSX compilato OK,", code.length, "byte");

const reactSrc = fs.readFileSync("/tmp/jt/node_modules/react/umd/react.development.js","utf8");
const domSrc   = fs.readFileSync("/tmp/jt/node_modules/react-dom/umd/react-dom.development.js","utf8");

function makeCloud(initialDocs){
  const store = { ...initialDocs }; let writes = 0;
  const db = { collection:()=>({
    limit:()=>({ get: async()=>({ docs:Object.entries(store).map(([id,v])=>({id,data:()=>v})) }) }),
    doc:(id)=>({ set: async(d)=>{ store[id]=JSON.parse(JSON.stringify(d)); writes++; } }),
  })};
  return { store, getWrites:()=>writes, claude:{ use: async(n)=> n==="db"?db : n==="user"?{id:async()=>"u1"} : null } };
}

async function run(name, { ls={}, cloud=null }, check){
  const dom = new JSDOM(`<!DOCTYPE html><div id="root"></div>`, { runScripts:"outside-only", pretendToBeVisual:true, url:"https://x.test/" });
  const w = dom.window;
  Object.entries(ls).forEach(([k,v])=>w.localStorage.setItem(k,v));
  if (cloud) w.claude = cloud.claude;
  w.eval(reactSrc); w.eval(domSrc);
  w.eval(code);
  await new Promise(r=>setTimeout(r,1500));
  await check(w, dom);
  console.log("✔", name);
  w.close();
}

const profile = { name:"Samuele", kcal:2400, macros:{p:150,c:260,f:70}, goalType:"massa", weight:"70", setup:true };
const text = w => w.document.body.textContent;

(async()=>{
  await run("nessun dato salvato -> mostra il setup", {}, async (w)=>{
    if(!text(w).includes("Benvenuto")) throw new Error("setup non mostrato: "+text(w).slice(0,80));
  });

  await run("profilo in localStorage -> NON chiede il setup", { ls:{ nutriai_v3_profile: JSON.stringify(profile) } }, async (w)=>{
    const t=text(w); if(t.includes("Benvenuto")) throw new Error("ha richiesto di nuovo il setup");
    if(!t.includes("Samuele")||!t.includes("Oggi")) throw new Error("app non mostrata");
  });

  await run("niente localStorage ma profilo nel cloud -> ripristino automatico", { cloud: makeCloud({ profile:{ profile } }) }, async (w)=>{
    const t=text(w); if(t.includes("Benvenuto")) throw new Error("setup richiesto nonostante il cloud");
    if(!t.includes("Samuele")) throw new Error("profilo non ripristinato: "+t.slice(0,80));
    if(!w.localStorage.getItem("nutriai_v3_profile")) throw new Error("profilo non copiato in locale");
  });

  const c = makeCloud({});
  await run("profilo locale + cloud vuoto -> backup scritto nel cloud", { ls:{ nutriai_v3_profile: JSON.stringify(profile) }, cloud:c }, async (w)=>{
    await new Promise(r=>setTimeout(r,1500));
    if(!c.store.profile) throw new Error("profilo non salvato nel cloud");
  });

  await run("aggiunta pasto '6 mandorle' -> salvato in locale e kcal corrette", { ls:{ nutriai_v3_profile: JSON.stringify(profile) } }, async (w)=>{
    const ta = w.document.querySelector("textarea");
    const setter = Object.getOwnPropertyDescriptor(w.HTMLTextAreaElement.prototype,"value").set;
    setter.call(ta,"6 mandorle"); ta.dispatchEvent(new w.Event("input",{bubbles:true}));
    await new Promise(r=>setTimeout(r,100));
    [...w.document.querySelectorAll("button")].find(b=>b.textContent.includes("Aggiungi pasto")).click();
    await new Promise(r=>setTimeout(r,300));
    const key = Object.keys(w.localStorage).find(k=>k.startsWith("nutriai_v3_meals_"));
    const meals = JSON.parse(w.localStorage.getItem(key));
    if(meals.length!==1 || meals[0].calories<35 || meals[0].calories>50) throw new Error("pasto errato "+JSON.stringify(meals));
  });

  const now=new Date(); const iso=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
  const meal={id:1,description:"pasta al pomodoro",mealType:"pranzo",calories:510,protein:18,carbs:90,fat:9,note:"",photo:null,time:"12:30"};
  await run("pasti di oggi ripristinati dal cloud", { ls:{ nutriai_v3_profile: JSON.stringify(profile) }, cloud: makeCloud({ ["day-"+iso]:{ meals:[meal], water:3 } }) }, async (w)=>{
    if(!text(w).includes("pasta al pomodoro")) throw new Error("pasto non ripristinato");
    if(w.localStorage.getItem("nutriai_water_"+now.toDateString())!=="3") throw new Error("acqua non ripristinata");
  });

  await run("impostazioni -> modifica profilo non cancella i dati e Annulla torna all'app", { ls:{ nutriai_v3_profile: JSON.stringify(profile) } }, async (w)=>{
    const click=(label)=>[...w.document.querySelectorAll("button")].find(b=>b.textContent.includes(label)).click();
    click("⚙️"); await new Promise(r=>setTimeout(r,100));
    if(!text(w).includes("Impostazioni")) throw new Error("impostazioni non aperte");
    click("Modifica profilo"); await new Promise(r=>setTimeout(r,100));
    if(!text(w).includes("Benvenuto")) throw new Error("setup di modifica non aperto");
    if(!w.document.querySelector("input").value) throw new Error("nome non precompilato");
    if(!w.localStorage.getItem("nutriai_v3_profile")) throw new Error("profilo cancellato!");
    click("Annulla"); await new Promise(r=>setTimeout(r,100));
    if(text(w).includes("Benvenuto")||!text(w).includes("Oggi")) throw new Error("non è tornato all'app");
  });
  console.log("TUTTI I TEST OK");
})().catch(e=>{ console.error("✘ FALLITO:", e.message); process.exit(1); });
