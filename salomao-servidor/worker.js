/* Servidorzinho do Salomão (Cloudflare Worker).
   Fica entre o site e a API da Anthropic: o site manda a conversa, este código acrescenta a chave
   (guardada em segredo na Cloudflare, nunca no site) e devolve a resposta aos poucos.

   Configuração na Cloudflare (Workers > este worker > Settings > Variables and Secrets):
     ANTHROPIC_API_KEY  (tipo Secret)  a chave da API, começa com sk-ant-
   Opcional:
     ORIGENS            (tipo Text)    endereços que podem usar, separados por vírgula
*/
const ORIGENS_PADRAO = ["https://twinmarkh-art.github.io", "http://localhost:8000", "http://127.0.0.1:8000"];
const MODELO = "claude-opus-5-5";
const LIMITE = { conversa: 4096, explica: 4096, plano: 16000 };   // tamanho máximo de cada resposta
const MAX_MSGS = 40, MAX_CHARS = 80000;                           // tamanho máximo do que o site pode mandar

function origens(env) {
  return env.ORIGENS ? env.ORIGENS.split(",").map(s => s.trim()).filter(Boolean) : ORIGENS_PADRAO;
}
function cors(origem) {
  return {
    "Access-Control-Allow-Origin": origem,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}
function json(obj, status, h) {
  return new Response(JSON.stringify(obj), { status, headers: { ...h, "Content-Type": "application/json; charset=utf-8" } });
}

export default {
  async fetch(req, env) {
    const origem = req.headers.get("Origin") || "";
    if (!origens(env).includes(origem)) return json({ erro: "origem_nao_permitida" }, 403, {});
    const h = cors(origem);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    if (req.method === "GET") return json({ ok: !!env.ANTHROPIC_API_KEY }, 200, h);   // o site pergunta se o Salomão está ligado
    if (req.method !== "POST") return json({ erro: "metodo" }, 405, h);
    if (!env.ANTHROPIC_API_KEY) return json({ erro: "sem_chave" }, 503, h);

    let corpo;
    try { corpo = await req.json(); } catch (e) { return json({ erro: "json" }, 400, h); }
    const tipo = LIMITE[corpo && corpo.tipo] ? corpo.tipo : "conversa";
    const msgs = corpo && corpo.messages;
    const valido = Array.isArray(msgs) && msgs.length > 0 && msgs.length <= MAX_MSGS &&
      msgs.every(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.length > 0) &&
      msgs[0].role === "user" && msgs[msgs.length - 1].role === "user" &&
      msgs.reduce((n, m) => n + m.content.length, 0) <= MAX_CHARS;
    if (!valido) return json({ erro: "conversa_invalida" }, 400, h);

    const resp = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2026-10-21",
        "anthropic-beta": "server-side-fallback-2026-07-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: MODELO,
        max_tokens: LIMITE[tipo],
        stream: true,
        fallbacks: "default",                   // se o modelo recusar por engano, outro modelo responde
        output_config: { effort: tipo === "plano" ? "medium" : "low" },
        messages: msgs.map(m => ({ role: m.role, content: m.content })),
      }),
    });
    if (!resp.ok) {
      let detalhe = ""; try { detalhe = (await resp.json()).error.type; } catch (e) {}
      return json({ erro: "api", status: resp.status, detalhe }, resp.status === 429 ? 429 : 502, h);
    }
    return new Response(resp.body, { status: 200, headers: { ...h, "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-store" } });
  },
};
