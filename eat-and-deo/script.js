/* ============================================================
   Eat& concept preview — interactions
   Motion budget (Basic tier, 2 effects max):
   1. Scroll reveals (IntersectionObserver + CSS transition,
      transform/opacity only — never above-the-fold hero)
   2. Hover / press states (pure CSS in styles.css)
   Content is fully readable with JS disabled. Respects
   prefers-reduced-motion (handled in CSS).
   No fetch(), no backend. ~2KB.
   ============================================================ */
(function () {
  "use strict";

  // Flag JS availability so CSS reveals only hide content when JS runs.
  document.documentElement.classList.add("js");

  var prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function revealAll() {
    var els = document.querySelectorAll(".reveal");
    for (var i = 0; i < els.length; i++) els[i].classList.add("in-view");
  }

  // Reduced motion or no IntersectionObserver: show final states, skip animation.
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealAll();
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
  );

  var els = document.querySelectorAll(".reveal");
  for (var i = 0; i < els.length; i++) observer.observe(els[i]);
})();
