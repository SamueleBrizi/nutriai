/* buildPwa.mjs — crea la cartella "app installabile" (PWA) partendo dai moduli.
   Uso: node tools/buildPwa.mjs <cartella_out>   (richiede @babel/core, @babel/preset-react, react, react-dom in NODE_PATH)
   Passi: 1) build.sh -> pagina unica  2) dati USDA -> usda-data.js  3) codice React compilato -> app.js (niente Babel nel telefono)
          4) React locale (vendor/)  5) manifest, icone, service worker con elenco file e versione. */
import fs from "fs"; import path from "path"; import { execSync } from "child_process"; import { createRequire } from "module";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const out = path.resolve(process.argv[2] || "dist-pwa");
const req = createRequire(process.env.NODE_PATH ? path.join(process.env.NODE_PATH, "x.js") : import.meta.url);
const babel = req("@babel/core");
const nm = (p) => path.join(process.env.NODE_PATH, p);

fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(path.join(out, "vendor"), { recursive: true });
const tmpHtml = path.join(out, "_full.html");
execSync(`bash build/build.sh ${tmpHtml}`, { cwd: root, stdio: "pipe" });
const html = fs.readFileSync(tmpHtml, "utf8"); fs.rmSync(tmpHtml);

// dati USDA = tutti i <script> semplici prima dello script Babel
const babelIdx = html.indexOf('<script type="text/babel"');
const usda = [...html.slice(0, babelIdx).matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m => m[1]).join("\n");
fs.writeFileSync(path.join(out, "usda-data.js"), usda);

// codice React -> JS puro (classic runtime: React.createElement)
const bodyStart = html.indexOf(">", babelIdx) + 1, bodyEnd = html.lastIndexOf("</script>");
const src = html.slice(bodyStart, bodyEnd);
const { code } = babel.transformSync(src, { presets: [[req.resolve("@babel/preset-react"), { runtime: "classic" }]], compact: true, comments: false, filename: "app.jsx" });
fs.writeFileSync(path.join(out, "app.js"), code);

fs.copyFileSync(nm("react/umd/react.production.min.js"), path.join(out, "vendor/react.production.min.js"));
fs.copyFileSync(nm("react-dom/umd/react-dom.production.min.js"), path.join(out, "vendor/react-dom.production.min.js"));
for (const f of ["manifest.webmanifest", "register-sw.js"]) fs.copyFileSync(path.join(root, "build/pwa", f), path.join(out, f));
fs.copyFileSync(path.join(root, "build/pwa/index.template.html"), path.join(out, "index.html"));
// icone: già disegnate (tools/makeIcons.py, in locale) e salvate in build/pwa/icons
fs.cpSync(path.join(root, "build/pwa/icons"), path.join(out, "icons"), { recursive: true });

// service worker: elenco file + versione = hash del contenuto (cambia a ogni aggiornamento dell'app)
const files = ["./", "index.html", "app.js", "usda-data.js", "register-sw.js", "manifest.webmanifest", "vendor/react.production.min.js", "vendor/react-dom.production.min.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];
const { createHash } = await import("crypto");
const h = createHash("sha1"); for (const f of files.slice(1)) h.update(fs.readFileSync(path.join(out, f)));
fs.writeFileSync(path.join(out, "sw.js"), fs.readFileSync(path.join(root, "build/pwa/sw.template.js"), "utf8").replace("__VERSION__", h.digest("hex").slice(0, 10)).replace("__FILES__", JSON.stringify(files)));
const kb = (f) => Math.round(fs.statSync(path.join(out, f)).size / 1024) + " KB";
console.log("PWA creata in", out, "| app.js", kb("app.js"), "| usda-data.js", kb("usda-data.js"));
