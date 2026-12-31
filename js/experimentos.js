"use strict";
/* ===== Experimentos (Psicología, 2.º de Bachillerato) =====
   (05-12-2026, sesión «psicologia») Sección nueva de docs/42 (apartado 3.2), muestra de la fase 3: una ficha por
   experimento clásico (pregunta, montaje, resultado, interpretación, críticas, puentes con la filosofía) y, en algunas,
   «Pruébalo tú» (demostraciones en el navegador que no guardan ni envían nada) o un debate con razones de los dos lados.
   SOLO WEB MAESTRA LOCAL: la sección #experimentos está en SOLO_LOCAL de tools/check_solo_local.js y en el NAV_DROP de
   los dos constructores; este fichero, en su DEAD/DROPF.
   Enlace profundo: #experimentos/<id> (VIEW_LOADERS de app.js → loadExperimento).
   Cautelas (docs/35): nada recoge preferencias ni clasifica personas (6.13, 10.14); Asch, visual y en grande (6.11). */
const EXP_FIJOS = {"libet":{"figura":null,"prueba":"reaccion"},"muller-lyer":{"figura":"mullerlyer","prueba":null},"stroop":{"figura":null,"prueba":"stroop"},"amplitud":{"figura":null,"prueba":"span"},"ebbinghaus":{"figura":"olvido","prueba":null},"falsos-recuerdos":{"figura":null,"prueba":"drm"},"wason":{"figura":null,"prueba":"wason"},"linda":{"figura":null,"prueba":"linda"},"forer":{"figura":null,"prueba":"forer"},"asch":{"figura":"asch","prueba":null}};
EXPERIMENTOS.forEach(function(e){ var x = EXP_FIJOS[e.id] || {}; e.figura = x.figura || null; e.prueba = x.prueba || null; });

/* ---------- vista ---------- */
let experimentoActual = null;
function expEsc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
/* títulos de los apartados enlazados, leídos de la propia teoría (sin el número del apartado) */
/* (05-12) En la web de Psicología del alumnado, los temas de Filosofía e HF no están: tools/build_psicologia.js deja en
   window.PSI_EXTERNOS el título, el apartado y la dirección de cada destino en su web publicada. */
function expApartado(k, n){
  const T = typeof THEORY !== "undefined" ? THEORY[k] : null;
  if (!T) return (typeof window !== "undefined" && window.PSI_EXTERNOS && window.PSI_EXTERNOS[k + "/" + n]) || null;
  /* n es el número que tenía el apartado al recibir nombre; si el orden cambió, «secn» dice cuál es (tools/apartados.js) */
  if (T.secn && T.secn[n]) n = T.slug.indexOf(T.secn[n]) + 1;
  const d = document.createElement("div"); d.innerHTML = T.html || "";
  const h = [...d.children].filter(x => x.tagName === "H2")[n - 1];
  return { tema: String(T.title).replace(/^Exploración\s*-\s*/, ""), sec: h ? h.textContent.replace(/^\s*\d+\.\s*/, "").trim() : null };
}
function expFuera(a){ return a.url ? ' <span role="img" aria-label="beste webgune batean irekitzen da">↗</span>' : ""; }
function expHref(a, k, n){ return a.url ? 'href="' + expEsc(a.url) + '" target="_blank" rel="noopener"' : 'href="#teoria/' + k + "/" + n + '"'; }
const EXP_MATERIA = { fil: "Filosofia 1.", hf: "Filosofiaren Historia", ipc: "Pentsamendu kritikoa", psi: "Psikologia" };
function expFigura(tipo){
  if (tipo === "mullerlyer") return '<figure class="exp-fig"><svg viewBox="0 0 420 170" role="img" aria-label="Luzera bereko bi segmentu: goikoak kanpora begira dauden gezi-puntak ditu muturretan, eta behekoak barrura begira daudenak; behekoak luzeagoa dirudi">' +
    '<g stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round">' +
    '<line x1="110" y1="50" x2="310" y2="50"/><polyline points="135,28 110,50 135,72"/><polyline points="285,28 310,50 285,72"/>' +
    '<line x1="110" y1="125" x2="310" y2="125"/><polyline points="85,103 110,125 85,147"/><polyline points="335,103 310,125 335,147"/></g></svg>' +
    '<figcaption>Bi lerro horizontalek luzera bera dute. Sinesten ez baduzu, neurtu pantailan.</figcaption></figure>';
  if (tipo === "asch") return '<figure class="exp-fig"><svg viewBox="0 0 440 230" role="img" aria-label="Asch-en txartela: ezkerrean eredu-lerroa; eskuinean hiru lerro, A, B eta C; B lerroak ereduaren luzera bera du">' +
    '<g stroke="currentColor" stroke-width="7" stroke-linecap="round"><line x1="70" y1="40" x2="70" y2="180"/>' +
    '<line x1="230" y1="75" x2="230" y2="180"/><line x1="310" y1="40" x2="310" y2="180"/><line x1="390" y1="20" x2="390" y2="180"/></g>' +
    '<g fill="currentColor" font-size="22" font-weight="700" text-anchor="middle"><text x="70" y="215">eredua</text><text x="230" y="215">A</text><text x="310" y="215">B</text><text x="390" y="215">C</text></g></svg>' +
    '<figcaption>Erantzuna B da. Imajinatu zure aurretik hitz egiten duten zazpi pertsonek «A» esaten dutela.</figcaption></figure>';
  if (tipo === "olvido") return '<figure class="exp-fig"><svg viewBox="0 0 440 230" role="img" aria-label="Ahanzturaren kurba: gogoan gordetakoa oso azkar jaisten da lehen orduetan, eta gero egonkortu egiten da">' +
    '<g stroke="currentColor" stroke-width="2" fill="none"><line x1="50" y1="20" x2="50" y2="190"/><line x1="50" y1="190" x2="420" y2="190"/></g>' +
    '<path d="M50,20 C62,110 80,120 110,128 S200,150 260,155 S360,160 415,162" fill="none" stroke="var(--psi,currentColor)" stroke-width="4"/>' +
    '<g fill="currentColor" font-size="15"><text x="44" y="26" text-anchor="end">100 %</text><text x="44" y="194" text-anchor="end">0</text>' +
    '<text x="50" y="212" text-anchor="middle">ikasita</text><text x="140" y="212" text-anchor="middle">egun 1</text><text x="400" y="212" text-anchor="middle">hilabete 1</text></g></svg>' +
    '<figcaption>Ebbinghausen kurbaren gutxi gorabeherako forma (marrazki eskematikoa, ez eskala zehatzean).</figcaption></figure>';
  return "";
}
function loadExperimento(id){
  const host = document.getElementById("experimentosbody"); if (!host) return;
  const e = EXPERIMENTOS.find(x => x.id === id) || EXPERIMENTOS[0];
  experimentoActual = e.id;
  const T = typeof THEORY !== "undefined" ? THEORY : {};
  /* más de seis fichas: plegadas en una línea con la elegida y el total (regla 4.7 de docs/35), agrupadas por tema */
  const porTema = {}; EXPERIMENTOS.forEach(x => (porTema[x.tema] = porTema[x.tema] || []).push(x));
  const chips = '<details class="exp-lista"><summary><b>' + expEsc(e.titulo) + '</b> · ' + EXPERIMENTOS.length + ' esperimentu</summary>' +
    Object.keys(porTema).map(tk => '<div class="exp-grupo"><span class="flabel">' + expEsc(T[tk] ? T[tk].title.split(":")[0] : tk) + '</span><div class="chips exp-chips">' +
      porTema[tk].map(x => '<button class="chip" type="button" data-exp="' + x.id + '" aria-pressed="' + (x.id === e.id) + '">' + expEsc(x.titulo) + '</button>').join("") + '</div></div>').join("") + '</details>';
  const tema = T[e.tema] ? '<p class="exp-tema">Gaia: <a href="#teoria/' + e.tema + '">' + expEsc(T[e.tema].title) + '</a></p>' : "";
  const enl = (e.filosofia || []).map(([k, n, lab]) => {
    const a = expApartado(k, n); if (!a) return "";
    const mat = EXP_MATERIA[a.subject || (T[k] || {}).subject] || "";
    return '<li><a ' + expHref(a, k, n) + '>' + expEsc(mat + " · " + a.tema + (a.sec ? " — " + a.sec : "")) + expFuera(a) + '</a></li>';
  }).join("");
  const bloque = (t, h) => h ? '<h3>' + t + '</h3><p>' + h + '</p>' : "";
  const cifras = e.cifras ? '<div class="exp-cifras">' + e.cifras.map(([n, t]) => '<div><b>' + expEsc(n) + '</b><span>' + expEsc(t) + '</span></div>').join("") + '</div>' : "";
  const deb = e.debate ? '<h3>Eztabaidatzeko: ' + expEsc(e.debate.pregunta) + '</h3><div class="exp-debate"><div><h4>Aldeko arrazoiak</h4><ul>' + e.debate.favor.map(x => '<li>' + expEsc(x) + '</li>').join("") +
    '</ul></div><div><h4>Aurkako arrazoiak</h4><ul>' + e.debate.contra.map(x => '<li>' + expEsc(x) + '</li>').join("") + '</ul></div></div><p><strong>Pentsatzeko:</strong> ' + expEsc(e.debate.pensar) + '</p>' : "";
  host.innerHTML = chips + '<article class="exp-ficha"><h2 class="exp-h">' + expEsc(e.titulo) + '</h2><p class="exp-quien">' + expEsc(e.quien) + '</p>' + tema +
    '<p class="exp-preg"><strong>Galdera.</strong> ' + expEsc(e.pregunta) + '</p>' + expFigura(e.figura) +
    bloque("Nola egin zen", e.montaje) + bloque("Zer atera zen", expEsc(e.resultado)) + cifras + bloque("Nola interpretatu zen", expEsc(e.interpretacion)) + bloque("Kritikak eta erreplikak", expEsc(e.criticas)) +
    (e.prueba ? '<h3>Probatu zuk zeuk</h3><div id="exp-prueba"></div>' : "") +
    (e.pensar ? '<p><strong>Pentsatzeko:</strong> ' + expEsc(e.pensar) + '</p>' : "") + deb +
    (enl ? '<h3>Filosofian</h3><ul class="exp-puentes">' + enl + '</ul>' : "") + '</article>';
  host.querySelectorAll("[data-exp]").forEach(b => b.addEventListener("click", () => { loadExperimento(b.dataset.exp); try { history.replaceState(null, "", "#experimentos/" + b.dataset.exp); } catch (_){} }));
  const caja = document.getElementById("exp-prueba");
  if (e.prueba === "stroop") expStroop(caja);
  else if (e.prueba === "span") expSpan(caja);
  else if (e.prueba === "drm") expDrm(caja);
  else if (e.prueba === "wason") expWason(caja);
  else if (e.prueba === "linda") expLinda(caja);
  else if (e.prueba === "forer") expForer(caja);
  else if (e.prueba === "reaccion") expReaccion(caja);
}

/* ---------- Pruébalo tú: Stroop. No guarda ni envía nada; los tiempos se quedan en la pantalla. ---------- */
function expStroop(box){
  if (!box) return;
  const COL = [["GORRIA", "#c62828"], ["URDINA", "#1565c0"], ["BERDEA", "#2e7d32"], ["HORIA", "#b58900"]];
  const N = 12;
  let fase = null, i = 0, t0 = 0, errores = 0, lista = [], tiempos = {};
  const genera = congruente => Array.from({ length: N }, () => {
    const c = Math.floor(Math.random() * 4); let p = c;
    if (!congruente) while (p === c) p = Math.floor(Math.random() * 4);
    return { palabra: COL[p][0], tinta: c };
  });
  const botones = COL.map((c, j) => '<button type="button" class="fbtn exp-sb" data-c="' + j + '">' + c[0].charAt(0) + c[0].slice(1).toLowerCase() + '</button>').join("");
  const inicio = () => {
    box.innerHTML = '<p>Sakatu <strong>tintaren kolorearen</strong> botoia, ez hitzarena. Lehenik, biak bat datozen txanda bat, eta gero bat ez datozen beste bat. Joan ahalik eta azkarren, hutsik egin gabe. Hemengo ezer ez da gordetzen.</p>' +
      '<button type="button" class="fbtn" data-ini="c">Hasi: 1. txanda</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => ronda("c"));
  };
  const ronda = f => {
    fase = f; i = 0; errores = 0; lista = genera(f === "c");
    box.innerHTML = '<p class="exp-sinfo">' + (f === "c" ? "1. txanda: hitza eta tinta bat datoz" : "2. txanda: hitza eta tinta ez datoz bat") + ' · <span class="exp-sn"></span></p>' +
      '<p class="exp-sw" aria-live="polite"></p><div class="exp-sbtns">' + botones + '</div>';
    box.querySelectorAll(".exp-sb").forEach(b => b.addEventListener("click", () => resp(+b.dataset.c)));
    t0 = performance.now(); pinta();
  };
  const pinta = () => {
    const it = lista[i], w = box.querySelector(".exp-sw");
    w.textContent = it.palabra; w.style.color = COL[it.tinta][1];
    box.querySelector(".exp-sn").textContent = (i + 1) + " / " + N;
  };
  const resp = c => {
    if (c !== lista[i].tinta) errores++;
    i++;
    if (i < N) return pinta();
    tiempos[fase] = { s: (performance.now() - t0) / 1000, e: errores };
    if (fase === "c"){
      box.innerHTML = '<p>1. txanda amaituta: ' + tiempos.c.s.toFixed(1) + ' s eta ' + tiempos.c.e + ' akats.</p><button type="button" class="fbtn" data-ini="i">2. txanda</button>';
      box.querySelector("[data-ini]").addEventListener("click", () => ronda("i"));
    } else {
      const d = tiempos.i.s - tiempos.c.s;
      box.innerHTML = '<table><thead><tr><th>Txanda</th><th>Denbora</th><th>Akatsak</th></tr></thead><tbody>' +
        '<tr><td>Bat datoz</td><td>' + tiempos.c.s.toFixed(1) + ' s</td><td>' + tiempos.c.e + '</td></tr>' +
        '<tr><td>Ez datoz bat</td><td>' + tiempos.i.s.toFixed(1) + ' s</td><td>' + tiempos.i.e + '</td></tr></tbody></table>' +
        '<p>' + (d > 0 ? "Bigarren txandan " + d.toFixed(1) + " s gehiago behar izan dituzu. Stroop efektua da: hitza berez irakurtzen da, eta traba egiten du." : "Oraingoan ez duzu denbora gehiago behar izan bigarren txandan. Batzuetan gertatzen da, saiakera gutxi direnean edo praktikarekin; talde handietan, efektua ia beti agertzen da.") + '</p>' +
        '<button type="button" class="fbtn" data-ini="c">Errepikatu</button>';
      box.querySelector("[data-ini]").addEventListener("click", () => { tiempos = {}; ronda("c"); });
    }
  };
  inicio();
}

/* ---------- Pruébalo tú: amplitud de dígitos. No guarda ni envía nada. ---------- */
function expSpan(box){
  if (!box) return;
  let n = 4, fallos = 0, mejor = 0, serie = "";
  const inicio = () => {
    box.innerHTML = '<p>Zifra-serie bat ikusiko duzu, banan-banan. Amaitzean, idatzi zifrak ordena berean. Asmatzen duzun bakoitzean seriea luzatu egiten da; luzera bereko bi huts jarraian eginez gero, proba amaitu egiten da. Hemengo ezer ez da gordetzen.</p><button type="button" class="fbtn" data-ini>Hasi</button>';
    box.querySelector("[data-ini]").addEventListener("click", ronda);
  };
  const ronda = () => {
    serie = Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join("");
    box.innerHTML = '<p class="exp-sinfo">' + n + ' zifrako seriea</p><p class="exp-sw" aria-live="polite"></p>';
    const w = box.querySelector(".exp-sw"); let i = 0;
    const paso = () => {
      if (i < serie.length){ w.textContent = serie[i]; i++; setTimeout(() => { w.textContent = ""; setTimeout(paso, 250); }, 750); }
      else pide();
    };
    setTimeout(paso, 400);
  };
  const pide = () => {
    box.innerHTML = '<p><label>Idatzi ' + n + ' zifrak ordenan: <input type="text" inputmode="numeric" autocomplete="off" class="exp-in" maxlength="20"></label> <button type="button" class="fbtn" data-ok>Egiaztatu</button></p>';
    const inp = box.querySelector(".exp-in"); inp.focus();
    const ok = () => {
      const r = inp.value.replace(/\D/g, "");
      if (r === serie){ mejor = n; n++; fallos = 0; box.innerHTML = '<p>Ondo! ' + n + ' zifrara pasatuko zara.</p><button type="button" class="fbtn" data-sig>Hurrengoa</button>'; box.querySelector("[data-sig]").addEventListener("click", ronda); }
      else if (++fallos < 2){ box.innerHTML = '<p>' + serie + ' zen. Beste aukera bat ' + n + ' zifrarekin.</p><button type="button" class="fbtn" data-sig>Hurrengoa</button>'; box.querySelector("[data-sig]").addEventListener("click", ronda); }
      else fin();
    };
    box.querySelector("[data-ok]").addEventListener("click", ok);
    inp.addEventListener("keydown", ev => { if (ev.key === "Enter") ok(); });
  };
  const fin = () => {
    box.innerHTML = '<p>Zure digitu-hedadura proba honetan: <strong>' + (mejor || "4 baino gutxiago") + '</strong> zifra. Helduengan, ohikoena bost eta bederatzi artean egotea da. Saiatu berriro, zifrak ikusi ahala hirunaka multzokatuz: horri <em>chunking</em> esaten zaio.</p><button type="button" class="fbtn" data-ini>Errepikatu</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => { n = 4; fallos = 0; mejor = 0; ronda(); });
  };
  inicio();
}

/* ---------- Pruébalo tú: falsos recuerdos (listas de Deese, Roediger y McDermott). No guarda ni envía nada. ---------- */
function expDrm(box){
  if (!box) return;
  const LISTA = ["ohe", "atseden", "esna", "nekatuta", "burko", "aharrausi", "siesta", "zurrunga", "gau", "manta", "pijama", "kuluxka"];
  const PRUEBA = [["burko", true], ["mahai", false], ["siesta", true], ["lo", false, true], ["gau", true], ["leiho", false], ["aharrausi", true], ["atseden", true]];
  let i = 0, resp = [];
  const inicio = () => {
    box.innerHTML = '<p>Hamabi hitz ikusiko dituzu, segundoko bat. Saiatu gogoratzen. Gero, hitz batzuk zerrendan zeuden ala ez esan beharko duzu. Hemengo ezer ez da gordetzen.</p><button type="button" class="fbtn" data-ini>Hasi</button>';
    box.querySelector("[data-ini]").addEventListener("click", lista);
  };
  const lista = () => {
    box.innerHTML = '<p class="exp-sw" aria-live="polite"></p>'; const w = box.querySelector(".exp-sw"); let k = 0;
    const paso = () => { if (k < LISTA.length){ w.textContent = LISTA[k++]; setTimeout(paso, 1000); } else espera(); };
    paso();
  };
  const espera = () => {
    let t = 10;
    box.innerHTML = '<p>Orain, erantzun aurretik, zenbatu atzeraka hirunaka 100etik hasita, ahopeka. <span class="exp-sn"></span></p>';
    const sn = box.querySelector(".exp-sn");
    const tic = () => { if (t > 0){ sn.textContent = t + " s geratzen dira."; t--; setTimeout(tic, 1000); } else { i = 0; resp = []; pregunta(); } };
    tic();
  };
  const pregunta = () => {
    if (i >= PRUEBA.length) return fin();
    box.innerHTML = '<p class="exp-sinfo">' + (i + 1) + ' / ' + PRUEBA.length + ' · Hitz hau zerrendan al zegoen?</p><p class="exp-sw">' + PRUEBA[i][0] + '</p>' +
      '<div class="exp-sbtns"><button type="button" class="fbtn" data-r="1">Bai, bazegoen</button><button type="button" class="fbtn" data-r="0">Ez zegoen</button></div>';
    box.querySelectorAll("[data-r]").forEach(b => b.addEventListener("click", () => { resp.push(b.dataset.r === "1"); i++; pregunta(); }));
  };
  const fin = () => {
    const ci = PRUEBA.findIndex(x => x[2]), dijoCritica = resp[ci];
    const aciertos = PRUEBA.filter((x, j) => !x[2] && resp[j] === x[1]).length;
    box.innerHTML = '<p>' + (PRUEBA.length - 1) + ' hitz arruntetatik ' + aciertos + ' asmatu dituzu.</p>' +
      '<p><strong>«lo» hitza ez zegoen zerrendan.</strong> ' + (dijoCritica ? "Baietz esan duzu: oroitzapen faltsu bat da, esperimentu honetan jende askok izaten duen bera. Zerrendako hitz guztiek lo egitearekin zuten zerikusia; zure memoriak esanahi orokorra gorde zuen, eta hutsunea bete." : "Ezetz esan duzu: ondo ikusia. Jende askok, ordea, «gogoratu» egiten du, zerrendako hitz guztiek lo egitearekin zerikusia zutelako eta memoriak esanahi orokorra gordetzen duelako.") + '</p>' +
      '<p>Hau zen zerrenda osoa: ' + LISTA.join(", ") + '.</p><button type="button" class="fbtn" data-ini>Errepikatu</button>';
    box.querySelector("[data-ini]").addEventListener("click", lista);
  };
  inicio();
}

/* ---------- Pruébalo tú: tarea de Wason, abstracta y familiar. No guarda ni envía nada. ---------- */
function expWason(box){
  if (!box) return;
  const V = [
    { regla:"Txartel batek alde batean bokal bat badu, beste aldean zenbaki bikoiti bat du.", cartas:["E", "K", "4", "7"], ok:["E", "7"],
      exp:"E eta 7 txartelak irauli behar dira: E-ren atzean zenbaki bakoiti bat badago, araua faltsua da, eta 7aren atzean bokal bat badago, baita ere. K-k ez du axola, eta 4ak ere ez: arauak ez du ezer esaten zenbaki bikoiti baten atzean dagoenaz." },
    { regla:"Norbaitek garagardoa edaten badu, hemezortzi urte baino gehiago ditu. (Txartel bakoitza pertsona bat da: alde batean zer edaten duen ageri da, eta bestean zenbat urte dituen.)", cartas:["garagardoa", "freskagarria", "25 urte", "16 urte"], ok:["garagardoa", "16 urte"],
      exp:"Garagardoa edaten duenaren adina begiratu behar da, eta 16 urte dituenak zer edaten duen. Letren eta zenbakien bertsioaren egitura logiko bera du, eta ia denek asmatzen dute." }];
  let v = 0, sel = new Set();
  const pinta = () => {
    const q = V[v];
    box.innerHTML = '<p class="exp-sinfo">' + (v === 0 ? "Bertsio abstraktua" : "Arauen bertsioa") + '</p><p><strong>Araua:</strong> ' + q.regla + '</p><p>Markatu araua faltsua den jakiteko irauli behar diren txartelak, eta horiek bakarrik.</p>' +
      '<div class="exp-sbtns">' + q.cartas.map(c => '<button type="button" class="fbtn exp-carta" aria-pressed="' + sel.has(c) + '" data-c="' + c + '">' + c + '</button>').join("") + '</div>' +
      '<p><button type="button" class="fbtn" data-ok>Egiaztatu</button></p>';
    box.querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => { sel.has(b.dataset.c) ? sel.delete(b.dataset.c) : sel.add(b.dataset.c); pinta(); }));
    box.querySelector("[data-ok]").addEventListener("click", () => {
      const bien = sel.size === q.ok.length && q.ok.every(c => sel.has(c));
      box.innerHTML = '<p><strong>' + (bien ? "Zuzena!" : "Ez da hori.") + '</strong> Markatu dituzunak: ' + ([...sel].join(", ") || "bat ere ez") + '.</p><p>' + q.exp + '</p>' +
        (v === 0 ? '<button type="button" class="fbtn" data-sig>Probatu arauen bertsioa</button>' : '<button type="button" class="fbtn" data-sig>Errepikatu</button>');
      box.querySelector("[data-sig]").addEventListener("click", () => { v = v === 0 ? 1 : 0; sel = new Set(); pinta(); });
    });
  };
  pinta();
}

/* ---------- Pruébalo tú: el problema de Linda. No guarda ni envía nada. ---------- */
function expLinda(box){
  if (!box) return;
  box.innerHTML = '<p>Lindak 31 urte ditu; ezkongabea da, zintzoa hitz egiterakoan eta oso argia. Filosofia ikasi zuen. Ikasle zela, diskriminazioak eta gizarte-justiziak asko kezkatzen zuten, eta arma nuklearren aurkako manifestazioetan parte hartu zuen.</p><p><strong>Zer da probableagoa?</strong></p>' +
    '<div class="exp-sbtns"><button type="button" class="fbtn" data-r="a">Linda banku bateko kutxazaina da</button><button type="button" class="fbtn" data-r="b">Linda banku bateko kutxazaina eta ekintzaile feminista da</button></div>';
  box.querySelectorAll("[data-r]").forEach(b => b.addEventListener("click", () => {
    box.innerHTML = (b.dataset.r === "b" ? '<p><strong>Gehienek aukeratzen dutena aukeratu duzu, baina akatsa da.</strong>' : '<p><strong>Zuzena.</strong>') +
      ' Banku bateko kutxazain eta ekintzaile feminista diren guztiak banku bateko kutxazainak dira; beraz, bigarren aukera ezin da lehenengoa baino probableagoa izan. Konjuntzioaren falazia da: deskribapenak ekintzaile batena dirudi, eta antz horrek logika estaltzen du.</p>' +
      '<p>Pentsatu maiztasunetan: Linda bezalako 100 pertsonatik, zenbat dira kutxazainak? Eta zenbat dira kutxazainak eta, gainera, feministak? Bigarrenak beti daude lehenengoen barruan.</p><button type="button" class="fbtn" data-ini>Errepikatu</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => expLinda(box));
  }));
}

/* ---------- Pruébalo tú: efecto Forer. No guarda ni envía nada; el «informe» es igual para todos, y se dice al final. ---------- */
function expForer(box){
  if (!box) return;
  const P = [["Zer nahiago duzu atseden hartzeko?", ["Jendearekin egotea", "Bakarrik egotea", "Egunaren arabera"]], ["Arazo baten aurrean, zer egiten duzu lehenik?", ["Lasai pentsatu", "Berehala zerbait probatu", "Norbaitekin hitz egin"]], ["Zerk gogaitzen zaitu gehien?", ["Presaka ibilarazteak", "Kontrolatzen nautela sentitzeak", "Nirekin ez kontatzeak"]]];
  const INFORME = ["Besteek estima eta mirets zaitzaten behar duzu, eta, hala ere, zeure buruarekin kritikoa izateko joera duzu.", "Gaitasun handia duzu, oraindik erabat baliatu ez duzuna.", "Kanpotik diziplinatua eta ziurra dirudizu, baina barrutik batzuetan kezkatu eta zalantza egiten duzu.", "Batzuetan estrabertitua eta gizartekoia zara, eta beste batzuetan, isila eta zuhurra.", "Nolabaiteko aniztasuna nahiago duzu, eta deseroso sentitzen zara muga gehiegi jartzen dizkizutenean.", "Zeure kabuz pentsatzen duen pertsonatzat duzu zeure burua, besteek diotena nahikoa frogarik gabe onartzen ez duena."];
  let i = 0;
  const preg = () => {
    if (i >= P.length) return informe();
    box.innerHTML = '<p class="exp-sinfo">' + (i + 1) + '. galdera · guztira ' + P.length + '</p><p><strong>' + P[i][0] + '</strong></p><div class="exp-sbtns">' + P[i][1].map(o => '<button type="button" class="fbtn" data-o>' + o + '</button>').join("") + '</div>';
    box.querySelectorAll("[data-o]").forEach(b => b.addEventListener("click", () => { i++; preg(); }));
  };
  const informe = () => {
    box.innerHTML = '<p><strong>Zure profila:</strong></p><ul>' + INFORME.map(x => '<li>' + x + '</li>').join("") + '</ul><p>Zenbateraino deskribatzen zaitu? (1 = batere ez, 5 = oso ondo)</p><div class="exp-sbtns">' + [1, 2, 3, 4, 5].map(n => '<button type="button" class="fbtn" data-n="' + n + '">' + n + '</button>').join("") + '</div>';
    box.querySelectorAll("[data-n]").forEach(b => b.addEventListener("click", () => fin(+b.dataset.n)));
  };
  const fin = n => {
    box.innerHTML = '<p><strong>' + n + '</strong> jarri diozu. ' + (n >= 4 ? "Gehienek bezala: Forerren ikasleek 4,3 jarri zioten batez beste." : "Gehienak baino mesfidatiagoa izan zara: Forerren ikasleek 4,3 jarri zioten batez beste.") + '</p>' +
      '<p><strong>Profila ez zegoen zure erantzunen mende: bera da guztientzat.</strong> Forerrek 1949an erabili zituenen antzeko esaldiak dira, horoskopo-liburu batetik hartuak. Irakurri berriro eta erreparatu: «batzuetan… eta beste batzuetan…», «kanpotik… baina barrutik…». Ia guztiek edonorentzat balio dute.</p><button type="button" class="fbtn" data-ini>Errepikatu</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => { i = 0; inicio(); });
  };
  const inicio = () => {
    box.innerHTML = '<p>Erantzun hiru galderari eta irakurri ateratzen den profila. Hemengo ezer ez da gordetzen.</p><button type="button" class="fbtn" data-ini>Hasi</button>';
    box.querySelector("[data-ini]").addEventListener("click", preg);
  };
  inicio();
}

/* ---------- Pruébalo tú: tiempo de reacción simple. No guarda ni envía nada. ---------- */
function expReaccion(box){
  if (!box) return;
  const N = 5; let tiempos = [], t0 = 0, espera = null, listo = false;
  const inicio = () => {
    box.innerHTML = '<p>Laukiak kolorea aldatzen duenean, sakatu ahalik eta azkarren (saguarekin, hatzarekin edo zuriune-barrarekin). ' + N + ' saiakera dira. Hemengo ezer ez da gordetzen.</p><button type="button" class="fbtn" data-ini>Hasi</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => { tiempos = []; ronda(); });
  };
  const ronda = () => {
    listo = false;
    box.innerHTML = '<p class="exp-sinfo">' + (tiempos.length + 1) + '. saiakera · guztira ' + N + '</p><button type="button" class="exp-rt" data-rt>Itxaron…</button>';
    const b = box.querySelector("[data-rt]"); b.focus();
    b.addEventListener("click", pulsa);
    espera = setTimeout(() => { listo = true; b.classList.add("exp-rt-ya"); b.textContent = "Orain!"; t0 = performance.now(); }, 1500 + Math.random() * 2500);
  };
  const pulsa = () => {
    if (!listo){ clearTimeout(espera); box.innerHTML = '<p>Goizegi: kolorea aldatu aurretik sakatu duzu.</p><button type="button" class="fbtn" data-sig>Errepikatu saiakera</button>'; box.querySelector("[data-sig]").addEventListener("click", ronda); return; }
    tiempos.push(performance.now() - t0);
    if (tiempos.length < N) ronda(); else fin();
  };
  const fin = () => {
    const med = tiempos.reduce((a, b) => a + b, 0) / N;
    box.innerHTML = '<p>Zure denborak: ' + tiempos.map(t => Math.round(t) + " ms").join(", ") + '.</p><p>Batezbestekoa: <strong>' + Math.round(med) + ' ms</strong>. Ikusizko seinale baten aurrean, ohikoena 200 eta 300 milisegundo artean egotea da; pantailak eta saguak zerbait gehitzen dute. Hori da seinaleak begitik kortexera, handik kortex motorrera eta handik hatzera joateko behar duen denbora. Konparatu Libeten 200 milisegundoekin.</p><button type="button" class="fbtn" data-ini>Errepikatu</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => { tiempos = []; ronda(); });
  };
  inicio();
}

/* estilos de la sección: aquí y no en un .css, para que nada llegue a las hojas de las webs del alumnado */
(function(){
  if (typeof document === "undefined") return;
  const st = document.createElement("style");
  st.textContent = "#experimentos .exp-rt{display:block;width:100%;max-width:22rem;height:8rem;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--ink);font:700 1.4rem var(--sans);cursor:pointer}#experimentos .exp-rt-ya{background:var(--psi,var(--accent));color:#fff;border-color:transparent}" +
    "#experimentos .exp-chips{display:flex;flex-wrap:wrap;gap:6px;margin:.3rem 0 .8rem}#experimentos .exp-lista{margin:.5rem 0 1rem}#experimentos .exp-lista>summary{cursor:pointer;padding:8px 0}#experimentos .exp-grupo .flabel{display:block;margin-top:.4rem}#experimentos .exp-in{font:inherit;font-size:1.3rem;letter-spacing:.15em;width:10rem;padding:4px 8px}" +
    "#experimentos .exp-ficha{max-width:46rem}#experimentos .exp-h{margin-bottom:.2rem;color:var(--psi,var(--accent))}" +
    "#experimentos .exp-ficha h3{margin:1.4rem 0 .3rem}#experimentos .exp-ficha p{margin:.3rem 0 .8rem}" +
    "#experimentos .exp-cifras{display:grid;gap:12px;margin:1rem 0 1.4rem}@media (min-width:640px){#experimentos .exp-cifras{grid-template-columns:repeat(3,1fr)}}" +
    "#experimentos .exp-cifras div{border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--surface)}" +
    "#experimentos .exp-cifras b{display:block;font:700 2.2rem/1.1 var(--sans);color:var(--psi,var(--accent))}#experimentos .exp-cifras span{font-size:.92rem;color:var(--muted)}" +
    "#experimentos .exp-quien{color:var(--muted);margin-top:0}#experimentos .exp-fig{margin:1rem 0;color:var(--ink)}#experimentos .exp-fig svg{width:100%;max-width:440px;height:auto;display:block}" +
    "#experimentos .exp-fig figcaption{font-size:.9rem;color:var(--muted)}" +
    "#experimentos .exp-debate{display:grid;gap:1rem}@media (min-width:700px){#experimentos .exp-debate{grid-template-columns:1fr 1fr}}" +
    "#experimentos .exp-sw{font:700 2.4rem var(--sans);letter-spacing:.04em;min-height:3rem;margin:.6rem 0}" +
    "#experimentos .exp-sbtns{display:flex;flex-wrap:wrap;gap:8px}#experimentos .exp-sb{min-width:6.5rem}";
  document.head.appendChild(st);
})();
/* al abrir la sección sin ficha pedida, se abre la primera (como hace puentesmapaview.js con su vista) */
(function(){
  const orig = window.show;
  if (typeof orig !== "function") return;
  window.show = function(id){
    orig.apply(this, arguments);
    if (id === "experimentos"){ const h = document.getElementById("experimentosbody"); if (h && !h.innerHTML.trim()) loadExperimento(); }
  };
})();
