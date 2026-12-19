/* Camel Joyería · tema Shopify OS 2.0
   Motion (intro, revelar, paralaje, reflejo, carrusel), bolsa real de Shopify (Cart AJAX API +
   Section Rendering API), ficha de producto, búsqueda predictiva y utilidades.
   JavaScript puro, sin dependencias. */
(function () {
  "use strict";

  /* =====================================================================
     ENTORNO
     ===================================================================== */
  var root = document.documentElement;
  var T = window.CamelTheme || { routes: {}, strings: {} };
  var R = T.routes || {};
  var STR = T.strings || {};
  var forceMotion = /[?&]motion=1/.test(location.search); /* ?motion=1 fuerza el motion en demos */
  if (forceMotion) root.classList.add("force-motion");
  var reduceMotion = !forceMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var designMode = !!(window.Shopify && window.Shopify.designMode);
  root.classList.add("js");
  window.camelReady = true;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var SECTIONS = ["cart-drawer", "cart-count"];

  function parseHTML(html) { return new DOMParser().parseFromString(html, "text/html"); }

  /* Formato de dinero de la tienda (shop.money_format) */
  function formatMoney(cents, format) {
    if (typeof cents === "string") cents = cents.replace(".", "");
    cents = parseInt(cents, 10) || 0;
    format = String(format || T.moneyFormat || "{{amount_with_comma_separator}} €").replace(/<[^>]*>/g, "");
    function fmt(n, decimals, thousands, dec) {
      var fixed = (n / 100).toFixed(decimals);
      var parts = fixed.split(".");
      var whole = parts[0].replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1" + thousands);
      return parts[1] ? whole + dec + parts[1] : whole;
    }
    return format.replace(/\{\{\s*(\w+)\s*\}\}/, function (_, key) {
      switch (key) {
        case "amount": return fmt(cents, 2, ",", ".");
        case "amount_no_decimals": return fmt(cents, 0, ",", ".");
        case "amount_with_comma_separator": return fmt(cents, 2, ".", ",");
        case "amount_no_decimals_with_comma_separator": return fmt(cents, 0, ".", ",");
        case "amount_with_space_separator": return fmt(cents, 2, " ", ",");
        case "amount_with_period_and_space_separator": return fmt(cents, 2, " ", ".");
        case "amount_with_apostrophe_separator": return fmt(cents, 2, "'", ".");
        default: return fmt(cents, 2, ".", ",");
      }
    });
  }

  /* =====================================================================
     TOAST
     ===================================================================== */
  var toastT = 0;
  function showToast(text, isError) {
    var toast = $(".toast");
    if (!toast || !text) return;
    toast.textContent = text;
    toast.classList.toggle("is-error", !!isError);
    toast.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove("show"); }, isError ? 3600 : 2200);
  }

  /* =====================================================================
     INTRO (≤ 2 s, se salta con cualquier interacción; 1 vez por sesión)
     ===================================================================== */
  var heroStarted = false;
  function startHero() {
    if (heroStarted) return;
    heroStarted = true;
    $$(".hero").forEach(function (h) { h.classList.add("is-in"); });
  }
  function skipIntro() {
    root.classList.add("intro-skip");
    startHero();
  }
  (function intro() {
    var el = $(".intro");
    var seen = root.classList.contains("intro-seen");
    if (!el || seen || reduceMotion || window.scrollY > 120) {
      if (el && !seen && !reduceMotion) root.classList.add("intro-skip");
      setTimeout(startHero, el && !seen ? 0 : 60);
      if (el) setTimeout(function () { el.remove(); }, 400);
      return;
    }
    try { sessionStorage.setItem("camel-intro", "1"); } catch (e) {}
    /* Brillantes del nudo: puntos a lo largo de la línea de pavé */
    var dotsG = $(".knot__dots", el), NS = "http://www.w3.org/2000/svg", idx = 0;
    if (dotsG) {
      $$(".knot__pave", el).forEach(function (path) {
        if (!path.getTotalLength) return;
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
    setTimeout(startHero, 1450);
    ["pointerdown", "keydown", "wheel", "touchmove"].forEach(function (ev) {
      window.addEventListener(ev, function once() {
        if (!heroStarted) skipIntro();
        window.removeEventListener(ev, once);
      }, { passive: true });
    });
    setTimeout(function () { el.remove(); }, 2300);
  })();

  /* =====================================================================
     REVELAR AL HACER SCROLL (IntersectionObserver + barrido de seguridad)
     ===================================================================== */
  var pending = [];
  var io = null;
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
  if (!reduceMotion && !designMode && "IntersectionObserver" in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  }
  function initReveal(scope) {
    var els = $$(".reveal, .title:not(.hero__title):not(.in)", scope);
    if (!io) { els.forEach(reveal); return; }
    $$("[data-count]", scope).forEach(function (c) { if (!c.dataset.done) c.textContent = "0"; });
    els.forEach(function (el) {
      if (el.classList.contains("in")) return;
      io.observe(el);
      pending.push(el);
    });
  }
  /* Barrido: si el IO no dispara (pestaña en segundo plano, saltos con ancla), revela lo que ya pasó */
  function sweepReveal() {
    if (!pending.length) return;
    var vh = window.innerHeight;
    pending = pending.filter(function (el) {
      if (el.classList.contains("in") || !document.contains(el)) return false;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.94) { reveal(el); if (io) io.unobserve(el); return false; }
      return true;
    });
  }

  /* =====================================================================
     UN SOLO BUCLE rAF: cabecera que se encoge + paralaje suave del hero
     ===================================================================== */
  var header = $("[data-header]");
  var layers = [];
  var heroVisible = true;
  var pointer = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  var running = false, lastScrolled = null, lastSweep = 0;
  function collectLayers() {
    layers = $$("[data-parallax]").map(function (el) {
      return { el: el, k: parseFloat(el.getAttribute("data-parallax")) || 0, m: parseFloat(el.getAttribute("data-parallax-m")) || 0 };
    });
  }
  function frame(t) {
    var y = window.scrollY, busy = false;
    var scrolled = y > 30;
    if (header && scrolled !== lastScrolled) { header.classList.toggle("is-scrolled", scrolled); lastScrolled = scrolled; }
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
      if (heroVisible && layers.length) kick();
    }, { passive: true });
  }
  var heroObserver = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    heroVisible = entries.some(function (e) { return e.isIntersecting; });
    root.classList.toggle("hero-off", !heroVisible);
    kick();
  }) : null;
  function initHero(scope) {
    collectLayers();
    if (heroObserver) $$(".hero", scope).forEach(function (h) { heroObserver.observe(h); });
    if (scope !== document && heroStarted) $$(".hero", scope).forEach(function (h) { h.classList.add("is-in"); });
  }

  /* =====================================================================
     DIÁLOGOS (bolsa, búsqueda)
     ===================================================================== */
  var lastFocus = null;
  function openDialog(d) {
    if (!d || d.open) return;
    lastFocus = document.activeElement;
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
    root.style.overflow = "hidden";
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add("is-open"); }); });
  }
  function closeDialog(d, cb) {
    if (!d || !d.open) { if (cb) cb(); return; }
    d.classList.remove("is-open");
    setTimeout(function () {
      if (d.close) d.close(); else d.removeAttribute("open");
      if (!$("dialog[open]") && !isMenuOpen()) root.style.overflow = "";
      if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
      if (cb) cb();
    }, reduceMotion ? 0 : 450);
  }
  document.addEventListener("cancel", function (e) {
    if (e.target.matches && e.target.matches("dialog.sheet")) { e.preventDefault(); closeDialog(e.target); }
  }, true);
  document.addEventListener("click", function (e) {
    var d = e.target.closest && e.target.closest("dialog.sheet");
    if (!d) return;
    if (e.target === d) { closeDialog(d); return; }
    if (e.target.closest("[data-close]")) closeDialog(d);
  });

  /* =====================================================================
     MENÚ MÓVIL
     ===================================================================== */
  function isMenuOpen() { var m = $("[data-menu]"); return m && !m.hidden; }
  function setMenu(open) {
    var burger = $("[data-burger]"), menu = $("[data-menu]");
    if (!burger || !menu) return;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? (STR.menuClose || "Cerrar menú") : (STR.menuOpen || "Abrir menú"));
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
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-burger]")) { setMenu($("[data-burger]").getAttribute("aria-expanded") !== "true"); return; }
    if (e.target.closest("[data-menu] a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isMenuOpen()) { setMenu(false); var b = $("[data-burger]"); if (b) b.focus(); }
  });

  /* =====================================================================
     CARRUSEL: arrastre con inercia (ratón) + scroll-snap nativo (táctil)
     ===================================================================== */
  function initRails(scope) {
    $$("[data-rail]", scope).forEach(function (rail) {
      if (rail.dataset.ready) return;
      rail.dataset.ready = "1";
      var section = rail.closest("section") || rail.parentNode;
      var bar = $("[data-rail-progress]", section);
      function update() {
        if (!bar) return;
        var max = rail.scrollWidth - rail.clientWidth;
        var vis = rail.clientWidth / rail.scrollWidth;
        var p = max > 0 ? vis + (1 - vis) * (rail.scrollLeft / max) : 1;
        bar.style.setProperty("--p", p.toFixed(3));
      }
      rail.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update, { passive: true });
      update();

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
    });
  }

  /* =====================================================================
     CHIPS DE FILTRO (colección destacada en la home)
     ===================================================================== */
  document.addEventListener("click", function (e) {
    var chip = e.target.closest("[data-filter]");
    if (!chip) return;
    var scope = chip.closest("[data-chip-scope]");
    if (!scope) return;
    var val = chip.getAttribute("data-filter");
    var by = chip.getAttribute("data-filter-by") || "type";
    $$("[data-filter]", scope).forEach(function (c) {
      var on = c === chip;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    var k = 0;
    $$("[data-card]", scope).forEach(function (card) {
      var show = val === "*";
      if (!show) {
        if (by === "cols") show = (" " + (card.getAttribute("data-cols") || "") + " ").indexOf(" " + val + " ") > -1;
        else show = card.getAttribute("data-type") === val;
      }
      card.hidden = !show;
      card.classList.remove("enter");
      if (show) {
        card.classList.add("in");
        if (!reduceMotion) { void card.offsetWidth; card.style.setProperty("--k", k++); card.classList.add("enter"); }
      }
    });
  });

  /* =====================================================================
     BOLSA: Cart AJAX API + Section Rendering API
     ===================================================================== */
  function drawer() { return $("[data-cart-drawer]"); }

  function setCount(n, bump) {
    $$("[data-bag-count]").forEach(function (b) {
      b.textContent = n;
      b.classList.toggle("has", n > 0);
      if (bump && !reduceMotion) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
    });
    var label = (STR.bagLabel || "Abrir la bolsa") + " (" + n + ")";
    $$("[data-open-bag]").forEach(function (b) { b.setAttribute("aria-label", label); });
  }

  function cartPageSection() {
    var page = $("[data-cart-page]");
    var wrap = page && page.closest(".shopify-section");
    return wrap ? wrap.id.replace(/^shopify-section-/, "") : null;
  }

  function sectionsList() {
    var list = SECTIONS.slice();
    var cp = cartPageSection();
    if (cp) list.push(cp);
    return list;
  }

  function renderSections(sections, opts) {
    if (!sections) return;
    opts = opts || {};
    var d = drawer();
    if (d && sections["cart-drawer"]) {
      var doc = parseHTML(sections["cart-drawer"]);
      var nd = doc.querySelector("[data-cart-drawer]");
      var body = doc.querySelector("[data-drawer-body]");
      var cur = $("[data-drawer-body]", d);
      if (nd) d.classList.toggle("is-empty", nd.classList.contains("is-empty"));
      if (body && cur) {
        cur.innerHTML = body.innerHTML;
        if (opts.noAnim) { var items = $("[data-cart-items]", cur); if (items) items.classList.add("no-anim"); }
      }
    }
    var cp = cartPageSection();
    if (cp && sections[cp]) {
      var wrap = document.getElementById("shopify-section-" + cp);
      var pdoc = parseHTML(sections[cp]);
      var inner = pdoc.getElementById("shopify-section-" + cp);
      if (wrap && inner) {
        wrap.innerHTML = inner.innerHTML;
        var it = $("[data-cart-items]", wrap); if (it) it.classList.add("no-anim");
        initReveal(wrap);
      }
    }
    if (sections["cart-count"]) {
      var cdoc = parseHTML(sections["cart-count"]);
      var v = cdoc.querySelector("[data-cart-count-value]");
      if (v) setCount(parseInt(v.textContent, 10) || 0, !!opts.bump);
    }
  }

  function bagTarget() {
    var m = $(".mbar__bag");
    if (m && m.offsetParent !== null) return m;
    return $(".header .bag-btn");
  }

  /* Miniatura que vuela hasta el icono de la bolsa */
  function fly(from, src, art, done) {
    var target = bagTarget();
    if (reduceMotion || !from || !target || !document.body.animate) { if (done) done(); return; }
    var tr = target.getBoundingClientRect();
    var to = { x: tr.left + tr.width / 2, y: tr.top + tr.height / 2 };
    var el = document.createElement("div");
    el.className = "fly";
    if (src) { var img = new Image(); img.src = src; img.alt = ""; el.appendChild(img); }
    else if (art) el.appendChild(art.cloneNode(true));
    document.body.appendChild(el);
    var midX = (from.x + to.x) / 2, midY = Math.min(from.y, to.y) - 110;
    var anim = el.animate([
      { transform: "translate(" + from.x + "px," + from.y + "px) scale(.5)", opacity: 0 },
      { transform: "translate(" + from.x + "px," + (from.y - 16) + "px) scale(1)", opacity: 1, offset: 0.18 },
      { transform: "translate(" + midX + "px," + midY + "px) scale(.8)", opacity: 1, offset: 0.58 },
      { transform: "translate(" + to.x + "px," + to.y + "px) scale(.25)", opacity: 0.5 }
    ], { duration: 950, easing: "cubic-bezier(.45,0,.25,1)" });
    anim.onfinish = function () { el.remove(); if (done) done(); };
  }

  function centerOf(el) {
    var r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  function errorText(data) {
    if (!data) return STR.cartError;
    return data.description || data.message || STR.cartError;
  }

  /* Añadir a la bolsa. body: FormData o { id, quantity } */
  function addToCart(body, opts) {
    opts = opts || {};
    var fd;
    if (body instanceof FormData) fd = body;
    else { fd = new FormData(); fd.append("id", body.id); fd.append("quantity", body.quantity || 1); }
    fd.append("sections", sectionsList().join(","));
    fd.append("sections_url", location.pathname);
    return fetch((R.cartAdd || "/cart/add") + ".js", {
      method: "POST",
      headers: { "Accept": "application/json", "X-Requested-With": "XMLHttpRequest" },
      body: fd
    }).then(function (res) {
      return res.json().then(function (data) { return { ok: res.ok && !data.status, data: data }; });
    }).then(function (r) {
      if (!r.ok) throw r.data;
      var data = r.data;
      var title = (data.product_title || data.title || "");
      var finish = function () {
        renderSections(data.sections, { bump: true });
        if (opts.openDrawer && drawer()) openDialog(drawer());
        else showToast((STR.added || "«{{ title }}» añadido").replace(/\{\{\s*title\s*\}\}/, title));
      };
      document.dispatchEvent(new CustomEvent("camel:cart:added", { detail: data }));
      if (opts.from) fly(opts.from, opts.src, opts.art, finish); else finish();
      return data;
    }).catch(function (err) {
      showToast(errorText(err), true);
      throw err;
    });
  }

  function changeLine(key, qty, li) {
    if (li) li.classList.add("is-busy");
    return fetch((R.cartChange || "/cart/change") + ".js", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ id: key, quantity: Math.max(0, qty), sections: sectionsList(), sections_url: location.pathname })
    }).then(function (res) {
      return res.json().then(function (data) { return { ok: res.ok && !data.status, data: data }; });
    }).then(function (r) {
      if (!r.ok) throw r.data;
      renderSections(r.data.sections, { noAnim: true });
      var d = drawer();
      var again = d && $('[data-line-key="' + key + '"]', d);
      if (again) { var b = $("[data-line-change]", again); if (b) b.focus({ preventScroll: true }); }
      else if (d && d.open) { var c = $(".sheet__close", d); if (c) c.focus({ preventScroll: true }); }
    }).catch(function (err) {
      if (li) li.classList.remove("is-busy");
      showToast(errorText(err), true);
    });
  }

  document.addEventListener("click", function (e) {
    /* Abrir la bolsa */
    var ob = e.target.closest("[data-open-bag]");
    if (ob) {
      var d = drawer();
      if (d) { e.preventDefault(); openDialog(d); }
      else location.href = R.cart || "/cart";
      return;
    }
    /* Añadir rápido desde una tarjeta */
    var qa = e.target.closest("[data-quick-add]");
    if (qa) {
      e.preventDefault();
      if (qa.classList.contains("is-loading")) return;
      var card = qa.closest("[data-card]");
      var media = card && $(".card__media", card);
      var src = media && media.getAttribute("data-fly-src");
      var art = media && !src ? $("svg", media) : null;
      qa.classList.add("is-loading");
      addToCart({ id: qa.getAttribute("data-quick-add"), quantity: 1 }, { from: centerOf(qa), src: src, art: art })
        .then(function () {
          qa.classList.remove("is-loading");
          qa.classList.add("done");
          setTimeout(function () { qa.classList.remove("done"); }, 1200);
        }, function () { qa.classList.remove("is-loading"); });
      return;
    }
    /* Cantidades / quitar en la bolsa */
    var lc = e.target.closest("[data-line-change]");
    if (lc) {
      var li = lc.closest("[data-line-key]");
      if (!li) return;
      e.preventDefault();
      changeLine(li.getAttribute("data-line-key"), parseInt(lc.getAttribute("data-line-change"), 10) || 0, li);
    }
  });

  /* Página de carrito: cambio manual del número */
  document.addEventListener("change", function (e) {
    var input = e.target.closest("[data-line-input]");
    if (input) {
      var li = input.closest("[data-line-key]");
      if (li) changeLine(li.getAttribute("data-line-key"), parseInt(input.value, 10) || 0, li);
      return;
    }
    var note = e.target.closest("[data-cart-note]");
    if (note) {
      fetch((R.cartUpdate || "/cart/update") + ".js", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ note: note.value })
      });
    }
  });

  /* =====================================================================
     FICHA DE PRODUCTO: galería, variantes, cantidad, añadir (AJAX)
     ===================================================================== */
  function initGallery(scope) {
    $$("[data-gallery]", scope).forEach(function (g) {
      if (g.dataset.ready) return;
      g.dataset.ready = "1";
      var track = $("[data-gallery-track]", g);
      var thumbs = $$("[data-thumb]", g);
      var dots = $$(".pgal__dots i", g);
      if (!track) return;
      var raf = 0;
      function current() { return Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); }
      function mark(i) {
        thumbs.forEach(function (t, k) { t.classList.toggle("is-on", k === i); if (k === i) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current"); });
        dots.forEach(function (d, k) { d.classList.toggle("is-on", k === i); });
      }
      track.addEventListener("scroll", function () {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () { mark(current()); });
      }, { passive: true });
      g.addEventListener("click", function (e) {
        var t = e.target.closest("[data-thumb]");
        if (!t) return;
        go(parseInt(t.getAttribute("data-thumb"), 10) || 0);
      });
      function go(i) {
        track.scrollTo({ left: i * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
        mark(i);
      }
      g._goToMedia = function (mediaId) {
        var slide = $('[data-media-id="' + mediaId + '"]', track);
        if (slide) go(parseInt(slide.getAttribute("data-index"), 10) || 0);
      };
    });
  }

  function initVariants(scope) {
    $$("[data-product-section]", scope).forEach(function (sec) {
      if (sec.dataset.ready) return;
      sec.dataset.ready = "1";
      var picker = $("[data-variant-picker]", sec);
      if (!picker) return;
      var json = $("[data-variants-json]", picker);
      var variants = [];
      try { variants = JSON.parse(json.textContent); } catch (err) { return; }
      var form = $("[data-product-form]", sec);
      var idInput = $("[data-variant-id]", sec);
      var addBtn = $("[data-add-button]", sec);
      var addLabel = $("[data-add-label]", sec);
      var priceBox = $("[data-product-price]", sec);
      var gallery = $("[data-gallery]", sec);

      function selected() {
        var vals = [];
        $$("input[data-option-index]:checked", picker).forEach(function (i) { vals[+i.getAttribute("data-option-index")] = i.value; });
        return vals;
      }
      function find(vals) {
        return variants.filter(function (v) { return v.options.every(function (o, i) { return vals[i] === undefined || o === vals[i]; }); })[0];
      }
      function markAvailability(vals) {
        $$("input[data-option-index]", picker).forEach(function (input) {
          var oi = +input.getAttribute("data-option-index");
          var test = vals.slice(); test[oi] = input.value;
          var ok = variants.some(function (v) { return v.available && v.options.every(function (o, i) { return o === test[i]; }); });
          input.closest(".vbtn").classList.toggle("is-unavailable", !ok);
        });
      }
      function update() {
        var vals = selected();
        $$("[data-option-selected]", picker).forEach(function (s) { s.textContent = vals[+s.getAttribute("data-option-selected")] || ""; });
        markAvailability(vals);
        var v = find(vals);
        var exact = v && v.options.every(function (o, i) { return o === vals[i]; });
        if (!v || !exact) {
          if (addBtn) addBtn.disabled = true;
          if (addLabel) addLabel.textContent = STR.unavailable || "No disponible";
          return;
        }
        if (idInput) { idInput.value = v.id; idInput.dispatchEvent(new Event("change", { bubbles: true })); }
        if (addBtn) addBtn.disabled = !v.available;
        if (addLabel) addLabel.textContent = v.available ? (STR.addToBag || "Añadir a la bolsa") : (STR.soldOut || "Agotado");
        if (priceBox) {
          var now = $("[data-price-now]", priceBox), was = $("[data-price-was]", priceBox), badge = $("[data-price-badge]", priceBox);
          var sale = v.compare_at_price && v.compare_at_price > v.price;
          if (now) now.textContent = formatMoney(v.price);
          if (was) { was.hidden = !sale; var wv = $("[data-price-was-value]", was); if (wv) wv.textContent = sale ? formatMoney(v.compare_at_price) : ""; }
          if (badge) {
            badge.hidden = !sale;
            if (sale) badge.textContent = (STR.saleBadge || "-__P__ %").replace("__P__", Math.round((v.compare_at_price - v.price) * 100 / v.compare_at_price));
          }
          var box = $("[data-price]", priceBox); if (box) box.classList.toggle("price--sale", !!sale);
        }
        if (v.featured_media && gallery && gallery._goToMedia) gallery._goToMedia(v.featured_media.id);
        if (history.replaceState) {
          var url = new URL(location.href);
          url.searchParams.set("variant", v.id);
          history.replaceState({}, "", url.toString());
        }
      }
      picker.addEventListener("change", function (e) { if (e.target.matches("input[data-option-index]")) update(); });
      markAvailability(selected());
      if (form) form._variants = variants;
    });
  }

  /* Cantidad +/- en la ficha */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-qty-minus], [data-qty-plus]");
    if (!b) return;
    var box = b.closest("[data-qty]");
    var input = box && $("input", box);
    if (!input) return;
    var v = parseInt(input.value, 10) || 1;
    v = b.hasAttribute("data-qty-plus") ? Math.min(99, v + 1) : Math.max(1, v - 1);
    input.value = v;
  });

  /* Envío del formulario de producto → /cart/add.js (abre el cajón) */
  document.addEventListener("submit", function (e) {
    var form = e.target.closest("[data-product-form]");
    if (!form) return;
    /* Con bolsa en página, se añade por AJAX y se muestra un aviso (no hay cajón que abrir) */
    e.preventDefault();
    var btn = $("[data-add-button]", form);
    var err = $("[data-form-error]", form);
    if (btn && btn.classList.contains("is-loading")) return;
    if (err) err.hidden = true;
    if (btn) { btn.classList.add("is-loading"); btn.setAttribute("aria-disabled", "true"); }
    var sec = form.closest("[data-product-section]") || document;
    var firstImg = $(".pgal__img", sec);
    var src = firstImg ? (firstImg.currentSrc || firstImg.src) : null;
    var art = !src ? $(".pgal__slide svg", sec) : null;
    addToCart(new FormData(form), { from: btn ? centerOf(btn) : null, src: src, art: art, openDrawer: true })
      .then(function () {
        if (btn) { btn.classList.remove("is-loading"); btn.removeAttribute("aria-disabled"); }
      }, function (data) {
        if (btn) { btn.classList.remove("is-loading"); btn.removeAttribute("aria-disabled"); }
        if (err) { err.textContent = errorText(data); err.hidden = false; }
      });
  });

  /* =====================================================================
     PRODUCTOS RELACIONADOS (Product Recommendations API)
     ===================================================================== */
  function initRecommendations(scope) {
    $$("[data-recommendations]", scope).forEach(function (el) {
      if (el.dataset.ready || !el.getAttribute("data-url")) return;
      el.dataset.ready = "1";
      var load = function () {
        fetch(el.getAttribute("data-url")).then(function (r) { return r.text(); }).then(function (html) {
          var fresh = parseHTML(html).querySelector("[data-recommendations]");
          if (fresh && fresh.innerHTML.trim()) { el.innerHTML = fresh.innerHTML; initReveal(el); }
        }).catch(function () {});
      };
      if ("IntersectionObserver" in window) {
        var ob = new IntersectionObserver(function (entries) {
          if (!entries[0].isIntersecting) return;
          ob.disconnect(); load();
        }, { rootMargin: "0px 0px 400px 0px" });
        ob.observe(el);
      } else load();
    });
  }

  /* =====================================================================
     BÚSQUEDA PREDICTIVA (/search/suggest + section_id)
     ===================================================================== */
  if (window.customElements && !customElements.get("predictive-search")) {
    customElements.define("predictive-search", class extends HTMLElement {
      connectedCallback() {
        if (this._ready) return;
        this._ready = true;
        this.input = this.querySelector('input[type="search"]');
        this.results = this.querySelector("#PredictiveSearchResults");
        this.ctrl = null;
        var self = this, t = 0;
        if (!this.input || !this.results) return;
        this.input.addEventListener("input", function () {
          clearTimeout(t);
          t = setTimeout(function () { self.search(self.input.value.trim()); }, 260);
        });
      }
      search(q) {
        var self = this;
        if (!q) { this.close(); return; }
        if (this.ctrl && this.ctrl.abort) this.ctrl.abort();
        this.ctrl = window.AbortController ? new AbortController() : null;
        var url = (R.predictiveSearch || "/search/suggest") + "?q=" + encodeURIComponent(q) +
          "&" + encodeURIComponent("resources[type]") + "=product,collection,page" +
          "&" + encodeURIComponent("resources[limit]") + "=6" +
          "&section_id=predictive-search";
        fetch(url, this.ctrl ? { signal: this.ctrl.signal } : {}).then(function (r) {
          if (!r.ok) throw new Error(r.status);
          return r.text();
        }).then(function (html) {
          var sec = parseHTML(html).querySelector("#shopify-section-predictive-search");
          self.results.innerHTML = sec ? sec.innerHTML : "";
          self.results.hidden = !self.results.innerHTML.trim();
          self.input.setAttribute("aria-expanded", String(!self.results.hidden));
        }).catch(function () {});
      }
      close() {
        this.results.hidden = true;
        this.results.innerHTML = "";
        this.input.setAttribute("aria-expanded", "false");
      }
    });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-open-search]");
    if (!b) return;
    var d = $("#SearchDialog");
    if (!d) { location.href = R.search || "/search"; return; }
    openDialog(d);
    setTimeout(function () { var i = $("input[type=search]", d); if (i) i.focus(); }, reduceMotion ? 0 : 120);
  });

  /* =====================================================================
     FORMULARIOS: autosubmit (orden, país/idioma), filtros, cuenta
     ===================================================================== */
  document.addEventListener("change", function (e) {
    var s = e.target.closest("[data-autosubmit]");
    if (s && s.form) { if (s.form.requestSubmit) s.form.requestSubmit(); else s.form.submit(); }
  });
  /* Cerrar el panel de filtros al hacer clic fuera */
  document.addEventListener("click", function (e) {
    $$("[data-facets-panel][open]").forEach(function (p) { if (!p.contains(e.target)) p.removeAttribute("open"); });
  });
  /* Quitar campos vacíos del precio para URLs limpias */
  document.addEventListener("submit", function (e) {
    var f = e.target.closest("[data-facets]");
    if (!f) return;
    $$('input[type="number"]', f).forEach(function (i) { if (i.value === "") i.disabled = true; });
  });

  /* Acceso: mostrar recuperar contraseña */
  function toggleRecover(show) {
    var a = $("[data-login-view]"), b = $("[data-recover-view]");
    if (!a || !b) return;
    a.hidden = show; b.hidden = !show;
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-toggle-recover]");
    if (t) { e.preventDefault(); toggleRecover(!!$("[data-login-view]") && !$("[data-login-view]").hidden); return; }
    var ed = e.target.closest("[data-addr-edit]");
    if (ed) {
      var box = document.getElementById("EditAddress-" + ed.getAttribute("data-addr-edit"));
      if (box) { box.hidden = !box.hidden; ed.setAttribute("aria-expanded", String(!box.hidden)); }
      return;
    }
    var cf = e.target.closest("[data-confirm-message]");
    if (cf && !window.confirm(cf.getAttribute("data-confirm-message"))) e.preventDefault();
  });
  if (location.hash === "#recover" || $("[data-recover-success]")) toggleRecover(true);

  /* Provincias según el país (opciones con data-provinces de Shopify) */
  function initProvinces(scope) {
    $$("[data-country-select]", scope).forEach(function (sel) {
      if (sel.dataset.ready) return;
      sel.dataset.ready = "1";
      var prov = document.getElementById(sel.getAttribute("data-province-target"));
      var wrap = $('[data-province-wrap="' + sel.getAttribute("data-province-target") + '"]');
      var def = sel.getAttribute("data-default");
      if (def) {
        for (var i = 0; i < sel.options.length; i++) if (sel.options[i].value === def || sel.options[i].text === def) { sel.selectedIndex = i; break; }
      }
      function fill() {
        if (!prov) return;
        var opt = sel.options[sel.selectedIndex];
        var list = [];
        try { list = JSON.parse((opt && opt.getAttribute("data-provinces")) || "[]"); } catch (err) {}
        prov.innerHTML = list.map(function (p) { return '<option value="' + p[0].replace(/"/g, "&quot;") + '">' + p[1] + "</option>"; }).join("");
        var pd = prov.getAttribute("data-default");
        if (pd) prov.value = pd;
        if (wrap) wrap.hidden = list.length === 0;
      }
      sel.addEventListener("change", function () { prov && prov.removeAttribute("data-default"); fill(); });
      fill();
    });
  }

  /* Formulario de país/idioma (custom element mínimo, el <select> ya hace submit) */
  if (window.customElements && !customElements.get("localization-form")) {
    customElements.define("localization-form", class extends HTMLElement {});
  }

  /* =====================================================================
     ARRANQUE + EDITOR DE TEMAS
     ===================================================================== */
  function initScope(scope) {
    scope = scope || document;
    initReveal(scope);
    initHero(scope);
    initRails(scope);
    initGallery(scope);
    initVariants(scope);
    initRecommendations(scope);
    initProvinces(scope);
    kick();
  }
  initScope(document);

  document.addEventListener("shopify:section:load", function (e) {
    initScope(e.target);
    if (designMode) $$(".hero", e.target).forEach(function (h) { h.classList.add("is-in"); });
  });
  document.addEventListener("shopify:block:select", function (e) {
    var rail = e.target.closest && e.target.closest("[data-rail]");
    if (rail) rail.scrollTo({ left: e.target.offsetLeft - 20, behavior: "smooth" });
    if (e.target.tagName === "DETAILS") e.target.open = true;
  });
  document.addEventListener("shopify:section:select", function (e) {
    if (e.target.querySelector("[data-cart-drawer]")) openDialog(drawer());
  });

  /* Página de carrito: el contador también se mantiene en el header */
  window.CamelTheme.addToCart = addToCart;
  window.CamelTheme.formatMoney = formatMoney;
})();
