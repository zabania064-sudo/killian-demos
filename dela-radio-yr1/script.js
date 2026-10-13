/* ============================================================
   Café Restaurant de la Radio — améliorations d'interface
   ------------------------------------------------------------
   Amélioration PROGRESSIVE uniquement : tout le contenu est
   déjà dans index.html, la page est complète sans ce script.
   Effets (4 max) :
     1. Apparition des sections au défilement
     2. Onglets animés de la carte (accessibles au clavier)
     3. Léger parallaxe sur le fond du hero (transform seul)
     4. États survol/appui (CSS, styles.css)
   Pas de frameworks, pas de fetch(), pas de dépendances.
   ============================================================ */
"use strict";

(function () {
  var cfg = window.SITE_CONFIG || {};
  var docEl = document.documentElement;

  /* Sans cette classe, .reveal reste visible (CSS) : le contenu
     n'est jamais caché si le JS ne s'exécute pas. */
  docEl.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Apparition au défilement ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    /* Sans IntersectionObserver ou mouvement réduit : état final. */
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- 2. Onglets de la carte ---------- */
  var tabBtns = Array.prototype.slice.call(
    document.querySelectorAll('.tabs [role="tab"]')
  );
  var panels = Array.prototype.slice.call(
    document.querySelectorAll('.tab-panel[role="tabpanel"]')
  );

  function selectTab(btn, focusPanel) {
    tabBtns.forEach(function (b) { b.setAttribute("aria-selected", "false"); });
    panels.forEach(function (p) { p.classList.remove("is-active"); });
    btn.setAttribute("aria-selected", "true");
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (panel) {
      panel.classList.add("is-active");
      if (focusPanel) { panel.focus({ preventScroll: true }); }
    }
  }

  tabBtns.forEach(function (btn, i) {
    btn.addEventListener("click", function () { selectTab(btn, false); });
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
        selectTab(next, false);
        next.focus();
      }
    });
  });

  /* ---------- 3. Parallaxe subtile du hero ---------- */
  var parallaxEl = document.querySelector("[data-parallax]");
  if (parallaxEl && !reduceMotion) {
    var ticking = false;
    var hero = document.querySelector(".hero");

    function update() {
      ticking = false;
      var rect = hero.getBoundingClientRect();
      /* Le fond bouge à 18 % de la vitesse de défilement, seulement
         tant que le hero est visible. */
      if (rect.bottom > 0) {
        var offset = Math.min(0, rect.top) * -0.18;
        parallaxEl.style.transform = "translateY(" + offset.toFixed(1) + "px)";
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  }

  /* ---------- 4. Année du pied de page (si présente) ---------- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
