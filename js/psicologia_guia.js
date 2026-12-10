"use strict";
/* ===== Psicología: guía «Cómo usar la web» (09-12-2026, sesión «psicologia»; orden del profesor: «Haz la guía de uso de la
   web de Psicología») =====
   Contenido y pintado de la sección #guia de la web de Psicología (2.º de Bachillerato). Modelo: la guía de Refuerzos
   (js/refuerzos_guia.js), con los mismos tipos de bloque y la misma hoja (css/guia.css), y con los textos en las dos lenguas
   de la web (es, eu): se elige el del atributo lang de la página, así que no pasa por la memoria de traducción.
   Las capturas (modo noche) están en psicologia/guia/<lengua>/ del repo; las hace tools/psicologia_guia_capturas.js a partir de
   build/web_psi y build/web_psi_eu, y tools/build_psicologia.js las copia a guia/<lengua>/ de la web. Si cambia el menú o una
   vista, hay que rehacerlas.
   Solo lo carga build_psicologia.js; la maestra y las webs de Filosofía, HF, ESO y Refuerzos no lo llevan. */
(function(){
  var sec = document.getElementById("guia"), btn = document.getElementById("helpbtn");
  if (!sec) return;
  var EU = /^eu/.test(document.documentElement.lang || ""), L = EU ? "eu" : "es";
  function t(o){ return typeof o === "string" ? o : o[L]; }
  var U = {
    titulo: { es: "Nola erabili webgunea", eu: "Nola erabili webgunea" },
    eyebrow: { es: "Guía para el alumnado", eu: "Ikasleentzako gida" },
    lead: { es: "Qué hay en la web de Psicología y cómo sacarle partido para estudiar. Las capturas son de la web en ordenador y en modo noche, salvo la del móvil.",
            eu: "Zer dagoen Psikologiako webgunean eta nola atera etekina ikasteko. Pantaila-irudiak ordenagailuko webgunearenak dira, gau moduan, mugikorrekoa izan ezik." },
    indice: { es: "Gida honetan", eu: "Gida honetan" },
    abrir: { es: "Ireki", eu: "Ireki" },
    pie: { es: "¿Cómo se usa esta web? Guía con capturas", eu: "Nola erabiltzen da webgune hau? Gida, pantaila-irudiekin" }
  };
  var B = [
    { type: "h", x: { es: "Antes de empezar", eu: "Hasi aurretik" } },
    { type: "p", x: { es: "Esta web reúne la asignatura de <strong>Psicología de 2.º de Bachillerato</strong>: once temas de teoría, cada uno con sus tarjetas y su cuestionario, las fichas de los experimentos clásicos, casos clínicos para razonar y enlaces hacia lo que estudias en Filosofía. Sirve para repasar lo visto en clase, para adelantar y para preparar los exámenes.",
                      eu: "Webgune honek <strong>Batxilergoko 2. mailako Psikologia</strong> irakasgaia biltzen du: hamaika teoria-gai, bakoitza bere txartelekin eta bere galdetegiarekin, esperimentu klasikoen fitxak, arrazoitzeko kasu klinikoak eta Filosofian ikasten duzunerako estekak. Ikasgelan ikusitakoa errepasatzeko, aurrea hartzeko eta azterketak prestatzeko balio du." } },
    { type: "p", x: { es: "<strong>No hace falta registrarse</strong> ni instalar nada, y está en castellano y en euskera (botón 🌐). <strong>Tu avance se guarda en tu navegador</strong>: las tarjetas que ya dominas y tus mejores notas en los cuestionarios. La web no sabe quién eres y no envía tus respuestas a ningún sitio.",
                      eu: "<strong>Ez dago erregistratu beharrik</strong>, ezta ezer instalatu beharrik ere, eta gaztelaniaz eta euskaraz dago (🌐 botoia). <strong>Zure aurrerapena zure nabigatzailean gordetzen da</strong>: dagoeneko menderatzen dituzun txartelak eta galdetegietako zure notarik onenak. Webguneak ez daki nor zaren, eta ez ditu zure erantzunak inora bidaltzen." } },
    { type: "warn", x: { es: "Como el avance se guarda en el navegador, si cambias de dispositivo o borras los datos de navegación, empiezas de cero. El contenido, en cambio, sigue siempre ahí.",
                         eu: "Aurrerapena nabigatzailean gordetzen denez, gailuz aldatzen bazara edo nabigazio-datuak ezabatzen badituzu, zerotik hasiko zara. Edukia, ordea, hor egongo da beti." } },

    { type: "h", x: { es: "La pantalla principal", eu: "Pantaila nagusia" } },
    { type: "img", src: "01_ficha.jpg", cap: { es: "La página de inicio: arriba, el menú; debajo, lo que hay en la asignatura, por tipo.", eu: "Hasierako orria: goian, menua; behean, irakasgaian dagoena, motaren arabera." } },
    { type: "p", x: { es: "Arriba, el menú tiene tres desplegables: <strong>Ikasi</strong> (la teoría y las tarjetas), <strong>Praktikatu</strong> (los cuestionarios y el Reto) e <strong>Ikertu</strong> (los experimentos y los casos clínicos). Pulsar el nombre de la web, <strong>Psikologia</strong>, te devuelve siempre a esta página.",
                      eu: "Goian, menuak hiru zabalgarri ditu: <strong>Ikasi</strong> (teoria eta txartelak), <strong>Praktikatu</strong> (galdetegiak eta Erronka) eta <strong>Ikertu</strong> (esperimentuak eta kasu klinikoak). Webgunearen izena, <strong>Psikologia</strong>, sakatuz gero, beti itzuliko zara orri honetara." } },
    { type: "p", x: { es: "En la cabecera tienes también el <strong>buscador</strong> 🔎, esta guía <strong>?</strong>, el botón de <strong>idioma</strong> 🌐, el de <strong>tema claro u oscuro</strong> ◐ y el de los <strong>ajustes de lectura</strong> Aa, que puede leer la página en voz alta y agrandar la letra.",
                      eu: "Goiburuan <strong>bilatzailea</strong> 🔎, gida hau <strong>?</strong>, <strong>hizkuntza</strong> botoia 🌐, <strong>gai argia edo iluna</strong> ◐ eta <strong>irakurketa-doikuntzak</strong> Aa ere badituzu; azken horrek orria ozen irakur dezake eta letra handitu." } },

    { type: "h", x: { es: "Dentro de un tema", eu: "Gai baten barruan" } },
    { type: "img", src: "02_tema.jpg", cap: { es: "Un tema abierto: a la izquierda, sus apartados; a la derecha, el texto.", eu: "Gai bat irekita: ezkerrean, haren atalak; eskuinean, testua." } },
    { type: "p", x: { es: "El título de cada tema es una pregunta. En la columna de la izquierda están sus <strong>apartados</strong>: pulsa uno para saltar a esa parte. El desplegable de arriba te lleva a cualquier otro tema.",
                      eu: "Gai bakoitzaren izenburua galdera bat da. Ezkerreko zutabean haren <strong>atalak</strong> daude: sakatu bat zati horretara jauzi egiteko. Goiko zabalgarriak beste edozein gaitara eramango zaitu." } },
    { type: "list", rows: [
      { nombre: { es: "Cómo estudiar este tema", eu: "Nola ikasi gai hau" }, texto: { es: "El recuadro del principio: en qué fijarte y cómo organizar el estudio de ese tema.", eu: "Hasierako laukia: zeri erreparatu eta gai horren ikasketa nola antolatu." } },
      { nombre: { es: "Pentsatzeko", eu: "Hausnartzeko" }, texto: { es: "Una pregunta para empezar. No tiene respuesta única: léela antes del tema y vuelve a ella al terminar.", eu: "Hasteko galdera bat. Ez du erantzun bakarra: irakurri gaiaren aurretik eta itzuli harengana amaitzean." } },
      { nombre: { es: "La tabla con la filosofía", eu: "Filosofiarekiko taula" }, texto: { es: "Casi al final: qué responde la psicología a cada pregunta y qué sigue preguntando la filosofía.", eu: "Ia amaieran: zer erantzuten dion psikologiak galdera bakoitzari eta zer galdetzen jarraitzen duen filosofiak." } },
      { nombre: { es: "Diccionario mínimo", eu: "Gutxieneko hiztegia" }, texto: { es: "Los términos del tema con su definición en una línea. Es lo primero que conviene repasar antes de un examen.", eu: "Gaiko terminoak, lerro bateko definizioarekin. Azterketa baten aurretik errepasatu beharreko lehen gauza da." } }
    ] },
    { type: "img", src: "03_pie.jpg", cap: { es: "El pie de un tema: los enlaces hacia Filosofía, sus tarjetas y su cuestionario, y el tema anterior y el siguiente.", eu: "Gai baten oina: Filosofiarako estekak, haren txartelak eta galdetegia, eta aurreko eta hurrengo gaia." } },
    { type: "p", x: { es: "Al pie de cada tema tienes sus <strong>tarjetas</strong> y su <strong>cuestionario</strong>, y el paso al tema anterior y al siguiente.",
                      eu: "Gai bakoitzaren oinean haren <strong>txartelak</strong> eta <strong>galdetegia</strong> dituzu, baita aurreko eta hurrengo gairako bidea ere." } },

    { type: "h", x: { es: "Los puentes con Filosofía", eu: "Filosofiarekiko zubiak" } },
    { type: "p", x: { es: "El bloque <strong>Filosofian</strong>, al pie de cada tema, enlaza con lo que has estudiado en Filosofía de 1.º y con lo que ves en Historia de la Filosofía. Cada enlace dice a qué tema y a qué apartado lleva, y por qué tiene que ver. También las fichas de experimentos y los casos llevan los suyos.",
                      eu: "Gai bakoitzaren oineko <strong>Filosofian</strong> blokeak 1. mailako Filosofian ikasi duzunarekin eta Filosofiaren Historian ikusten duzunarekin lotzen du. Esteka bakoitzak esaten du zein gaitara eta zein ataletara daraman, eta zergatik duen zerikusia. Esperimentuen fitxek eta kasuek ere badituzte beren estekak." } },
    { type: "warn", x: { es: "Esos enlaces llevan la marca ↗ y se abren en otra pestaña: son las webs de Filosofía 1.º y de Historia de la Filosofía. Para volver, cierra esa pestaña.",
                         eu: "Esteka horiek ↗ marka dute eta beste fitxa batean irekitzen dira: Filosofia 1. mailako eta Filosofiaren Historiako webguneak dira. Itzultzeko, itxi fitxa hori." } },

    { type: "h", x: { es: "Las tarjetas", eu: "Txartelak" } },
    { type: "img", src: "04_tarjetas.jpg", cap: { es: "Una baraja de tarjetas: por delante, el término; por detrás, la definición.", eu: "Txartel-sorta bat: aurrealdean, terminoa; atzealdean, definizioa." } },
    { type: "p", x: { es: "Cada tema tiene una baraja. Pulsa la tarjeta (o la barra espaciadora) para darle la vuelta y marca las que ya dominas: la web las aparta y te deja repasar solo las que faltan.",
                      eu: "Gai bakoitzak sorta bat du. Sakatu txartela (edo zuriune-barra) buelta emateko, eta markatu dagoeneko menderatzen dituzunak: webguneak baztertu egiten ditu, eta falta direnak bakarrik errepasatzen uzten dizu." } },
    { type: "tip", x: { es: "Antes de girar la tarjeta, di la definición en voz alta o escríbela. Reconocer una definición al leerla no es lo mismo que saberla: es lo que enseña el tema de la memoria.",
                        eu: "Txartelari buelta eman aurretik, esan definizioa ozen edo idatzi. Definizio bat irakurtzean ezagutzea ez da hura jakitea: horixe irakasten du memoriaren gaiak." } },

    { type: "h", x: { es: "Los cuestionarios y el Reto", eu: "Galdetegiak eta Erronka" } },
    { type: "img", src: "05_cuestionario.jpg", cap: { es: "Una pregunta contestada: la respuesta correcta y la explicación.", eu: "Galdera bat erantzunda: erantzun zuzena eta azalpena." } },
    { type: "p", x: { es: "Cada tema tiene un <strong>cuestionario</strong> de quince preguntas. Al contestar ves al momento si has acertado y <strong>por qué</strong>: la explicación sale siempre, también cuando aciertas. Se guarda tu mejor nota.",
                      eu: "Gai bakoitzak hamabost galderako <strong>galdetegi</strong> bat du. Erantzutean berehala ikusten duzu asmatu duzun eta <strong>zergatik</strong>: azalpena beti agertzen da, asmatzen duzunean ere bai. Zure notarik onena gordetzen da." } },
    { type: "p", x: { es: "El <strong>Erronka</strong> usa las mismas preguntas, pero contrarreloj y con puntos por rapidez y por racha. Sirve para un repaso rápido, no para aprender un tema por primera vez.",
                      eu: "<strong>Erronkak</strong> galdera berak erabiltzen ditu, baina denboraren aurka eta abiaduragatiko eta segidagatiko puntuekin. Errepaso azkar baterako balio du, ez gai bat lehen aldiz ikasteko." } },

    { type: "h", x: { es: "Los experimentos", eu: "Esperimentuak" } },
    { type: "img", src: "06_experimento.jpg", cap: { es: "La ficha de un experimento, con la lista de todos plegada arriba.", eu: "Esperimentu baten fitxa, guztien zerrenda goian tolestuta duela." } },
    { type: "p", x: { es: "En <strong>Investigar › Experimentos</strong> hay una ficha por cada estudio clásico. Todas tienen las mismas partes: la pregunta, cómo se hizo, qué salió, cómo se interpretó y las <strong>críticas y réplicas</strong>. Esa última parte es tan importante como el resultado: dice hasta dónde te puedes fiar.",
                      eu: "<strong>Ikertu › Esperimentuak</strong> atalean fitxa bat dago azterlan klasiko bakoitzeko. Guztiek zati berak dituzte: galdera, nola egin zen, zer atera zen, nola interpretatu zen eta <strong>kritikak eta erreplikak</strong>. Azken zati hori emaitza bezain garrantzitsua da: noraino fida zaitezkeen esaten du." } },
    { type: "p", x: { es: "Siete fichas tienen además una prueba, <strong>Probatu zuk zeuk</strong>, para hacer el experimento en pequeño: el efecto Stroop, la amplitud de memoria, los falsos recuerdos y otras. Funcionan en tu dispositivo y <strong>no guardan ni envían nada</strong>.",
                      eu: "Zazpi fitxak proba bat ere badute, <strong>Probatu zuk zeuk</strong>, esperimentua txikian egiteko: Stroop efektua, memoria-hedadura, oroitzapen faltsuak eta beste batzuk. Zure gailuan funtzionatzen dute, eta <strong>ez dute ezer gordetzen, ezta bidaltzen ere</strong>." } },

    { type: "h", x: { es: "Los casos clínicos", eu: "Kasu klinikoak" } },
    { type: "img", src: "07_caso.jpg", cap: { es: "Un caso: lo que se sabe, las preguntas y, al pulsar, lo que tendría que salir.", eu: "Kasu bat: zer dakigun, galderak eta, sakatzean, zer atera beharko litzatekeen." } },
    { type: "p", x: { es: "En <strong>Investigar › Casos clínicos</strong> hay casos históricos, de personas cuyo caso está publicado, y casos simulados, escritos para el aula y que no corresponden a nadie real. Lee los hechos, contesta las preguntas por tu cuenta y solo después abre la respuesta.",
                      eu: "<strong>Ikertu › Kasu klinikoak</strong> atalean kasu historikoak daude, kasua argitaratuta duten pertsonenak, eta kasu simulatuak, ikasgelarako idatziak eta benetako inori ez dagozkionak. Irakurri gertaerak, erantzun galderei zure kabuz, eta orduan bakarrik ireki erantzuna." } },
    { type: "warn", x: { es: "Los casos sirven para entender conceptos, no para diagnosticar a nadie: ni a ti ni a personas que conozcas. Reconocerse en algún síntoma al leer es normal.",
                         eu: "Kasuek kontzeptuak ulertzeko balio dute, ez inori diagnostikoa egiteko: ez zuri, ezta ezagutzen dituzun pertsonei ere. Irakurtzean sintomaren batean zeure burua ezagutzea normala da." } },

    { type: "h", x: { es: "Si algo te remueve", eu: "Zerbaitek barrua mugitzen badizu" } },
    { type: "p", x: { es: "Algunos temas hablan de trastornos, de relaciones que hacen daño, de adicciones, de duelo y de suicidio. Si algo de lo que lees te toca de cerca, habla con una persona adulta de confianza, con el servicio de orientación del centro o con tu médico de familia. El último apartado del tema <strong>«La psicología en la vida»</strong>, <strong>Dónde pedir ayuda</strong>, reúne los teléfonos: el <strong>024</strong> atiende gratis, a cualquier hora, a quien tiene pensamientos de suicidio, y el <strong>112</strong> es para un peligro inmediato.",
                      eu: "Gai batzuek nahasmenduez, kalte egiten duten harremanez, adikzioez, doluaz eta suizidioaz hitz egiten dute. Irakurtzen duzun zerbaitek hurbiletik ukitzen bazaitu, hitz egin konfiantzazko pertsona heldu batekin, ikastetxeko orientazio-zerbitzuarekin edo zure familia-medikuarekin. <strong>«Psikologia bizitzan»</strong> gaiaren azken atalak, <strong>Non eskatu laguntza</strong>, telefonoak biltzen ditu: <strong>024</strong> zenbakiak doan eta edozein ordutan erantzuten die suizidio-pentsamenduak dituztenei, eta <strong>112</strong> berehalako arriskurako da." } },

    { type: "h", x: { es: "En el móvil", eu: "Mugikorrean" } },
    { type: "img", src: "08_movil.jpg", w: "movil", cap: { es: "La web en el móvil: el menú se abre con el botón ☰.", eu: "Webgunea mugikorrean: menua ☰ botoiarekin irekitzen da." } },
    { type: "p", x: { es: "En el móvil la web es la misma. El menú se pliega en el botón <strong>☰</strong> y los apartados del tema, en un desplegable encima del texto. Las tablas anchas se pueden deslizar hacia los lados. Esta guía se abre desde ese mismo menú.",
                      eu: "Mugikorrean webgunea bera da. Menua <strong>☰</strong> botoian tolesten da, eta gaiaren atalak, testuaren gaineko zabalgarri batean. Taula zabalak alboetara irristatu daitezke. Gida hau menu horretatik bertatik irekitzen da." } },

    { type: "h", x: { es: "Un plan para estudiar un tema", eu: "Gai bat ikasteko plan bat" } },
    { type: "steps", rows: [
      { titulo: { es: "Lee el tema con su pregunta delante.", eu: "Irakurri gaia, haren galdera aurrean duzula." }, texto: { es: "Empieza por «Cómo estudiar este tema» y por «Para pensar». Mientras lees, intenta contestar a la pregunta del título.", eu: "Hasi «Nola ikasi gai hau» eta «Hausnartzeko» ataletatik. Irakurri bitartean, saiatu izenburuko galderari erantzuten." }, view: "teoria" },
      { titulo: { es: "Abre las fichas de sus experimentos.", eu: "Ireki haren esperimentuen fitxak." }, texto: { es: "Para cada uno, quédate con cuatro cosas: qué querían saber, cómo lo hicieron, qué salió y qué críticas tiene. Haz las pruebas que haya.", eu: "Bakoitzetik, gorde lau gauza: zer jakin nahi zuten, nola egin zuten, zer atera zen eta zer kritika dituen. Egin dauden probak." }, view: "experimentos" },
      { titulo: { es: "Repasa las tarjetas a los dos o tres días.", eu: "Errepasatu txartelak handik bi edo hiru egunera." }, texto: { es: "Repartir los repasos funciona mejor que estudiarlo todo la víspera. Di la definición antes de girar la tarjeta.", eu: "Errepasoak banatzeak hobeto funtzionatzen du dena bezperan ikasteak baino. Esan definizioa txartelari buelta eman aurretik." }, view: "tarjetas" },
      { titulo: { es: "Ponte a prueba con el cuestionario.", eu: "Jarri zeure burua proban galdetegiarekin." }, texto: { es: "Lee la explicación de cada pregunta, sobre todo de las que falles, y vuelve al apartado del tema que no tenías claro.", eu: "Irakurri galdera bakoitzaren azalpena, batez ere huts egiten dituzunena, eta itzuli argi ez zenuen gaiaren atalera." }, view: "cuestionarios" },
      { titulo: { es: "Razona un caso.", eu: "Arrazoitu kasu bat." }, texto: { es: "Los casos piden aplicar lo aprendido a una situación nueva, que es lo que suelen pedir los exámenes.", eu: "Kasuek ikasitakoa egoera berri bati aplikatzea eskatzen dute, eta hori eskatu ohi dute azterketek." }, view: "casos_clinicos" }
    ] },
    { type: "tip", x: { es: "Este plan sale del propio temario: ponerse a prueba y repartir los repasos son las dos técnicas de estudio con más respaldo, como explica el tema de la memoria.",
                        eu: "Plan hau gai-zerrendatik bertatik dator: norbere burua proban jartzea eta errepasoak banatzea dira babesik handiena duten bi ikasketa-teknikak, memoriaren gaiak azaltzen duen bezala." } }
  ];
  function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function abre(v){ return v && document.getElementById(v) ? v : null; }
  function bloque(b, i){
    switch (b.type){
      case "h": return '<h2 class="guia-h" id="guia-' + i + '">' + t(b.x) + '</h2>';
      case "p": return '<p>' + t(b.x) + '</p>';
      case "tip": return '<div class="guia-tip">' + t(b.x) + '</div>';
      case "warn": return '<div class="guia-warn">' + t(b.x) + '</div>';
      case "img":
        var src = "guia/" + L + "/" + b.src;
        return '<figure class="guia-fig' + (b.w ? " guia-" + b.w : "") + '"><a href="' + src + '" target="_blank" rel="noopener">' +
          '<img src="' + src + '" alt="' + esc(t(b.cap)) + '" loading="lazy"></a><figcaption>' + esc(t(b.cap)) + '</figcaption></figure>';
      case "list":
        return '<div class="guia-list">' + b.rows.map(function(r){
          return '<div class="guia-row"><div class="guia-n"><strong>' + t(r.nombre) + '</strong></div><div class="guia-d">' + t(r.texto) + '</div></div>';
        }).join("") + '</div>';
      case "steps":
        return '<ol class="guia-steps">' + b.rows.map(function(r, i){
          var v = abre(r.view);
          return '<li><b class="guia-pnum" aria-hidden="true">' + (i + 1) + '</b><strong>' + t(r.titulo) + '</strong><span>' + t(r.texto) + '</span>' +
            (v ? '<button type="button" class="guia-abrir" data-gv="' + v + '">' + t(U.abrir) + ' →</button>' : '') + '</li>';
        }).join("") + '</ol>';
    }
    return "";
  }
  var idx = B.map(function(b, i){ return b.type === "h" ? '<a href="#guia" data-gi="guia-' + i + '">' + t(b.x) + '</a>' : ""; }).join("");
  sec.innerHTML = '<p class="eyebrow">' + t(U.eyebrow) + '</p><h1 class="title">' + t(U.titulo) + '</h1><p class="lead">' + t(U.lead) + '</p>' +
    '<nav class="guia-idx" aria-label="' + esc(t(U.indice)) + '"><span class="flabel">' + t(U.indice) + '</span>' + idx + '</nav>' +
    '<div class="guia-body">' + B.map(bloque).join("") + '</div>';
  sec.addEventListener("click", function(e){
    var g = e.target.closest("[data-gv]");
    if (g){ (window.show || show)(g.getAttribute("data-gv")); return; }
    var a = e.target.closest("[data-gi]");
    if (a){ e.preventDefault(); var d = document.getElementById(a.getAttribute("data-gi")); if (d) d.scrollIntoView({ block: "start" }); }
  });
  if (btn){ btn.title = t(U.titulo); btn.setAttribute("aria-label", t(U.titulo)); btn.addEventListener("click", function(){ (window.show || show)("guia"); }); }
  /* (10-12) en el móvil el «?» no cabe en la cabecera (guia.css): la guía va también como última entrada del menú ☰,
     para llegar a ella desde cualquier pantalla y no solo desde la ficha de la asignatura */
  var tabs = document.getElementById("tabs");
  if (tabs && !tabs.querySelector(".guia-nav")){
    var gn = document.createElement("button"); gn.type = "button"; gn.className = "guia-nav"; gn.textContent = t(U.titulo);
    gn.addEventListener("click", function(){
      tabs.classList.remove("open");
      var nt = document.getElementById("navtoggle"); if (nt) nt.setAttribute("aria-expanded", "false");
      (window.show || show)("guia");
    });
    tabs.appendChild(gn);
  }
  /* enlace al pie de la ficha de la asignatura (nada encima: docs/35, 4.1) */
  function pie(){
    var f = document.getElementById("psi"); if (!f || f.querySelector(".guia-pie")) return;
    var p = document.createElement("p"); p.className = "guia-pie";
    p.innerHTML = '<a href="#guia">' + t(U.pie) + ' →</a>';
    p.firstChild.addEventListener("click", function(e){ e.preventDefault(); (window.show || show)("guia"); });
    f.appendChild(p);
  }
  if (document.readyState === "complete") setTimeout(pie, 0); else window.addEventListener("load", function(){ setTimeout(pie, 0); });
})();
