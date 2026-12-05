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

    // Accent: clicking jumps to the next colour instantly; otherwise it drifts slowly every 5s (CSS fades it).
    var cur = currentIndex();
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var timer = null;

    function setAccent(i, instant) {
      cur = i;
      P.store.set(ACCENT_KEY, PAIRS[i].join(","));
      if (instant) {
        root.classList.add("no-fade");
        applyAccent(i);
        setTimeout(function () { root.classList.remove("no-fade"); }, 80);
      } else applyAccent(i);
    }
    function startAuto() {
      if (calm) return;
      clearInterval(timer);
      timer = setInterval(function () {
        if (document.hidden) return;
        var n = (cur + 1) % PAIRS.length;
        setAccent(n === PAIRS.length - 1 ? 0 : n, false); // skip the neutral slate in auto mode
      }, 5000);
    }
    startAuto();

    document.querySelectorAll("[data-accent-cycle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setAccent((cur + 1) % PAIRS.length, true);
        startAuto(); // restart the 5s clock so it never changes right after a click
      });
    });
  };
})();
