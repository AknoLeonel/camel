/* Camel Joyería · catálogo, bolsa y motion. JavaScript puro, sin dependencias. */
(function () {
  "use strict";

  /* =====================================================================
     CATÁLOGO · editar aquí (ver LEIA-ME.md)
     - price: número (12.99 → "12,99 €", entra en el subtotal) o "Consultar" (texto)
     - compareAt: precio anterior tachado (opcional, número)
     - badge: etiqueta sobre la foto (opcional, ej.: "-20 %")
     - image: ruta de la foto. Vacío "" = ilustración (art).
     - art: hoops · huggies · necklace · chain · ring · band · bracelet · tennis · bag · glasses · watch
     - feats: etiquetas de la vista rápida (opcional)
     - demo: true = pieza de muestra con ilustración (sustituir por las reales)
     Los precios tachados de las 2 piezas reales se calcularon a partir del
     "20 % de descuento" que se ve en TikTok Shop → TODO: confirmar con la clienta.
     ===================================================================== */
  var JOYA = ["Acero inoxidable", "Waterproof", "Hipoalergénica"];
  var PRODUCTOS = [
    { id: "pendientes-argolla-trenzada", name: "Pendientes Argolla Trenzada", category: "pendientes", price: 12.99, compareAt: 16.24, badge: "-20 %",
      image: "img/produto-pendientes-argolla.jpg", art: "hoops", feats: JOYA,
      desc: "Aros dorados con textura trenzada: ligeros, luminosos y fáciles de combinar, del día a día a la noche." },
    { id: "bolsos-camel", name: "Bolsos Camel", category: "bolsos", price: 35, compareAt: 43.75, badge: "-20 %",
      image: "img/produto-bolsos.jpg", art: "bag", feats: ["Cadena dorada", "Formato bandolera"],
      desc: "Bolso bandolera en tono camel con cadena dorada. Elegante y práctico para acompañarte todo el día." },
    { id: "collar-gota", name: "Collar Gota de Luz", category: "collares", price: "Consultar", image: "", art: "necklace", demo: true, feats: JOYA,
      desc: "Cadena fina con un colgante en forma de gota. Delicado, femenino y fácil de combinar." },
    { id: "anillo-solitario", name: "Anillo Solitario", category: "anillos", price: "Consultar", image: "", art: "ring", demo: true, feats: JOYA,
      desc: "Un solitario de inspiración clásica, con un punto de luz central. Para llevar todos los días o para un momento especial." },
    { id: "pulsera-riviera", name: "Pulsera Riviera", category: "pulseras", price: "Consultar", image: "", art: "tennis", demo: true, feats: JOYA,
      desc: "Una fila de brillo alrededor de la muñeca. Elegancia sin esfuerzo." },
    { id: "gafas-sol", name: "Gafas de Sol Camel", category: "gafas", price: "Consultar", image: "", art: "glasses", demo: true, feats: ["Para tu día a día"],
      desc: "Montura dorada y lentes en tono tostado. El accesorio que completa cualquier look." },
    { id: "reloj-dorado", name: "Reloj Dorado", category: "relojes", price: "Consultar", image: "", art: "watch", demo: true, feats: ["Para tu día a día"],
      desc: "Esfera clara y brazalete dorado de eslabones. Discreto, elegante y para todos los días." },
    { id: "mini-aros-brillo", name: "Mini Aros Brillo", category: "pendientes", price: "Consultar", image: "", art: "huggies", demo: true, feats: JOYA,
      desc: "Aros pequeños y ajustados con detalle de brillo. Perfectos para el día a día." },
    { id: "collar-doble", name: "Collar Doble Punto de Luz", category: "collares", price: "Consultar", image: "", art: "chain", demo: true, feats: JOYA,
      desc: "Dos cadenas a distinto largo con pequeños puntos de luz. El efecto capas en una sola pieza." },
    { id: "anillo-eternity", name: "Anillo Eternity", category: "anillos", price: "Consultar", image: "", art: "band", demo: true, feats: JOYA,
      desc: "Una línea continua de brillo alrededor del dedo. Precioso solo o combinado con otros anillos." },
    { id: "pulsera-eslabones", name: "Pulsera Eslabones", category: "pulseras", price: "Consultar", image: "", art: "bracelet", demo: true, feats: JOYA,
      desc: "Eslabones con carácter para un look moderno. Sola o acompañada de otras pulseras." },
    { id: "aros-clasicos", name: "Aros Clásicos", category: "pendientes", price: "Consultar", image: "", art: "hoops", demo: true, feats: JOYA,
      desc: "Los aros que combinan con todo: del vaquero al vestido de fiesta." }
  ];

  var CATEGORIAS = { pendientes: "Pendientes", collares: "Collares", anillos: "Anillos", pulseras: "Pulseras", bolsos: "Bolsos", gafas: "Gafas", relojes: "Relojes" };
  var ART = { ring: "art-ring", band: "art-band", necklace: "art-necklace", chain: "art-chain", hoops: "art-hoops", huggies: "art-huggies", bracelet: "art-bracelet", tennis: "art-tennis", bag: "art-bag", glasses: "art-glasses", watch: "art-watch" };
  /* Ajuste vertical de cada pieza sobre la peana */
  var ART_Y = { necklace: 22, chain: 20, tennis: 34, bracelet: 32, glasses: 36, watch: 28 };
  var PAISES = ["España", "Alemania", "Austria", "Bélgica", "Bulgaria", "Chipre", "Croacia", "Dinamarca", "Eslovaquia", "Eslovenia", "Estonia", "Finlandia", "Francia", "Grecia", "Hungría", "Irlanda", "Italia", "Letonia", "Lituania", "Luxemburgo", "Malta", "Países Bajos", "Polonia", "Portugal", "República Checa", "Rumanía", "Suecia", "Otro país (lo indico en el mensaje)"];
  var WHATSAPP = "34684765061";
  var KEY_BAG = "camel-bolsa";
  var KEY_PAIS = "camel-pais";

  /* ---------- Entorno ---------- */
  var root = document.documentElement;
  var forceMotion = /[?&]motion=1/.test(location.search); /* ?motion=1 fuerza el motion en demos */
  if (forceMotion) root.classList.add("force-motion");
  var reduceMotion = !forceMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  root.classList.add("js");
  window.camelReady = true;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var byId = {};
  PRODUCTOS.forEach(function (p) { byId[p.id] = p; });

  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  var euroFmt = (window.Intl && Intl.NumberFormat) ? new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }) : null;
  function euro(n) { return euroFmt ? euroFmt.format(n) : n.toFixed(2).replace(".", ",") + " €"; }
  function hasPrice(p) { return typeof p.price === "number"; }
  function priceText(p) { return hasPrice(p) ? euro(p.price) : "Consultar precio"; }
  function priceHtml(p) {
    if (!hasPrice(p)) return "Consultar precio";
    return '<span>' + euro(p.price) + '</span>' + (typeof p.compareAt === "number" ? '<s aria-label="Antes ' + euro(p.compareAt) + '">' + euro(p.compareAt) + '</s>' : "");
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* Ilustración: pieza dorada sobre peana de mármol */
  function artSvg(p, bare) {
    var id = ART[p.art] || "art-ring";
    if (bare) return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><use href="#' + id + '" width="200" height="200"/></svg>';
    var y = ART_Y[p.art] || 26;
    return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"' + (p.metal === "steel" ? ' style="--metal:url(#gSteel)"' : "") + '>' +
      '<use href="#plinth" width="200" height="200"/><g transform="translate(28 ' + y + ') scale(.72)"><use href="#' + id + '" width="200" height="200"/></g></svg>';
  }
  function photo(p, lazy) {
    return p.image ? '<span class="ph"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + ' de Camel Joyería" width="174" height="162"' + (lazy === false ? "" : ' loading="lazy"') + ' decoding="async"></span>' : "";
  }
  /* Si la foto no existe, vuelve la ilustración */
  function guardImages(scope) {
    $$(".ph img", scope).forEach(function (img) {
      img.addEventListener("error", function () {
        var box = img.closest(".has-photo");
        if (box) box.classList.remove("has-photo");
        var ph = img.closest(".ph");
        if (ph) ph.remove();
      }, { once: true });
    });
  }

  /* =====================================================================
     INTRO (≤ 2 s)
     ===================================================================== */
  var heroEl = $(".hero");
  var heroStarted = false;
  function startHero() {
    if (heroStarted) return;
    heroStarted = true;
    heroEl.classList.add("is-in");
  }
  function skipIntro() {
    root.classList.add("intro-skip");
    startHero();
  }

  /* Brillantes del nudo: puntos a lo largo de la línea de pavé */
  var dotsG = $(".knot--intro .knot__dots");
  if (dotsG && !reduceMotion) {
    var idx = 0, NS = "http://www.w3.org/2000/svg";
    $$(".knot--intro .knot__pave").forEach(function (path) {
      var len = path.getTotalLength(), n = Math.floor(len / 4.2);
      for (var i = 0; i <= n; i++) {
        var pt = path.getPointAtLength((i / n) * len);
        var c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", pt.x.toFixed(2));
        c.setAttribute("cy", pt.y.toFixed(2));
        c.setAttribute("r", "1.15");
        c.style.setProperty("--i", idx++);
        dotsG.appendChild(c);
      }
    });
  }

  if (reduceMotion || window.scrollY > 120) {
    skipIntro();
  } else {
    setTimeout(startHero, 1450);
    ["pointerdown", "keydown", "wheel", "touchmove"].forEach(function (ev) {
      window.addEventListener(ev, function once() {
        if (!heroStarted) skipIntro();
        window.removeEventListener(ev, once);
      }, { passive: true });
    });
  }
  setTimeout(function () { var i = $(".intro"); if (i) i.remove(); }, 2300);

  /* =====================================================================
     REVELAR AL HACER SCROLL (IntersectionObserver + barrido de seguridad)
     ===================================================================== */
  var pending = $$(".reveal, .title:not(.hero__title)");
  var counters = $$("[data-count]");
  function countUp(el) {
    var end = +el.getAttribute("data-count");
    if (reduceMotion) { el.textContent = end; return; }
    var t0 = performance.now(), dur = 1600;
    (function tick(t) {
      var k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }
  function reveal(el) {
    el.classList.add("in");
    var c = el.querySelector && el.querySelector("[data-count]");
    if (c && !c.dataset.done) { c.dataset.done = "1"; countUp(c); }
  }
  if (!reduceMotion) counters.forEach(function (c) { c.textContent = "0"; });
  var io = null;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    pending.forEach(reveal);
    pending = [];
  } else {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    pending.forEach(function (el) { io.observe(el); });
  }
  /* Barrido: si el IO no dispara (pestaña en segundo plano, saltos con ancla), revela lo que ya pasó */
  function sweepReveal() {
    if (!pending.length) return;
    var vh = window.innerHeight;
    pending = pending.filter(function (el) {
      if (el.classList.contains("in")) return false;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.94) { reveal(el); return false; }
      return true;
    });
  }

  /* =====================================================================
     UN SOLO BUCLE rAF: cabecera + paralaje suave del hero (logo, peana, joya)
     ===================================================================== */
  var header = $(".header");
  var layers = [
    { el: $(".arch__logo"), k: -0.05, m: 4 },
    { el: $(".arch__plinth"), k: 0.035, m: 2 },
    { el: $(".arch__jewel"), k: 0.06, m: 7 }
  ].filter(function (l) { return l.el; });
  var heroVisible = true;
  var pointer = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  var running = false, lastScrolled = null, lastSweep = 0;

  function frame(t) {
    var y = window.scrollY, busy = false;
    var scrolled = y > 30;
    if (scrolled !== lastScrolled) { header.classList.toggle("is-scrolled", scrolled); lastScrolled = scrolled; }

    if (!reduceMotion && heroVisible && layers.length) {
      cur.x += (pointer.x - cur.x) * 0.06;
      cur.y += (pointer.y - cur.y) * 0.06;
      if (Math.abs(pointer.x - cur.x) > 0.001 || Math.abs(pointer.y - cur.y) > 0.001) busy = true;
      var sy = Math.min(y, 900);
      for (var i = 0; i < layers.length; i++) {
        var L = layers[i];
        L.el.style.transform = "translate(" + (cur.x * L.m).toFixed(2) + "px," + (sy * L.k * 1.6 + cur.y * L.m).toFixed(2) + "px)";
      }
    }

    if (t - lastSweep > 160) { sweepReveal(); lastSweep = t; }
    if (busy) requestAnimationFrame(frame); else running = false;
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }
  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", kick, { passive: true });
  if (finePointer && !reduceMotion) {
    window.addEventListener("pointermove", function (e) {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
      if (heroVisible) kick();
    }, { passive: true });
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting;
      root.classList.toggle("hero-off", !heroVisible);
      kick();
    }).observe(heroEl);
  }
  kick();

  /* =====================================================================
     MENÚ MÓVIL
     ===================================================================== */
  var burger = $(".burger"), menu = $("#menu");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (open) {
      menu.hidden = false;
      root.style.overflow = "hidden";
      requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add("is-open"); }); });
    } else {
      menu.classList.remove("is-open");
      root.style.overflow = "";
      setTimeout(function () { if (!menu.classList.contains("is-open")) menu.hidden = true; }, reduceMotion ? 0 : 520);
    }
  }
  burger.addEventListener("click", function () { setMenu(burger.getAttribute("aria-expanded") !== "true"); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); } });

  /* =====================================================================
     CARRUSEL DE CATEGORÍAS: arrastre con inercia (ratón) + scroll-snap nativo (táctil)
     ===================================================================== */
  var rail = $("[data-rail]"), railBar = $("[data-rail-progress]");
  if (rail) {
    var updateRail = function () {
      var max = rail.scrollWidth - rail.clientWidth;
      var vis = rail.clientWidth / rail.scrollWidth;
      var p = max > 0 ? vis + (1 - vis) * (rail.scrollLeft / max) : 1;
      railBar.style.setProperty("--p", p.toFixed(3));
    };
    rail.addEventListener("scroll", updateRail, { passive: true });
    window.addEventListener("resize", updateRail, { passive: true });
    updateRail();

    var drag = null, moved = 0, vel = 0, inertia = 0;
    rail.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      cancelAnimationFrame(inertia);
      drag = { x: e.clientX, left: rail.scrollLeft, lastX: e.clientX, lastT: performance.now() };
      moved = 0; vel = 0;
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 4) rail.classList.add("is-dragging");
      rail.scrollLeft = drag.left - dx;
      var now = performance.now();
      vel = (e.clientX - drag.lastX) / Math.max(1, now - drag.lastT) * 16;
      drag.lastX = e.clientX; drag.lastT = now;
    }, { passive: true });
    window.addEventListener("pointerup", function () {
      if (!drag) return;
      drag = null;
      if (reduceMotion) { rail.classList.remove("is-dragging"); return; }
      (function glide() {
        vel *= 0.94;
        rail.scrollLeft -= vel;
        if (Math.abs(vel) > 0.4) inertia = requestAnimationFrame(glide);
        else rail.classList.remove("is-dragging");
      })();
    });
    rail.addEventListener("click", function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
    rail.addEventListener("dragstart", function (e) { e.preventDefault(); });
  }

  /* =====================================================================
     COLECCIÓN: tarjetas, filtros, vista rápida
     ===================================================================== */
  var grid = $("[data-grid]");
  grid.innerHTML = PRODUCTOS.map(function (p) {
    return '<li class="card reveal" data-cat="' + p.category + '" data-id="' + p.id + '">' +
      '<div class="card__frame">' +
        '<button class="card__media' + (p.image ? " has-photo" : "") + '" type="button" data-quick="' + p.id + '" aria-label="Vista rápida: ' + esc(p.name) + '">' +
          artSvg(p) + photo(p) + '<span class="card__qv" aria-hidden="true">Vista rápida</span>' +
        '</button>' +
        (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : "") +
        '<button class="card__add" type="button" data-add="' + p.id + '" aria-label="Añadir ' + esc(p.name) + ' a la bolsa">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="card__body">' +
        '<p class="card__cat">' + CATEGORIAS[p.category] + '</p>' +
        '<h3 class="card__name"><button type="button" data-quick="' + p.id + '">' + esc(p.name) + '</button></h3>' +
        '<p class="card__price' + (hasPrice(p) ? "" : " ask") + '">' + priceHtml(p) + '</p>' +
      '</div></li>';
  }).join("");
  guardImages(grid);
  $$(".card", grid).forEach(function (c, i) {
    c.style.setProperty("--d", i % 4);
    if (io) { io.observe(c); pending.push(c); } else reveal(c);
  });

  var chips = $$("[data-filter]");
  function applyFilter(cat) {
    chips.forEach(function (c) {
      var on = c.getAttribute("data-filter") === cat;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    var k = 0;
    $$(".card", grid).forEach(function (card) {
      var show = cat === "todo" || card.getAttribute("data-cat") === cat;
      card.hidden = !show;
      card.classList.remove("enter");
      if (show) {
        card.classList.add("in");
        if (!reduceMotion) { void card.offsetWidth; card.style.setProperty("--k", k++); card.classList.add("enter"); }
      }
    });
  }
  chips.forEach(function (c) { c.addEventListener("click", function () { applyFilter(c.getAttribute("data-filter")); }); });
  $$("[data-go-filter]").forEach(function (a) { a.addEventListener("click", function () { applyFilter(a.getAttribute("data-go-filter")); }); });

  /* ---------- Diálogos (vista rápida y bolsa) ---------- */
  var lastFocus = null;
  function openDialog(d) {
    if (d.open) return;
    lastFocus = document.activeElement;
    d.showModal();
    root.style.overflow = "hidden";
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add("is-open"); }); });
  }
  function closeDialog(d, cb) {
    if (!d.open) { if (cb) cb(); return; }
    d.classList.remove("is-open");
    setTimeout(function () {
      d.close();
      if (!$("dialog[open]")) root.style.overflow = "";
      if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
      if (cb) cb();
    }, reduceMotion ? 0 : 450);
  }
  $$("dialog.sheet").forEach(function (d) {
    d.addEventListener("cancel", function (e) { e.preventDefault(); closeDialog(d); });
    d.addEventListener("click", function (e) {
      if (e.target === d) closeDialog(d);
      var c = e.target.closest("[data-close]");
      if (c) closeDialog(d, c.hasAttribute("data-go-collection") ? function () { $("#coleccion").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); } : null);
    });
  });

  /* ---------- Vista rápida ---------- */
  var qv = $("#quickview"), qvProduct = null, qvQty = 1;
  var qvMedia = $("[data-qv-media]"), qvQtyOut = $("[data-qv-qty]");
  function openQuick(id) {
    var p = byId[id];
    if (!p) return;
    qvProduct = p; qvQty = 1;
    qvMedia.className = "qv__media" + (p.image ? " has-photo" : "");
    qvMedia.innerHTML = artSvg(p) + photo(p, false);
    guardImages(qvMedia);
    $("[data-qv-cat]").textContent = CATEGORIAS[p.category];
    $("[data-qv-title]").textContent = p.name;
    $("[data-qv-price]").innerHTML = priceHtml(p) + (p.badge ? ' <span class="badge">' + esc(p.badge) + "</span>" : "");
    $("[data-qv-desc]").textContent = p.desc || "";
    $("[data-qv-feats]").innerHTML = (p.feats || []).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
    qvQtyOut.textContent = "1";
    $("[data-qv-ask]").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("¡Hola Camel! Me interesa la pieza «" + p.name + "»" + (hasPrice(p) ? " (" + priceText(p) + ")" : "") + ". ¿Me dais más información?");
    openDialog(qv);
  }
  $("[data-qv-minus]").addEventListener("click", function () { qvQty = Math.max(1, qvQty - 1); qvQtyOut.textContent = qvQty; });
  $("[data-qv-plus]").addEventListener("click", function () { qvQty = Math.min(20, qvQty + 1); qvQtyOut.textContent = qvQty; });
  $("[data-qv-add]").addEventListener("click", function (e) {
    var p = qvProduct, q = qvQty, r = e.currentTarget.getBoundingClientRect();
    closeDialog(qv, function () { addToBag(p.id, q, { x: r.left + r.width / 2, y: r.top + r.height / 2 }); });
  });

  /* Clics en tarjetas, ficha del hero y TikTok Shop */
  document.addEventListener("click", function (e) {
    if (e.target.closest("dialog")) return;
    var add = e.target.closest("[data-add]");
    if (add) {
      var r = add.getBoundingClientRect();
      addToBag(add.getAttribute("data-add"), 1, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      add.classList.add("done");
      setTimeout(function () { add.classList.remove("done"); }, 1200);
      return;
    }
    var q = e.target.closest("[data-quick]");
    if (q) openQuick(q.getAttribute("data-quick"));
  });

  /* =====================================================================
     BOLSA (localStorage) + pedido por WhatsApp
     ===================================================================== */
  var bag = (store(KEY_BAG) || []).filter(function (it) { return it && byId[it.id] && it.qty > 0; });
  var bagDlg = $("#bag"), bagList = $("[data-bag-items]");
  var country = $("[data-country]");
  var savedPais = store(KEY_PAIS);
  country.innerHTML = PAISES.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("");
  if (savedPais && PAISES.indexOf(savedPais) > -1) country.value = savedPais;
  country.addEventListener("change", function () { store(KEY_PAIS, country.value); updateCheckout(); });

  function bagCount() { return bag.reduce(function (n, it) { return n + it.qty; }, 0); }
  function saveBag() { store(KEY_BAG, bag); }

  function updateBadges(bump) {
    var n = bagCount();
    $$("[data-bag-count]").forEach(function (b) {
      b.textContent = n;
      b.classList.toggle("has", n > 0);
      if (bump && !reduceMotion) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
    });
    $$("[data-open-bag]").forEach(function (b) { b.setAttribute("aria-label", "Abrir la bolsa (" + n + (n === 1 ? " artículo)" : " artículos)")); });
    $("[data-bag-total-count]").textContent = n ? "(" + n + ")" : "";
  }

  /* Subtotal solo si todas las piezas de la bolsa tienen precio numérico */
  function subtotal() {
    var allNum = bag.length > 0 && bag.every(function (it) { return hasPrice(byId[it.id]); });
    if (!allNum) return null;
    return Math.round(bag.reduce(function (s, it) { return s + byId[it.id].price * it.qty; }, 0) * 100) / 100;
  }

  function updateCheckout() {
    var lines = bag.map(function (it) {
      var p = byId[it.id];
      return "• " + it.qty + " × " + p.name + " (" + CATEGORIAS[p.category] + ")" + (hasPrice(p) ? " – " + priceText(p) + (it.qty > 1 ? " c/u" : "") : " – precio a consultar");
    });
    var st = subtotal();
    var msg = "¡Hola Camel! Me gustaría pedir:\n\n" + lines.join("\n") +
      (st !== null ? "\n\nSubtotal: " + euro(st) : "") +
      "\n\nEnvío a: " + country.value +
      "\n\n¿Me confirmáis disponibilidad, precio final y envío? ¡Gracias!";
    $("[data-checkout]").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
    $("[data-bag-subtotal]").textContent = st !== null ? euro(st) : "Consultar precio";
  }

  function renderBag() {
    bagDlg.classList.toggle("is-empty", bag.length === 0);
    bagList.innerHTML = bag.map(function (it) {
      var p = byId[it.id];
      return '<li class="bag__item" data-id="' + p.id + '">' +
        '<div class="bag__thumb' + (p.image ? " has-photo" : "") + '">' + artSvg(p) + photo(p) + '</div>' +
        '<div><p class="bag__meta">' + CATEGORIAS[p.category] + '</p><p class="bag__name">' + esc(p.name) + '</p>' +
        '<p class="bag__price">' + priceHtml(p) + '</p>' +
        '<div class="qty" role="group" aria-label="Cantidad de ' + esc(p.name) + '">' +
          '<button type="button" data-dec aria-label="Restar uno">−</button><output aria-live="polite">' + it.qty + '</output><button type="button" data-inc aria-label="Sumar uno">+</button>' +
        '</div></div>' +
        '<button class="bag__remove" type="button" data-remove aria-label="Quitar ' + esc(p.name) + ' de la bolsa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '</li>';
    }).join("");
    guardImages(bagList);
    updateBadges(false);
    updateCheckout();
  }

  bagList.addEventListener("click", function (e) {
    var li = e.target.closest(".bag__item");
    if (!li) return;
    var id = li.getAttribute("data-id");
    var it = bag.filter(function (x) { return x.id === id; })[0];
    if (!it) return;
    if (e.target.closest("[data-inc]")) it.qty = Math.min(20, it.qty + 1);
    else if (e.target.closest("[data-dec]")) it.qty = Math.max(1, it.qty - 1);
    else if (e.target.closest("[data-remove]")) bag = bag.filter(function (x) { return x.id !== id; });
    else return;
    saveBag();
    renderBag();
    var again = bagList.querySelector('[data-id="' + id + '"]');
    if (again) again.style.animation = "none";
    var f = again && (e.target.closest("[data-inc]") ? again.querySelector("[data-inc]") : again.querySelector("[data-dec]"));
    if (f) f.focus(); else $(".sheet__close", bagDlg).focus();
  });

  $$("[data-open-bag]").forEach(function (b) { b.addEventListener("click", function () { renderBag(); openDialog(bagDlg); }); });

  var toast = $(".toast"), toastT = 0;
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }

  function bagTarget() {
    var m = $(".mbar__bag");
    if (m && m.offsetParent !== null) return m;
    return $(".bag-btn");
  }

  function addToBag(id, qty, from) {
    var p = byId[id];
    if (!p) return;
    var it = bag.filter(function (x) { return x.id === id; })[0];
    if (it) it.qty = Math.min(20, it.qty + qty); else bag.push({ id: id, qty: qty });
    saveBag();
    renderBag();
    showToast("«" + p.name + "» añadido a la bolsa");

    var target = bagTarget();
    if (reduceMotion || !from || !target || !document.body.animate) { updateBadges(true); return; }
    var tr = target.getBoundingClientRect();
    var to = { x: tr.left + tr.width / 2, y: tr.top + tr.height / 2 };
    var fly = document.createElement("div");
    fly.className = "fly";
    fly.innerHTML = p.image ? '<img src="' + esc(p.image) + '" alt="">' : artSvg(p);
    document.body.appendChild(fly);
    var midX = (from.x + to.x) / 2, midY = Math.min(from.y, to.y) - 110;
    var anim = fly.animate([
      { transform: "translate(" + from.x + "px," + from.y + "px) scale(.5)", opacity: 0 },
      { transform: "translate(" + from.x + "px," + (from.y - 16) + "px) scale(1)", opacity: 1, offset: 0.18 },
      { transform: "translate(" + midX + "px," + midY + "px) scale(.8)", opacity: 1, offset: 0.58 },
      { transform: "translate(" + to.x + "px," + to.y + "px) scale(.25)", opacity: .5 }
    ], { duration: 950, easing: "cubic-bezier(.45,0,.25,1)" });
    anim.onfinish = function () { fly.remove(); updateBadges(true); };
  }

  renderBag();

  /* ---------- Varios ---------- */
  var yr = $("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();
