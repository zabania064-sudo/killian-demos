/* ============================================================================
   Café Métis — améliorations progressives (motion + interactions)
   ----------------------------------------------------------------------------
   Le contenu est ENTIER dans index.html et lisible sans JS.
   Ce script n'ajoute que du mouvement : révélations au défilement,
   onglets du menu, flèches de la galerie. Sans JS, tout reste visible.
   Pas de framework, pas de fetch(), pas de lib externe.
   ============================================================================ */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1) Révélations au défilement ---------- */
  var revealEls = doc.querySelectorAll("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    doc.classList.remove("js-reveal-ready");
  } else {
    doc.classList.add("js-reveal-ready");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 2) Onglets animés de la carte ---------- */
  var tabsRoot = document.querySelector("[data-tabs]");
  if (tabsRoot) {
    var tabBtns = Array.prototype.slice.call(
      tabsRoot.querySelectorAll('[role="tab"]')
    );
    var panels = Array.prototype.slice.call(
      tabsRoot.querySelectorAll('[role="tabpanel"]')
    );

    function activateTab(btn, focusPanel) {
      tabBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
        b.tabIndex = active ? 0 : -1;
      });
      panels.forEach(function (p) {
        var open = p.id === btn.getAttribute("aria-controls");
        p.classList.toggle("is-open", open);
        if (open && focusPanel) { p.setAttribute("tabindex", "-1"); }
      });
    }

    tabBtns.forEach(function (btn, i) {
      btn.addEventListener("click", function () { activateTab(btn, false); });
      btn.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          next = tabBtns[(i + 1) % tabBtns.length];
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          next = tabBtns[(i - 1 + tabBtns.length) % tabBtns.length];
        } else if (e.key === "Home") {
          next = tabBtns[0];
        } else if (e.key === "End") {
          next = tabBtns[tabBtns.length - 1];
        }
        if (next) {
          e.preventDefault();
          next.focus();
          activateTab(next, false);
        }
      });
    });

    // État initial : le premier onglet actif (même marquage qu'en HTML).
    activateTab(tabBtns[0], false);
  }

  /* ---------- 3) Galerie défilante : flèches ---------- */
  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var track = gallery.querySelector(".gallery-track");
    var prev = gallery.querySelector("[data-gallery-prev]");
    var next = gallery.querySelector("[data-gallery-next]");
    if (!track || !prev || !next) { return; }

    function step() {
      var slide = track.querySelector(".gallery-slide");
      return slide ? slide.getBoundingClientRect().width + 16 : 320;
    }
    function scrollBy(dir) {
      track.scrollBy({
        left: dir * step(),
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }
    prev.addEventListener("click", function () { scrollBy(-1); });
    next.addEventListener("click", function () { scrollBy(1); });

    function updateButtons() {
      var max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
      prev.style.opacity = prev.disabled ? ".35" : "1";
      next.style.opacity = next.disabled ? ".35" : "1";
    }
    track.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    updateButtons();
  });
})();
