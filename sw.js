/* Reconciliação: guarda o site no aparelho para abrir rápido e ler a Bíblia sem internet.
   - a página: sempre tenta a internet primeiro (assim as novidades chegam); sem sinal, usa a cópia guardada;
   - fotos, sons, ícones e os livros da Bíblia: usa a cópia guardada na hora e atualiza por trás;
   - vídeos: sempre direto da internet (eles são pedidos em pedaços). */
const CASCA = "rec-casca-1", ARQUIVOS = "rec-arquivos", FONTES = "rec-fontes";
const INICIO = ["./", "manifest.webmanifest", "icons/icon-192.png?v=2", "icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CASCA).then(c => c.addAll(INICIO)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("rec-casca-") && k !== CASCA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function guardadoPrimeiro(nome, pedido, buscar) {
  return caches.match(pedido).then(tem => {
    const novo = fetch(buscar || pedido).then(r => {
      if (r && r.ok) { const copia = r.clone(); caches.open(nome).then(c => c.put(pedido, copia)); }
      return r;
    });
    if (tem) { novo.catch(() => {}); return tem; }
    return novo;
  });
}

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) {
    if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com")
      e.respondWith(guardadoPrimeiro(FONTES, r, new Request(r.url, { mode: "cors", credentials: "omit" })));
    return;
  }
  if (r.headers.has("range") || /\.(mp4|mov|webm|m4v)$/i.test(u.pathname)) return;
  if (r.mode === "navigate" || /\/(index\.html)?$/.test(u.pathname)) {
    const rede = fetch(r).then(resp => {
      if (resp.ok) { const copia = resp.clone(); caches.open(CASCA).then(c => c.put("./", copia)); }
      return resp;
    });
    /* sinal fraco: depois de 4 segundos abre a cópia guardada, se houver */
    const espera = new Promise(ok => setTimeout(ok, 4000)).then(() => caches.match("./")).then(tem => tem || rede);
    e.respondWith(Promise.race([rede, espera]).catch(() => caches.match("./")));
    return;
  }
  if (/\/(biblia|img|snd|icons|agenda)\//.test(u.pathname) || /manifest\.webmanifest$/.test(u.pathname))
    e.respondWith(guardadoPrimeiro(ARQUIVOS, r));
});
