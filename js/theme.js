/* Dark/light theme toggle + optional gradient accent picker (original Code-Zero gradients). */
(function () {
  "use strict";
  var P = window.Portfolio;
  var root = document.documentElement;
  var THEME_KEY = "portfolio-theme";
  var ACCENT_KEY = "portfolio-accent";
  var PAIRS = [
    ["#5e6ad2", "#7c5cdb"],
    ["#2563eb", "#4f46e5"],
    ["#0f766e", "#0e7490"],
    ["#be185d", "#9333ea"],
    ["#475569", "#64748b"]
  ];

  function currentIndex() {
    var s = (P.store.get(ACCENT_KEY) || "").split(",");
    for (var i = 0; i < PAIRS.length; i++) if (PAIRS[i][0] === s[0] && PAIRS[i][1] === s[1]) return i;
    return 0;
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      var next = theme === "dark" ? "light" : "dark";
      btn.setAttribute("aria-label", "Switch to " + next + " theme");
      btn.setAttribute("title", "Switch to " + next + " theme");
      btn.setAttribute("aria-pressed", String(theme === "dark"));
    });
  }

  function applyAccent(i) {
    root.style.setProperty("--g1", PAIRS[i][0]);
    root.style.setProperty("--g2", PAIRS[i][1]);
    document.querySelectorAll("[data-accent-cycle]").forEach(function (btn) {
      btn.setAttribute("aria-label", "Change accent colour (" + (i + 1) + " of " + PAIRS.length + ")");
      btn.setAttribute("title", "Change accent colour");
    });
  }

  P.initTheme = function () {
    applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");
    applyAccent(currentIndex());

    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        P.store.set(THEME_KEY, next);
        if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return applyTheme(next);
        var box = btn.getBoundingClientRect();
        root.style.setProperty("--tx", box.left + box.width / 2 + "px");
        root.style.setProperty("--ty", box.top + box.height / 2 + "px");
        document.startViewTransition(function () { applyTheme(next); });
      });
    });

    // Slow automatic colour drift every 5s (colours fade via CSS @property). Stops once the visitor picks a colour.
    var AUTO_COUNT = 4; // skips the neutral slate accent
    var autoIdx = currentIndex();
    var timer = null;
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!P.store.get(ACCENT_KEY) && !calm) {
      timer = setInterval(function () {
        if (document.hidden) return;
        autoIdx = (autoIdx + 1) % AUTO_COUNT;
        applyAccent(autoIdx);
      }, 5000);
    }

    document.querySelectorAll("[data-accent-cycle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var base = timer ? autoIdx : currentIndex();
        if (timer) { clearInterval(timer); timer = null; }
        var i = (base + 1) % PAIRS.length;
        P.store.set(ACCENT_KEY, PAIRS[i].join(","));
        applyAccent(i);
      });
    });
  };
})();
