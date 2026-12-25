/* register-sw.js — registra il service worker (se il browser lo supporta); errori ignorati: l'app funziona comunque. */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
}
