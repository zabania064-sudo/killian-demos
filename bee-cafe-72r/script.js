/* ==========================================================================
   Bee Cafe Cebu — interactions
   Vanilla JS, no libraries. Motion budget for BASIC tier: exactly 2 effects.
     1. Scroll reveals — IntersectionObserver + CSS (transform/opacity only).
        .js is added to <html> so that without JS, content is fully visible.
     2. Hover/press states — pure CSS transitions (see styles.css).
   FORBIDDEN here: WebGL, custom cursors, scroll-hijacking, autoplay media,
   blocking loaders, anything that hides content until JS runs.
   Honors prefers-reduced-motion (handled in CSS).
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  // --- 1. Scroll reveals ----------------------------------------------------
  var revealTargets = document.querySelectorAll(
    ".section > .wrap, .hero-inner"
  );

  if ("IntersectionObserver" in window) {
    revealTargets.forEach(function (el) { el.classList.add("reveal"); });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    revealTargets.forEach(function (el) { observer.observe(el); });
  }
  // Without IntersectionObserver support: no .reveal class applied above,
  // but we already added .reveal — guard: add .is-visible to all.
  else {
    revealTargets.forEach(function (el) {
      el.classList.add("reveal", "is-visible");
    });
  }

  // --- 2. Smooth anchor scroll (CSS scroll-behavior handles modern browsers) ---
  // No JS needed; the native behavior is fine and respects reduced motion
  // via the CSS media query. Intentionally left empty.
})();
