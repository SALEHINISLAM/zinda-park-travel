/* জিন্দা পার্ক ভ্রমণ — site script (no dependencies) */
(function () {
  "use strict";
  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Theme (light / dark, follows system until user picks) ---------- */
  var themeBtn = document.querySelector(".theme-toggle");
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#111512" : "#f6f1e7");
    if (themeBtn) themeBtn.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
  }
  applyTheme(root.getAttribute("data-theme") || "light");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      store.set("theme", next);
      applyTheme(next);
    });
  }
  if (media && media.addEventListener) {
    media.addEventListener("change", function (e) {
      if (!store.get("theme")) applyTheme(e.matches ? "dark" : "light");
    });
  }

  /* ---------- Language switch: remember choice ---------- */
  var langLink = document.querySelector(".lang-toggle");
  if (langLink) {
    langLink.addEventListener("click", function () {
      store.set("lang", langLink.getAttribute("hreflang"));
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.focus();
      }
    });
  }

  /* ---------- Swipe helper ---------- */
  function onSwipe(el, left, right) {
    var x0 = null, y0 = null;
    el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? left() : right(); }
      x0 = null;
    }, { passive: true });
  }

  /* ---------- Gallery: filters + lightbox ---------- */
  var gallery = document.querySelector(".masonry");
  if (gallery) {
    var figures = Array.prototype.slice.call(gallery.querySelectorAll("figure"));
    var chips = document.querySelectorAll(".chip");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var f = chip.getAttribute("data-filter");
        chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
        figures.forEach(function (fig) {
          fig.hidden = !(f === "all" || (fig.getAttribute("data-cat") || "").split(" ").indexOf(f) > -1);
        });
      });
    });

    var lb = document.querySelector(".lightbox");
    var lbImg = lb.querySelector(".lb-stage img");
    var lbCap = lb.querySelector(".lb-caption");
    var lbCount = lb.querySelector(".lb-count");
    var current = 0, lastFocus = null;
    function visible() { return figures.filter(function (f) { return !f.hidden; }); }
    function show(i) {
      var list = visible();
      if (!list.length) return;
      current = (i + list.length) % list.length;
      var fig = list[current], btn = fig.querySelector("button");
      lbImg.src = btn.getAttribute("data-full");
      lbImg.alt = fig.querySelector("img").alt;
      lbCap.textContent = fig.querySelector("figcaption").textContent;
      lbCount.textContent = (current + 1) + " / " + list.length;
    }
    function open(fig) {
      lastFocus = document.activeElement;
      show(visible().indexOf(fig));
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      lb.querySelector(".lb-close").focus();
    }
    function close() {
      lb.classList.remove("open");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    figures.forEach(function (fig) {
      fig.querySelector("button").addEventListener("click", function () { open(fig); });
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-stage")) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(current + 1);
      if (e.key === "ArrowLeft") show(current - 1);
    });
    onSwipe(lb.querySelector(".lb-stage"), function () { show(current + 1); }, function () { show(current - 1); });
  }

  /* ---------- Presentation deck ---------- */
  var deck = document.querySelector(".deck");
  if (deck) {
    var slides = deck.querySelectorAll(".slide");
    var counter = document.querySelector(".counter");
    var bar = document.querySelector(".progress");
    var playBtn = document.querySelector(".deck-play");
    var idx = 0, timer = null;
    var startHash = parseInt((location.hash || "").replace("#", ""), 10);
    if (startHash > 0 && startHash <= slides.length) idx = startHash - 1;

    function loadImgs(s) {
      if (!s) return;
      s.querySelectorAll("img[data-src]").forEach(function (im) { im.src = im.getAttribute("data-src"); im.removeAttribute("data-src"); });
    }
    function go(i) {
      idx = Math.max(0, Math.min(slides.length - 1, i));
      slides.forEach(function (s, n) {
        s.classList.toggle("active", n === idx);
        s.setAttribute("aria-hidden", n === idx ? "false" : "true");
      });
      loadImgs(slides[idx]); loadImgs(slides[idx + 1]);
      counter.textContent = (idx + 1) + " / " + slides.length;
      bar.style.width = ((idx + 1) / slides.length * 100) + "%";
      history.replaceState(null, "", "#" + (idx + 1));
    }
    function next() { if (idx < slides.length - 1) go(idx + 1); else if (timer) togglePlay(); }
    function prev() { go(idx - 1); }
    function togglePlay() {
      if (timer) { clearInterval(timer); timer = null; playBtn.setAttribute("aria-pressed", "false"); }
      else { timer = setInterval(next, 6000); playBtn.setAttribute("aria-pressed", "true"); }
      playBtn.querySelector(".play").style.display = timer ? "none" : "";
      playBtn.querySelector(".pause").style.display = timer ? "" : "none";
    }
    document.querySelector(".deck-next").addEventListener("click", next);
    document.querySelector(".deck-prev").addEventListener("click", prev);
    playBtn.addEventListener("click", togglePlay);
    var fsBtn = document.querySelector(".deck-fs");
    if (fsBtn) {
      if (!document.fullscreenEnabled) fsBtn.style.display = "none";
      fsBtn.addEventListener("click", function () {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen().catch(function () {});
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.target.closest && e.target.closest("button, a, input")) { if (e.key === " ") return; }
      if (["ArrowRight", "PageDown", " "].indexOf(e.key) > -1) { e.preventDefault(); next(); }
      if (["ArrowLeft", "PageUp"].indexOf(e.key) > -1) { e.preventDefault(); prev(); }
      if (e.key === "Home") go(0);
      if (e.key === "End") go(slides.length - 1);
      if (e.key === "f" || e.key === "F") { if (fsBtn) fsBtn.click(); }
    });
    deck.addEventListener("click", function (e) {
      if (e.target.closest("button, a")) return;
      var r = deck.getBoundingClientRect();
      (e.clientX - r.left) > r.width / 3 ? next() : prev();
    });
    onSwipe(deck, next, prev);
    go(idx);
  }

  /* ---------- Footer year ---------- */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
