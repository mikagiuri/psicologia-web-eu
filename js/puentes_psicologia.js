"use strict";
/* ===== Puentes de Psicología (2.º Bach) con Filosofía 1.º, Historia de la Filosofía e IPC =====
   (05-12-2026, sesión «psicologia») Mapa de puentes de docs/42 (apartado 4), muestra de la fase 3: los de los temas
   «Percepción y atención» y «Psicología social», en las dos direcciones.
   - Clave de Psicología → apartados de fil, hf e ipc (bloque «En Filosofía» al pie del tema de Psicología).
   - Clave de fil o hf → apartado de Psicología (bloque «En Psicología» al pie de ese tema), en presente («En
     Psicología está…»; hasta el 28-12, «Si cursas Psicología…»): dicen dónde está, sin anunciar lo que se va a dar. De IPC no sale ninguno:
     la web de 2.º ESO no enlaza con Bachillerato.
   «sec» = número del <h2> dentro del tema, el mismo de la dirección #teoria/<clave>/<sec> que genera theoryview.js.
   Los títulos de tema y de apartado se leen en vivo de THEORY: no se copian aquí y no se enseña ningún número
   (orden del 04-12).
   SOLO WEB MAESTRA LOCAL mientras Psicología no tenga web del alumnado: el fichero está en DEAD/DROPF de los dos
   constructores (empieza por «puentes», prefijo vigilado por tools/check_solo_local.js), así que las webs de
   Filosofía y de HF publicadas no llevan enlaces a una materia que no existe en ellas.
   Lo pinta itinerario.js (finHtml), al principio de «Para seguir con este tema». */
window.PUENTES_PSI = PUENTES_PSI_DATOS; window.PSI_EXTERNOS = PSI_EXTERNOS_DATOS;

window.PuentesPsi = (function(){
  var MAT = { fil: "Filosofia 1.", hf: "Filosofiaren Historia", ipc: "Pentsamendu kritikoa", psi: "Psikologia" };
  var esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); };
  function apartado(k, n){
    var T = typeof THEORY !== "undefined" ? THEORY[k] : null;
    if (!T) return (window.PSI_EXTERNOS && window.PSI_EXTERNOS[k + "/" + n]) || null;   // (05-12) web de Psicología del alumnado: destino en otra web publicada
    if (T.secn && T.secn[n]) n = T.slug.indexOf(T.secn[n]) + 1;   // el orden cambió: «secn» dice qué apartado era el n
    var d = document.createElement("div"); d.innerHTML = T.html || "";
    var h = Array.prototype.filter.call(d.children, function(x){ return x.tagName === "H2"; })[n - 1];
    return { subject: T.subject, tema: String(T.title).replace(/^Exploración\s*-\s*/, ""), sec: h ? h.textContent.replace(/^\s*\d+\.\s*/, "").trim() : "" };
  }
  function html(key){
    var arr = window.PUENTES_PSI[key]; if (!arr || !arr.length) return "";
    var desde = /^psi-/.test(key);
    var items = arr.map(function(x){
      var a = apartado(x.k, x.sec); if (!a) return "";   // tema que esta web no lleva
      var lab = MAT[a.subject] + " · " + a.tema + (a.sec ? " — " + a.sec : "");
      var href = a.url ? 'href="' + esc(a.url) + '" target="_blank" rel="noopener"' : 'href="#teoria/' + esc(x.k) + "/" + x.sec + '"';
      return '<div class="fin-puente"><a class="itin-lnk" ' + href + '>' + esc(lab) + (a.url ? ' <span role="img" aria-label="beste webgune batean irekitzen da">↗</span>' : '') + '</a><p>' + esc(x.txt) + '</p></div>';
    }).join("");
    return items ? '<div class="fin-bloque fin-puentes"><h3>' + (desde ? "Filosofian" : "Psikologian") + '</h3>' + items + '</div>' : "";
  }
  return { html: html };
})();
