/* Camel Joyería · catálogo, bolsa y motion. JavaScript puro, sin dependencias. */
(function () {
  "use strict";

  /* =====================================================================
     CATÁLOGO · editar aquí (ver LEIA-ME.md)
     - price: "Consultar" (texto) o un número (ej.: 29.9 → "29,90 €" y subtotal en la bolsa)
     - image: ruta de la foto (ej.: "img/productos/anillo-solitario.jpg"). Vacío = ilustración.
     - art / bg / metal: ilustración que se usa mientras no haya foto.
       art: ring · band · necklace · chain · hoops · huggies · bracelet · tennis
       bg: emerald · ivory · peach · ink      metal: gold · steel
     TODO: sustituir estas piezas de muestra por el catálogo real de la clienta.
     ===================================================================== */
  var PRODUCTOS = [
    { id: "anillo-solitario", name: "Anillo Solitario", category: "anillos", price: "Consultar", image: "", art: "ring", bg: "emerald", metal: "gold",
      desc: "Un solitario de inspiración clásica, con un punto de luz central que atrapa todas las miradas. Para llevar todos los días o para un momento especial." },
    { id: "anillo-eternity", name: "Anillo Eternity", category: "anillos", price: "Consultar", image: "", art: "band", bg: "ivory", metal: "gold",
      desc: "Una línea continua de brillo alrededor del dedo. Precioso solo o combinado con otros anillos." },
    { id: "collar-gota", name: "Collar Gota de Luz", category: "collares", price: "Consultar", image: "", art: "necklace", bg: "peach", metal: "gold",
      desc: "Cadena fina con un colgante en forma de gota. Delicado, femenino y fácil de combinar." },
    { id: "collar-doble", name: "Collar Doble Punto de Luz", category: "collares", price: "Consultar", image: "", art: "chain", bg: "ink", metal: "steel",
      desc: "Dos cadenas a distinto largo con pequeños puntos de luz. El efecto capas en una sola pieza." },
    { id: "aros-clasicos", name: "Aros Clásicos", category: "pendientes", price: "Consultar", image: "", art: "hoops", bg: "ivory", metal: "gold",
      desc: "Los aros que combinan con todo: del vaquero al vestido de fiesta." },
    { id: "mini-aros-brillo", name: "Mini Aros Brillo", category: "pendientes", price: "Consultar", image: "", art: "huggies", bg: "emerald", metal: "steel",
      desc: "Aros pequeños y ajustados con detalle de brillo. Perfectos para el día a día." },
    { id: "pulsera-eslabones", name: "Pulsera Eslabones", category: "pulseras", price: "Consultar", image: "", art: "bracelet", bg: "peach", metal: "steel",
      desc: "Eslabones con carácter para un look moderno. Sola o acompañada de otras pulseras." },
    { id: "pulsera-riviera", name: "Pulsera Riviera", category: "pulseras", price: "Consultar", image: "", art: "tennis", bg: "ink", metal: "gold",
      desc: "Una fila de brillo alrededor de la muñeca. Elegancia sin esfuerzo." }
  ];

  var CATEGORIAS = { anillos: "Anillos", collares: "Collares", pendientes: "Pendientes", pulseras: "Pulseras" };
  var ART = { ring: "art-ring", band: "art-band", necklace: "art-necklace", chain: "art-chain", hoops: "art-hoops", huggies: "art-huggies", bracelet: "art-bracelet", tennis: "art-tennis" };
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
  var euro = (window.Intl && Intl.NumberFormat) ? new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }) : null;
  function priceText(p) {
    if (typeof p.price === "number") return euro ? euro.format(p.price) : p.price.toFixed(2).replace(".", ",") + " €";
    return "Consultar precio";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function artSvg(p) {
    return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"' + (p.metal === "steel" ? ' style="--metal:url(#gSteel)"' : "") + '><use href="#' + (ART[p.art] || "art-ring") + '"/></svg>';
  }
  function photo(p) {
    return p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + ', joya de acero de Camel Joyería" width="600" height="750" loading="lazy" decoding="async">' : "";
  }
  /* Si la foto no existe, se queda la ilustración */
  function guardImages(scope) {
    $$("img", scope).forEach(function (img) {
      img.addEventListener("error", function () { img.remove(); }, { once: true });
    });
  }

  /* =====================================================================
     INTRO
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

  /* Brillantes del nudo: puntos generados a lo largo de la línea de pavé */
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
        c.setAttribute("r", "1.2");
        c.style.setProperty("--i", idx++);
        dotsG.appendChild(c);
      }
    });
  }

  if (reduceMotion || window.scrollY > 120) {
    skipIntro();
  } else {
    setTimeout(startHero, 1950);
    ["pointerdown", "keydown", "wheel", "touchmove"].forEach(function (ev) {
      window.addEventListener(ev, function once() {
        if (!heroStarted) skipIntro();
        window.removeEventListener(ev, once);
      }, { passive: true });
    });
  }
  setTimeout(function () { var i = $(".intro"); if (i) i.remove(); }, 3200);

  /* =====================================================================
     REVEAL AL HACER SCROLL (IntersectionObserver + barrido de seguridad)
     ===================================================================== */
  var pending = $$(".reveal, .title:not(.hero__title)");
  function reveal(el) { el.classList.add("in"); }
  if (reduceMotion || !("IntersectionObserver" in window)) {
    pending.forEach(reveal);
    pending = [];
  } else {
    var io = new IntersectionObserver(function (entries) {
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
     UN SOLO BUCLE rAF: cabecera, anillo del hero, líneas doradas
     ===================================================================== */
  var header = $(".header");
  var ring = $(".hero__ring");
  var lines = $$(".goldline").map(function (svg) { return { svg: svg, paths: $$("path", svg), vis: false }; });
  var heroVisible = true;
  var pointer = { x: 0, y: 0 };
  var rot = { x: 0, y: 0, tx: 0, ty: 0 };
  var running = false, lastScrolled = null, lastSweep = 0;

  function frame(t) {
    var y = window.scrollY, vh = window.innerHeight, busy = false;

    var scrolled = y > 30;
    if (scrolled !== lastScrolled) { header.classList.toggle("is-scrolled", scrolled); lastScrolled = scrolled; }

    if (!reduceMotion && ring && heroVisible) {
      if (finePointer) { rot.tx = pointer.y * -10; rot.ty = pointer.x * 22; }
      else { var p = Math.min(1, y / vh); rot.tx = p * 18; rot.ty = Math.sin(p * Math.PI) * 26; }
      rot.x += (rot.tx - rot.x) * 0.07;
      rot.y += (rot.ty - rot.y) * 0.07;
      ring.style.setProperty("--rx", rot.x.toFixed(2) + "deg");
      ring.style.setProperty("--ry", rot.y.toFixed(2) + "deg");
      if (Math.abs(rot.tx - rot.x) > 0.05 || Math.abs(rot.ty - rot.y) > 0.05) busy = true;
    }

    if (!reduceMotion) {
      for (var i = 0; i < lines.length; i++) {
        var L = lines[i];
        if (!L.vis) continue;
        var r = L.svg.getBoundingClientRect();
        var prog = (vh - r.top) / (vh + r.height * 0.55);
        for (var j = 0; j < L.paths.length; j++) {
          var pj = Math.max(0, Math.min(1, prog * 1.25 - j * 0.12));
          L.paths[j].style.strokeDashoffset = (1 - pj).toFixed(4);
        }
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
    var lio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        lines.forEach(function (L) { if (L.svg === e.target) L.vis = e.isIntersecting; });
        if (e.target === heroEl) heroVisible = e.isIntersecting;
      });
      kick();
    });
    lines.forEach(function (L) { lio.observe(L.svg); });
    lio.observe(heroEl);
  } else {
    lines.forEach(function (L) { L.vis = true; });
  }
  kick();

  /* Destellos en el diamante: uno de cada vez, solo con el hero visible */
  var glints = $$(".glint");
  if (!reduceMotion && glints.length) {
    glints.forEach(function (g) { g.addEventListener("animationend", function () { g.classList.remove("pop"); }); });
    setInterval(function () {
      if (!heroVisible || document.hidden || !heroStarted) return;
      var g = glints[Math.floor(Math.random() * glints.length)];
      if (!g.classList.contains("pop")) g.classList.add("pop");
    }, 520);
  }

  /* Botón magnético (solo ratón) */
  if (finePointer && !reduceMotion) {
    $$(".magnetic").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty("--bx", ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + "px");
        b.style.setProperty("--by", ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + "px");
      });
      b.addEventListener("pointerleave", function () { b.style.setProperty("--bx", "0px"); b.style.setProperty("--by", "0px"); });
    });
  }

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
      setTimeout(function () { if (!menu.classList.contains("is-open")) menu.hidden = true; }, reduceMotion ? 0 : 720);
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
      '<button class="card__media bg-' + (p.bg || "ivory") + '" type="button" data-quick="' + p.id + '" aria-label="Vista rápida: ' + esc(p.name) + '">' +
        artSvg(p) + photo(p) + '<span class="card__qv" aria-hidden="true">Vista rápida</span>' +
      '</button>' +
      '<button class="card__add" type="button" data-add="' + p.id + '" aria-label="Añadir ' + esc(p.name) + ' a la bolsa">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' +
      '</button>' +
      '<div class="card__body">' +
        '<p class="card__cat">' + CATEGORIAS[p.category] + '</p>' +
        '<h3 class="card__name"><button type="button" data-quick="' + p.id + '">' + esc(p.name) + '</button></h3>' +
        '<p class="card__price">' + priceText(p) + '</p>' +
      '</div></li>';
  }).join("");
  guardImages(grid);
  $$(".card", grid).forEach(function (c, i) {
    c.style.setProperty("--d", i % 4);
    if (io && !reduceMotion) io.observe(c); else reveal(c);
    pending.push(c);
  });

  /* Reflejo especular que sigue al puntero */
  if (finePointer) {
    grid.addEventListener("pointermove", function (e) {
      var m = e.target.closest && e.target.closest(".card__media");
      if (!m) return;
      var r = m.getBoundingClientRect();
      m.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      m.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    }, { passive: true });
  }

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
    }, reduceMotion ? 0 : 420);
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
    qvMedia.className = "qv__media bg-" + (p.bg || "ivory");
    qvMedia.innerHTML = artSvg(p) + photo(p);
    guardImages(qvMedia);
    $("[data-qv-cat]").textContent = CATEGORIAS[p.category];
    $("[data-qv-title]").textContent = p.name;
    $("[data-qv-price]").textContent = priceText(p);
    $("[data-qv-desc]").textContent = p.desc || "";
    qvQtyOut.textContent = "1";
    $("[data-qv-ask]").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("¡Hola Camel! Me interesa la pieza «" + p.name + "». ¿Me dais más información?");
    openDialog(qv);
  }
  $("[data-qv-minus]").addEventListener("click", function () { qvQty = Math.max(1, qvQty - 1); qvQtyOut.textContent = qvQty; });
  $("[data-qv-plus]").addEventListener("click", function () { qvQty = Math.min(20, qvQty + 1); qvQtyOut.textContent = qvQty; });
  $("[data-qv-add]").addEventListener("click", function (e) {
    var p = qvProduct, q = qvQty, r = e.currentTarget.getBoundingClientRect();
    closeDialog(qv, function () { addToBag(p.id, q, { x: r.left + r.width / 2, y: r.top + r.height / 2 }); });
  });

  grid.addEventListener("click", function (e) {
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

  function subtotal() {
    var allNum = bag.length > 0 && bag.every(function (it) { return typeof byId[it.id].price === "number"; });
    if (!allNum) return null;
    return bag.reduce(function (s, it) { return s + byId[it.id].price * it.qty; }, 0);
  }

  function updateCheckout() {
    var lines = bag.map(function (it) {
      var p = byId[it.id];
      return "• " + it.qty + " × " + p.name + " (" + CATEGORIAS[p.category] + ")" + (typeof p.price === "number" ? " – " + priceText(p) : "");
    });
    var st = subtotal();
    var msg = "¡Hola Camel! Me gustaría pedir:\n\n" + lines.join("\n") +
      (st !== null ? "\n\nSubtotal: " + (euro ? euro.format(st) : st) : "") +
      "\n\nEnvío a: " + country.value +
      "\n\n¿Me confirmáis disponibilidad, precio y envío? ¡Gracias!";
    $("[data-checkout]").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
    $("[data-bag-subtotal]").textContent = st !== null ? (euro ? euro.format(st) : st) : "Consultar precio";
  }

  function renderBag() {
    bagDlg.classList.toggle("is-empty", bag.length === 0);
    bagList.innerHTML = bag.map(function (it) {
      var p = byId[it.id];
      return '<li class="bag__item" data-id="' + p.id + '">' +
        '<div class="bag__thumb bg-' + (p.bg || "ivory") + '">' + artSvg(p) + photo(p) + '</div>' +
        '<div><p class="bag__meta">' + CATEGORIAS[p.category] + '</p><p class="bag__name">' + esc(p.name) + '</p>' +
        '<p class="bag__price">' + priceText(p) + '</p>' +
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
    fly.innerHTML = artSvg(p);
    document.body.appendChild(fly);
    var midX = (from.x + to.x) / 2, midY = Math.min(from.y, to.y) - 120;
    var anim = fly.animate([
      { transform: "translate(" + from.x + "px," + from.y + "px) scale(.4)", opacity: 0 },
      { transform: "translate(" + from.x + "px," + (from.y - 20) + "px) scale(1.1)", opacity: 1, offset: 0.15 },
      { transform: "translate(" + midX + "px," + midY + "px) scale(.85)", opacity: 1, offset: 0.55 },
      { transform: "translate(" + to.x + "px," + to.y + "px) scale(.2)", opacity: .6 }
    ], { duration: 900, easing: "cubic-bezier(.5,0,.3,1)" });
    anim.onfinish = function () { fly.remove(); updateBadges(true); };
  }

  renderBag();

  /* ---------- Varios ---------- */
  var yr = $("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();
