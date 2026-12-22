/* =====================================================================
   EFAFLU · Menu lateral partilhado
   Cada página só precisa de:  <script src="menu.js"></script>
   (no fim do <body>, depois dos scripts da própria página).
   Para acrescentar uma página nova ao menu, basta juntar uma linha em ITENS.
   ===================================================================== */
(function () {
  "use strict";
  if (window.__efaMenu) return; window.__efaMenu = true;

  // ---- Quem é quem ----------------------------------------------------
  const DONO = "ratonline1976@gmail.com";
  const ARMAZEM = ["armazem@efaflu.pt"];

  // ---- Itens do menu --------------------------------------------------
  // perfis: d = dono, c = chefia (só consulta), a = armazém, k = colaborador
  const ITENS = [
    { href: "index.html", ic: "🏠", t: "Início", p: "dc" },
    { href: "direcao.html", ic: "📈", t: "Painel da Direção", p: "dc" },
    { grupo: "Pessoas" },
    { href: "assiduidade.html#dash", ic: "👥", t: "Assiduidade", p: "dc" },
    { href: "assiduidade.html#folha", ic: "🗓️", t: "Folha do dia", p: "d" },
    { href: "assiduidade.html#plan", ic: "📅", t: "Sábados / planeamento", p: "dc" },
    { href: "assiduidade.html#mapa", ic: "🏖️", t: "Mapa de férias", p: "dc" },
    { href: "assiduidade.html#pes", ic: "🦺", t: "Formações e EPIs", p: "dc" },
    { href: "polivalencia.html", ic: "🧩", t: "Polivalência", p: "dc" },
    { href: "assiduidade.html#eu", ic: "🙋", t: "As minhas férias", p: "k" },
    { grupo: "Produção" },
    { href: "assiduidade.html#maq", ic: "⚙️", t: "Máquinas e avarias", p: "dc" },
    { href: "manutencao.html#tpm", ic: "🛠️", t: "Manutenção preventiva", p: "dc" },
    { href: "manutencao.html#s5", ic: "🧹", t: "Auditorias 5S", p: "dc" },
    { href: "manutencao.html#seg", ic: "⚠️", t: "Segurança", p: "dc" },
    { href: "cnc-custos.html", ic: "🧮", t: "CNC · Tempos e custos", p: "dc" },
    { grupo: "Qualidade e melhoria" },
    { href: "melhoria.html#cal", ic: "📏", t: "Calibração", p: "dc" },
    { href: "melhoria.html#gab", ic: "🧰", t: "Gabaritos", p: "dc" },
    { href: "melhoria.html#kai", ic: "💡", t: "Ideias de melhoria", p: "dc" },
    { href: "melhoria.html#smed", ic: "⏱️", t: "Setups (SMED)", p: "dc" },
    { href: "melhoria.html#opl", ic: "📘", t: "Instruções / OPL", p: "dc" },
    { href: "melhoria.html#sq", ic: "📋", t: "Quadro diário", p: "dc" },
    { grupo: "Armazém" },
    { href: "stock.html#resumo", ic: "📊", t: "Resumo do stock", p: "dc" },
    { href: "stock.html#leitura", ic: "🔫", t: "Leitura (pistola)", p: "da" },
    { href: "stock.html#encomendar", ic: "🛒", t: "A encomendar", p: "dca" },
    { href: "stock.html#stock", ic: "📦", t: "Stock atual", p: "dca" },
    { href: "pedidos.html#compras", ic: "📝", t: "Pedidos de ferramentas", p: "dca" },
    { href: "pedidos.html#corte", ic: "🔩", t: "Ferramentas de corte", p: "dca" },
    { href: "pedidos.html#catalogo", ic: "📚", t: "Catálogo de ferramentas", p: "dca" },
    { href: "pedidos.html#afiar", ic: "🔧", t: "Afiação (subcontrato)", p: "dca" },
  ];
  const NOME_PERFIL = { d: "Team Leader", c: "Chefia · só consulta", a: "Armazém", k: "Colaborador" };

  // ---- Estilos ----------------------------------------------------------
  const css = `
  .efa-side{position:fixed;top:0;bottom:0;left:0;width:248px;z-index:800;background:#1d2433;color:#e8ecf2;
    display:flex;flex-direction:column;font:14px/1.35 "Segoe UI",system-ui,-apple-system,sans-serif;
    transform:translateX(-100%);transition:transform .22s ease;box-shadow:0 0 0 1px rgba(0,0,0,.08)}
  .efa-side *{box-sizing:border-box}
  .efa-brand{display:flex;align-items:center;gap:10px;padding:16px 16px 14px;border-bottom:1px solid rgba(255,255,255,.08);text-decoration:none;color:inherit}
  .efa-brand img{width:36px;height:36px;border-radius:8px;flex:none}
  .efa-brand b{display:block;font-size:15px;letter-spacing:.02em}
  .efa-brand small{display:block;font-size:11.5px;color:#9aa6b8}
  .efa-nav{flex:1;overflow-y:auto;padding:8px 10px 12px}
  .efa-g{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#8592a6;padding:14px 10px 6px}
  .efa-i{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;color:#d7dde7;text-decoration:none;margin:1px 0}
  .efa-i span.ic{width:22px;text-align:center;flex:none}
  .efa-i:hover{background:rgba(255,255,255,.07);color:#fff}
  .efa-i.on{background:#b82d36;color:#fff;font-weight:600}
  .efa-i:focus-visible{outline:2px solid #f3c9cc;outline-offset:1px}
  .efa-foot{border-top:1px solid rgba(255,255,255,.08);padding:12px 16px;display:flex;align-items:center;gap:10px}
  .efa-foot .who{flex:1;min-width:0}
  .efa-foot .who b{display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .efa-foot .who small{display:block;font-size:11.5px;color:#9aa6b8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .efa-foot button{background:transparent;color:#e8ecf2;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:6px 10px;font-weight:600;font-size:12px;font-family:inherit;cursor:pointer}
  .efa-foot button:hover{border-color:#fff}
  .efa-top{display:none;align-items:center;gap:10px;background:#1d2433;color:#fff;padding:8px max(12px,env(safe-area-inset-right,0px)) 8px max(12px,env(safe-area-inset-left,0px));
    font:600 15px "Segoe UI",system-ui,sans-serif;position:sticky;top:0;z-index:790}
  .efa-top button{background:transparent;border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:7px;font-size:18px;line-height:1;padding:6px 10px;cursor:pointer}
  .efa-top img{width:26px;height:26px;border-radius:6px}
  .efa-top .pg{font-weight:400;color:#c3cad6;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .efa-veil{position:fixed;inset:0;background:rgba(10,14,22,.45);z-index:799;display:none}
  html.efa-menu .efa-top{display:flex}
  html.efa-open .efa-side{transform:none}
  html.efa-open .efa-veil{display:block}
  @media (min-width:1000px){
    html.efa-menu body{padding-left:248px}
    html.efa-menu .efa-side{transform:none}
    html.efa-menu .efa-top,html.efa-menu .efa-veil{display:none}
  }
  .efa-q{padding:10px 12px 2px;position:relative}
  .efa-q input{width:100%;background:#2a3346;border:1px solid #3a4459;color:#fff;border-radius:8px;padding:8px 30px 8px 32px;font:inherit;font-size:13.5px;outline:none}
  .efa-q input::placeholder{color:#8f9bb0}
  .efa-q input:focus{border-color:#e0646c;background:#2f3a50}
  .efa-q .lupa{position:absolute;left:22px;top:17px;font-size:13px;opacity:.75;pointer-events:none}
  .efa-q kbd{position:absolute;right:20px;top:16px;font:11px system-ui;color:#8f9bb0;border:1px solid #4a556b;border-radius:4px;padding:0 4px}
  .efa-q input:focus~kbd,.efa-q input:not(:placeholder-shown)~kbd{display:none}
  @media (hover:none){.efa-q kbd{display:none}}
  .efa-res{flex:1;overflow-y:auto;padding:6px 10px 12px;display:none}
  .efa-side.busca .efa-res{display:block}.efa-side.busca .efa-nav{display:none}
  .efa-r{display:flex;gap:10px;align-items:flex-start;padding:7px 10px;border-radius:8px;color:#d7dde7;text-decoration:none;cursor:pointer}
  .efa-r:hover,.efa-r.sel{background:rgba(255,255,255,.09);color:#fff}
  .efa-r .ic{width:22px;text-align:center;flex:none}
  .efa-r b{display:block;font-weight:600;font-size:13.5px}
  .efa-r small{display:block;color:#9aa6b8;font-size:11.5px}
  .efa-rv{color:#9aa6b8;padding:14px 10px;font-size:13px}
  .efa-top .lp{margin-left:auto}
  @keyframes efaFlash{0%,60%{outline:3px solid #e0646c;outline-offset:2px;background:#fdecee}100%{outline:3px solid transparent}}
  .efa-flash{animation:efaFlash 2.6s ease-out}
  .efa-ph{display:none}
  @media print{
    .efa-ph{display:flex!important;align-items:center;gap:12px;border-bottom:2.5px solid #b82d36;padding:0 0 5px;margin:0 0 8px;font:11px "Segoe UI",system-ui,sans-serif;color:#555}
    .efa-ph img{height:30px}.efa-ph b{color:#1d2433;font-size:12px}.efa-ph .dt{margin-left:auto}
    *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  }
  @media (prefers-reduced-motion:reduce){.efa-side{transition:none}}
  @media print{.efa-side,.efa-top,.efa-veil{display:none!important} html.efa-menu body{padding-left:0!important}}
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  // ---- Estrutura --------------------------------------------------------
  const side = document.createElement("aside");
  side.className = "efa-side"; side.setAttribute("aria-label", "Menu principal");
  side.innerHTML = `
    <a class="efa-brand" href="index.html"><img src="icon-192.png" alt=""><span><b>EFAFLU</b><small>Parque de Máquinas</small></span></a>
    <div class="efa-q" role="search"><span class="lupa">🔍</span><input type="search" id="efaQ" placeholder="Procurar…" autocomplete="off" aria-label="Procurar em todo o EFAFLU"><kbd id="efaKbd">Ctrl K</kbd></div>
    <nav class="efa-nav"></nav>
    <div class="efa-res" id="efaRes" role="listbox" aria-label="Resultados da pesquisa"></div>
    <div class="efa-foot"><div class="who"><b id="efaWho">—</b><small id="efaRole"></small></div><button type="button" id="efaOut">Sair</button></div>`;
  const top = document.createElement("div");
  top.className = "efa-top";
  top.innerHTML = `<button type="button" aria-label="Abrir menu" id="efaBurger">☰</button><img src="icon-192.png" alt=""><span>EFAFLU</span><span class="pg" id="efaPg"></span><button type="button" class="lp" aria-label="Procurar" id="efaLupa">🔍</button>`;
  const veil = document.createElement("div"); veil.className = "efa-veil";
  document.body.prepend(top); document.body.appendChild(veil); document.body.appendChild(side);
  // Cabeçalho que só aparece ao imprimir (logótipo + página + data)
  const ph = document.createElement("div"); ph.className = "efa-ph";
  ph.innerHTML = `<img src="logo-efaflu.png" alt="EFAFLU"><span><b>Parque de Máquinas EFAFLU</b><br><span id="efaPhPg"></span></span><span class="dt" id="efaPhDt"></span>`;
  top.after(ph);
  window.addEventListener("beforeprint", () => {
    const n = new Date(), p2 = (x) => String(x).padStart(2, "0");
    ph.querySelector("#efaPhDt").textContent = "Impresso a " + n.toLocaleDateString("pt-PT") + " às " + p2(n.getHours()) + ":" + p2(n.getMinutes());
    const t = top.querySelector("#efaPg").textContent.replace(/^·\s*/, "");
    ph.querySelector("#efaPhPg").textContent = t || document.title.replace(/^EFAFLU\s*·\s*/, "");
  });

  const nav = side.querySelector(".efa-nav");
  const fecha = () => document.documentElement.classList.remove("efa-open");
  top.querySelector("#efaBurger").onclick = () => document.documentElement.classList.add("efa-open");
  veil.onclick = fecha;
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecha(); });

  const pagina = () => (location.pathname.split("/").pop() || "index.html");
  function desenhar(perfil) {
    nav.innerHTML = "";
    let grupoPendente = null;
    ITENS.forEach((it) => {
      if (it.grupo) { grupoPendente = it.grupo; return; }
      if (perfil && !it.p.includes(perfil)) return;
      if (grupoPendente) { const g = document.createElement("div"); g.className = "efa-g"; g.textContent = grupoPendente; nav.appendChild(g); grupoPendente = null; }
      const a = document.createElement("a");
      a.className = "efa-i"; a.href = it.href; a.dataset.href = it.href;
      a.innerHTML = `<span class="ic">${it.ic}</span><span></span>`;
      a.lastChild.textContent = it.t;
      a.addEventListener("click", () => {
        fecha();
        // mesma página, outro separador: avisar a página
        const [f, h] = it.href.split("#");
        if (f === pagina() && h) setTimeout(() => window.dispatchEvent(new HashChangeEvent("hashchange")), 0);
      });
      nav.appendChild(a);
    });
    marcar();
  }
  function marcar() {
    const pg = pagina(), h = location.hash.slice(1);
    const links = Array.from(nav.querySelectorAll(".efa-i"));
    let alvo = links.find((a) => { const [f, hh] = a.dataset.href.split("#"); return f === pg && hh && hh === h; })
      || links.find((a) => a.dataset.href.split("#")[0] === pg);
    links.forEach((a) => a.classList.toggle("on", a === alvo));
    if (alvo) { alvo.setAttribute("aria-current", "page"); top.querySelector("#efaPg").textContent = "· " + alvo.lastChild.textContent; }
  }
  window.addEventListener("hashchange", marcar);
  window.addEventListener("efa:nav", marcar);
  window.efaMenuMarcar = marcar;
  desenhar(null);

  // ---- Pesquisa geral ----------------------------------------------------
  const qIn = side.querySelector("#efaQ"), res = side.querySelector("#efaRes");
  const norm = (t) => String(t == null ? "" : t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (/Mac|iPhone|iPad/.test(navigator.platform || "")) side.querySelector("#efaKbd").textContent = "⌘K";
  let IDX = null, aCarregar = null, perfilAtual = null, selI = -1;
  const carregarScript = (src, glob) => new Promise((ok) => {
    if (window[glob]) return ok();
    const sc = document.createElement("script"); sc.src = src; sc.onload = ok; sc.onerror = ok; document.head.appendChild(sc);
  });
  async function indice() {
    if (IDX) return IDX;
    if (aCarregar) return aCarregar;
    aCarregar = (async () => {
      const L = [], P = perfilAtual || "c";
      const add = (ic, t, sub, href, act, extra) => L.push({ ic, t, sub, href, act, h: norm([t, sub, extra].join(" ")) });
      ITENS.forEach((it) => { if (!it.grupo && it.p.includes(P)) add(it.ic, it.t, "Página do menu", it.href, null, ""); });
      if (P === "k") return (IDX = L);
      const fs = window.firebase && firebase.apps && firebase.apps.length ? firebase.firestore() : null;
      const ler = async (col) => { try { const q = await fs.collection(col).get(); return q.docs.map((d) => ({ id: d.id, ...d.data() })); } catch (e) { return []; } };
      if (fs && P !== "a") {
        const [cols, maqs, cfg] = await Promise.all([ler("assid_colaboradores"), ler("assid_maquinas"), ler("assid_config")]);
        const cf = (id) => cfg.find((x) => x.id === id) || {};
        cols.filter((c) => c.nome).forEach((c) => add("👤", c.nome, "Colaborador" + (c.num ? " nº " + c.num : "") + (c.funcao ? " · " + c.funcao : "") + (c.ativo === false ? " · inativo" : ""), "assiduidade.html#dash", { sel: "#fCol", val: c.id }, c.num));
        maqs.filter((m) => m.nome).forEach((m) => add("⚙️", (m.codigo ? m.codigo + " – " : "") + m.nome, "Máquina" + (m.tipo ? " · " + m.tipo : ""), "assiduidade.html#maq", { find: m.codigo || m.nome }, ""));
        const mapa = (doc, key) => Object.entries(cf(doc)[key] || {}).map(([id, x]) => ({ id, ...x }));
        mapa("cal", "it").filter((x) => x.codigo).forEach((x) => add("📏", x.codigo + " – " + (x.nome || ""), "Instrumento de medição" + (x.local ? " · " + x.local : ""), "melhoria.html#cal", { inp: "#q", val: x.codigo }, [x.tipo, x.marca, x.serie].join(" ")));
        mapa("gab", "g").filter((x) => x.codigo).forEach((x) => add("🧰", x.codigo + " – " + (x.nome || ""), "Gabarito / dispositivo" + (x.local ? " · " + x.local : ""), "melhoria.html#gab", { inp: "#q", val: x.codigo }, [x.peca, x.tipo].join(" ")));
        mapa("kai", "i").filter((x) => x.titulo).forEach((x) => add("💡", x.titulo, "Ideia de melhoria · " + (x.estado || "Nova"), "melhoria.html#kai", { inp: "#q", val: x.titulo }, x.area));
        mapa("opl", "o").filter((x) => x.titulo || x.nome).forEach((x) => add("📘", x.titulo || x.nome, "Instrução / OPL" + (x.codigo ? " · " + x.codigo : ""), "melhoria.html#opl", { inp: "#q", val: x.titulo || x.nome }, x.codigo));
        mapa("smed", "s").filter((x) => x.desc).forEach((x) => add("⏱️", x.desc, "Estudo de setup (SMED)", "melhoria.html#smed", { find: x.desc }, ""));
        mapa("s5", "zonas").filter((x) => x.nome).forEach((x) => add("🧹", x.nome, "Zona das auditorias 5S", "manutencao.html#s5", { find: x.nome }, x.resp));
        mapa("tpm", "tar").filter((x) => x.tarefa).forEach((x) => { const m = maqs.find((y) => y.id === x.maqId); add("🛠️", x.tarefa, "Manutenção preventiva" + (m ? " · " + (m.codigo || m.nome) : ""), "manutencao.html#tpm", { find: x.tarefa }, m && m.nome); });
      }
      if (fs) {
        const arts = await ler("stock_artigos");
        arts.filter((a) => a.ref || a.descricao).forEach((a) => add("📦", a.descricao || a.ref, "Stock · " + (a.ref || "") + (a.stock != null ? " · " + a.stock + " un." : ""), "stock.html#stock", { inp: "#tbl-q", val: a.ref || a.descricao }, [a.ref, a.marca, a.maquina, a.fornecedor].join(" ")));
      }
      await Promise.all([carregarScript("picking-maquinacao.js", "PICKING_MAQ"), carregarScript("catalogo-ferramentas.js", "CATALOGO_FERRAMENTAS")]);
      (window.PICKING_MAQ || []).forEach((x) => add("🔩", x.descricao || x.ref, "Ferramenta de corte · " + x.ref + (x.stock != null ? " · stock " + x.stock : ""), "pedidos.html#corte", { inp: "#ct-q", val: x.ref }, [x.tipo, x.fornecedor].join(" ")));
      (window.CATALOGO_FERRAMENTAS || []).forEach((x) => add("📚", (x.desc || "") + (x.med ? " " + x.med : ""), "Catálogo · " + (x.ref || x.cat || ""), "pedidos.html#catalogo", { inp: "#cat-q", val: [x.desc, x.med].filter(Boolean).join(" ") }, [x.cat, x.tipo, x.ref].join(" ")));
      return (IDX = L);
    })();
    return aCarregar;
  }
  function procurar() {
    const q = norm(qIn.value).trim();
    side.classList.toggle("busca", !!q);
    if (!q) { res.innerHTML = ""; return; }
    if (!IDX) { res.innerHTML = '<div class="efa-rv">A preparar a pesquisa…</div>'; indice().then(procurar); return; }
    const toks = q.split(/\s+/);
    const R = IDX.filter((x) => toks.every((t) => x.h.includes(t)))
      .map((x) => ({ x, s: (norm(x.t).startsWith(toks[0]) ? 0 : 1) + (x.act ? 1 : 0) }))
      .sort((a, b) => a.s - b.s).slice(0, 40).map((o) => o.x);
    selI = R.length ? 0 : -1;
    res.innerHTML = R.length ? "" : '<div class="efa-rv">Nada encontrado com “' + qIn.value.replace(/[<>&]/g, "") + '”.</div>';
    R.forEach((x, i) => {
      const a = document.createElement("a"); a.className = "efa-r" + (i === 0 ? " sel" : ""); a.href = x.href; a.setAttribute("role", "option");
      a.innerHTML = '<span class="ic"></span><span><b></b><small></small></span>';
      a.querySelector(".ic").textContent = x.ic; a.querySelector("b").textContent = x.t; a.querySelector("small").textContent = x.sub;
      a.addEventListener("click", (e) => { e.preventDefault(); ir(x); });
      res.appendChild(a);
    });
    res._R = R;
  }
  function ir(x) {
    try { if (x.act) sessionStorage.setItem("efaBusca", JSON.stringify(x.act)); else sessionStorage.removeItem("efaBusca"); } catch (e) {}
    qIn.value = ""; procurar(); fecha();
    const [f, h] = x.href.split("#");
    if (f === pagina()) {
      if (h && location.hash.slice(1) !== h) location.hash = h; else if (h) window.dispatchEvent(new HashChangeEvent("hashchange"));
      aplicarBusca();
    } else location.href = x.href;
  }
  // Depois de abrir a página: escolhe o colaborador, escreve na pesquisa da página ou mostra a linha encontrada
  function aplicarBusca() {
    let a; try { a = JSON.parse(sessionStorage.getItem("efaBusca") || "null"); } catch (e) {}
    if (!a) return;
    let n = 0;
    const tentar = () => {
      const vis = (e) => e && e.offsetParent !== null;
      let feito = false;
      if (a.sel) { const s = document.querySelector(a.sel); if (s && [...s.options].some((o) => o.value === a.val)) { s.value = a.val; s.dispatchEvent(new Event("change", { bubbles: true })); s.classList.add("efa-flash"); feito = true; } }
      else if (a.inp) { const i = document.querySelector(a.inp); if (vis(i)) { i.value = a.val; i.dispatchEvent(new Event("input", { bubbles: true })); i.classList.add("efa-flash"); feito = true; } }
      else if (a.find) {
        const alvo = norm(a.find), cand = [...document.querySelectorAll("main tr, main li, tr, li, .card, article")].filter((e) => vis(e) && !e.closest(".efa-side") && norm(e.textContent).includes(alvo));
        const el = cand.sort((x, y) => x.textContent.length - y.textContent.length)[0];
        if (el) { el.scrollIntoView({ block: "center", behavior: "smooth" }); el.classList.remove("efa-flash"); void el.offsetWidth; el.classList.add("efa-flash"); feito = true; }
      }
      if (feito || ++n > 30) { try { sessionStorage.removeItem("efaBusca"); } catch (e) {} return; }
      setTimeout(tentar, 300);
    };
    setTimeout(tentar, 400);
  }
  qIn.addEventListener("focus", () => { indice(); });
  qIn.addEventListener("input", procurar);
  qIn.addEventListener("keydown", (e) => {
    const R = res._R || [], as = res.querySelectorAll(".efa-r");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { if (!as.length) return; e.preventDefault(); selI = (selI + (e.key === "ArrowDown" ? 1 : -1) + as.length) % as.length; as.forEach((a, i) => a.classList.toggle("sel", i === selI)); as[selI].scrollIntoView({ block: "nearest" }); }
    else if (e.key === "Enter") { e.preventDefault(); if (R[selI]) ir(R[selI]); }
    else if (e.key === "Escape") { qIn.value = ""; procurar(); qIn.blur(); }
  });
  const abrirBusca = () => { document.documentElement.classList.add("efa-open"); setTimeout(() => qIn.focus(), 60); };
  top.querySelector("#efaLupa").onclick = abrirBusca;
  document.addEventListener("keydown", (e) => {
    if (!document.documentElement.classList.contains("efa-menu")) return;
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); abrirBusca(); }
  });
  aplicarBusca();

  // ---- Sessão e perfil (mesmo Firebase das páginas) ----------------------
  let tentativas = 0;
  (function esperar() {
    if (window.firebase && firebase.apps && firebase.apps.length) return ligar();
    if (++tentativas < 60) setTimeout(esperar, 200);
  })();
  function ligar() {
    const auth = firebase.auth();
    // Sessão só enquanto a app/separador estiver aberto: ao abrir de novo pede a palavra-passe
    try { auth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(() => {}); } catch (e) {}
    side.querySelector("#efaOut").onclick = () => auth.signOut();
    auth.onAuthStateChanged(async (u) => {
      const html = document.documentElement;
      if (!u || u.isAnonymous) { html.classList.remove("efa-menu", "efa-open"); return; }
      const email = (u.email || "").toLowerCase();
      side.querySelector("#efaWho").textContent = email;
      let perfil = email === DONO ? "d" : ARMAZEM.includes(email) ? "a" : null;
      if (!perfil) {
        try {
          const d = await firebase.firestore().collection("assid_config").doc("acessos").get();
          const ac = d.exists ? d.data() : {};
          const low = (a) => (a || []).map((x) => String(x).toLowerCase());
          if ((ac.dono || "").toLowerCase() === email) perfil = "d";
          else if (ac.colaboradores && ac.colaboradores[email]) perfil = "k";
          else if (low(ac.consulta).includes(email)) perfil = "c";
        } catch (e) { /* sem acesso: fica sem perfil */ }
      }
      perfil = perfil || "c";
      side.querySelector("#efaRole").textContent = NOME_PERFIL[perfil];
      window.efaPerfil = perfil; if (perfilAtual !== perfil) { perfilAtual = perfil; IDX = null; aCarregar = null; }
      side.querySelector(".efa-q").style.display = perfil === "k" ? "none" : ""; top.querySelector("#efaLupa").style.display = perfil === "k" ? "none" : "";
      desenhar(perfil);
      html.classList.add("efa-menu");
      window.dispatchEvent(new CustomEvent("efa:perfil", { detail: perfil }));
    });
  }
})();
