// Rewards — contador de visitas do site.
// Registra cada página aberta e os cliques em "Baixar" e "Teste grátis" no Supabase (função registrar_visita).
// Não guarda nome, IP nem dados pessoais: só um código aleatório por navegador para contar visitantes únicos.
(function () {
  var CFG = window.REWARDS || {};
  if (!CFG.SUPABASE_URL || !CFG.SUPABASE_KEY) return;
  if (/^(localhost|127\.)/.test(location.hostname)) return; // não conta testes locais

  function visitante() {
    try {
      var v = localStorage.getItem("rw_visitante");
      if (!v) { v = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()); localStorage.setItem("rw_visitante", v); }
      return v;
    } catch (e) { return "sem-armazenamento"; }
  }
  function origem() {
    try {
      var utm = new URLSearchParams(location.search).get("utm_source");
      if (utm) return utm.toLowerCase().slice(0, 60);
      var u = new URL(document.referrer);
      return u.hostname === location.hostname ? "" : u.hostname.replace(/^(www|l|m|lm)\./, "");
    } catch (e) { return ""; }
  }
  var pagina = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  var loja = new URLSearchParams(location.search).get("loja") || "";

  function enviar(evento) {
    try {
      fetch(CFG.SUPABASE_URL.replace(/\/+$/, "") + "/rest/v1/rpc/registrar_visita", {
        method: "POST", keepalive: true,
        headers: { "Content-Type": "application/json", apikey: CFG.SUPABASE_KEY, Authorization: "Bearer " + CFG.SUPABASE_KEY },
        body: JSON.stringify({ p_pagina: pagina, p_evento: evento, p_loja: loja, p_origem: origem(),
          p_visitante: visitante(), p_celular: /Mobi|Android|iPhone/i.test(navigator.userAgent) })
      }).catch(function () {});
    } catch (e) {}
  }
  window.rwEvento = enviar;

  enviar("visita");
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (/baixar=1|Rewards-Instalador\.exe/.test(href)) enviar("clique_baixar");
    else if (/assinar\.html/.test(href) && pagina !== "assinar") enviar("clique_assinar");
  }, true);
})();
