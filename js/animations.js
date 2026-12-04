/* Scroll-reveal for [data-reveal] elements. Honors prefers-reduced-motion. */
(function () {
  "use strict";
  var P = window.Portfolio;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io = null;

  if ("IntersectionObserver" in window && !reduce) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-visible");
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
  }

  /** Reveal every [data-reveal] element inside root (call again after rendering new content). */
  P.reveal = function (root) {
    var els = (root || document).querySelectorAll("[data-reveal]:not(.is-visible)");
    els.forEach(function (el, i) {
      el.style.setProperty("--reveal-delay", (i % 4) * 90 + "ms");
      if (io) io.observe(el); else el.classList.add("is-visible");
    });
  };
})();
