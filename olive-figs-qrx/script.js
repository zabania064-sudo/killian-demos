/* ============================================================
   Olive & Figs demo (script.js)
   Enhancement only: all content is in index.html and readable
   with JS off. This adds scroll reveals, nav links, and active
   section highlighting. Vanilla JS, no frameworks, no fetch().
   ============================================================ */
(function () {
  "use strict";

  /* Gate animation-only styles behind a class, so content is
     fully visible when JS is disabled or fails to load. */
  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- header nav links ---------- */
  var navTargets = [
    { href: "#about", label: "About" },
    { href: "#favorites", label: "Guest favorites" },
    { href: "#visit", label: "Find us" }
  ];
  var navBox = document.getElementById("header-links");
  if (navBox) {
    navTargets.forEach(function (t) {
      var a = document.createElement("a");
      a.href = t.href;
      a.textContent = t.label;
      navBox.appendChild(a);
    });
  }

  /* ---------- scroll reveal (IntersectionObserver) ---------- */
  var targets = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach(function (t) { t.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ---------- active nav highlight ---------- */
  if (navBox && "IntersectionObserver" in window) {
    var links = navBox.querySelectorAll("a");
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var link = map[e.target.id];
        if (link && e.isIntersecting) {
          links.forEach(function (l) { l.removeAttribute("aria-current"); });
          link.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["about", "favorites", "visit"].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) secIO.observe(s);
    });
  }
})();
