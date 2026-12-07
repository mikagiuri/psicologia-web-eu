"use strict";
/* ===== Casos clínicos (Psicología, 2.º de Bachillerato) =====
   (05-12-2026, sesión «psicologia») Sección nueva de docs/42 (apartado 3.2), aprobada por el profesor el 05-12 con casos
   históricos documentados y casos simulados. Cada caso pide distinguir, razonar y preguntar; no diagnosticar.
   - Históricos: personas reales cuyo caso está publicado y es materia de los manuales (Henry Molaison, Clive Wearing).
   - Simulados: escritos para el aula, sin parecido con nadie real, sin nombre propio, y nunca sobre el propio grupo.
   SOLO WEB MAESTRA LOCAL: sección #casos_clinicos en SOLO_LOCAL de tools/check_solo_local.js y en el NAV_DROP de los dos
   constructores; este fichero, en su DEAD/DROPF. (El nombre no es «casos» porque casosview.js y casos.css, el visor de
   Perseguidos y Comunidades, sí se publican y el guardián vigila los ficheros por el prefijo de la sección.)
   Enlace profundo: #casos_clinicos/<id> (VIEW_LOADERS de app.js → loadCasoClinico). Usa expEsc y expApartado de
   js/experimentos.js, que se carga antes. */
CASOS_CLINICOS.forEach(function(c){ c.tipo = c.rotulo; });

function loadCasoClinico(id){
  const host = document.getElementById("casos_clinicosbody"); if (!host) return;
  const c = CASOS_CLINICOS.find(x => x.id === id) || CASOS_CLINICOS[0];
  const T = typeof THEORY !== "undefined" ? THEORY : {};
  const esc = typeof expEsc === "function" ? expEsc : (s => String(s));
  const lista = '<div class="chips cc-chips">' + CASOS_CLINICOS.map(x => '<button class="chip" type="button" data-cc="' + x.id + '" aria-pressed="' + (x.id === c.id) + '">' + esc(x.titulo.split(":")[0]) + '</button>').join("") + '</div>';
  /* más de seis casos: plegados en una línea con el elegido y el total (regla 4.7 de docs/35) */
  const chips = CASOS_CLINICOS.length > 6 ? '<details class="cc-lista"><summary><b>' + esc(c.titulo.split(":")[0]) + '</b> · ' + CASOS_CLINICOS.length + ' kasu</summary>' + lista + '</details>' : lista;
  const tema = T[c.tema] ? '<p class="cc-tema">Gaia: <a href="#teoria/' + c.tema + '">' + esc(T[c.tema].title) + '</a></p>' : "";
  const enl = (c.filosofia || []).map(([k, n]) => {
    const a = typeof expApartado === "function" ? expApartado(k, n) : null; if (!a) return "";
    const mat = (typeof EXP_MATERIA !== "undefined" && EXP_MATERIA[a.subject || (T[k] || {}).subject]) || "";
    return '<li><a ' + expHref(a, k, n) + '>' + esc(mat + " · " + a.tema + (a.sec ? " — " + a.sec : "")) + expFuera(a) + '</a></li>';
  }).join("");
  host.innerHTML = '<p class="cc-aviso">Kasu hauek kontzeptuak ulertzeko dira, ez inor diagnostikatzeko: ez zeu, ez ezagutzen dituzun pertsonak. Zu edo hurbileko norbait gaizki pasatzen ari bada, hitz egin konfiantzazko pertsona heldu batekin, orientazio-zerbitzuarekin edo familia-medikuarekin.</p>' + chips +
    '<article class="cc-ficha"><p class="cc-tipo">' + esc(c.tipo) + '</p><h2 class="cc-h">' + esc(c.titulo) + '</h2>' + tema +
    '<p>' + esc(c.resumen) + '</p><h3>Zer dakigun</h3><ul>' + c.hechos.map(h => '<li>' + esc(h) + '</li>').join("") + '</ul>' +
    '<h3>Galderak</h3><ol class="cc-preg">' + c.preguntas.map(([q, r]) => '<li>' + esc(q) + '<details><summary>Zer atera beharko litzatekeen</summary><p>' + esc(r) + '</p></details></li>').join("") + '</ol>' +
    '<p><strong>Pentsatzeko:</strong> ' + esc(c.pensar) + '</p>' + (enl ? '<h3>Filosofian</h3><ul>' + enl + '</ul>' : "") + '</article>';
  host.querySelectorAll("[data-cc]").forEach(b => b.addEventListener("click", () => { loadCasoClinico(b.dataset.cc); try { history.replaceState(null, "", "#casos_clinicos/" + b.dataset.cc); } catch (_){} }));
}

/* al abrir la sección sin caso pedido, se abre el primero */
(function(){
  const orig = window.show;
  if (typeof orig !== "function") return;
  window.show = function(id){
    orig.apply(this, arguments);
    if (id === "casos_clinicos"){ const h = document.getElementById("casos_clinicosbody"); if (h && !h.innerHTML.trim()) loadCasoClinico(); }
  };
})();

/* estilos: aquí y no en un .css, para que nada llegue a las hojas de las webs del alumnado */
(function(){
  if (typeof document === "undefined") return;
  const st = document.createElement("style");
  st.textContent = "#casos_clinicos .cc-chips{display:flex;flex-wrap:wrap;gap:6px;margin:.5rem 0 1rem}#casos_clinicos .cc-ficha{max-width:46rem}" +
    "#casos_clinicos .cc-aviso{border-left:4px solid var(--psi,var(--accent));padding:6px 12px;background:var(--surface);max-width:46rem}" +
    "#casos_clinicos .cc-tipo{text-transform:uppercase;letter-spacing:.04em;font-size:.78rem;font-weight:600;color:var(--muted);margin:0}" +
    "#casos_clinicos .cc-h{margin:.1rem 0 .3rem;color:var(--psi,var(--accent))}#casos_clinicos h3{margin:1.3rem 0 .3rem}" +
    "#casos_clinicos .cc-preg li{margin-bottom:.6rem}#casos_clinicos details{margin-top:.2rem}#casos_clinicos summary{cursor:pointer;color:var(--muted)}";
  document.head.appendChild(st);
})();
