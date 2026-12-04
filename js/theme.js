/* Dark/light theme toggle + optional gradient accent picker (original Code-Zero gradients). */
(function () {
  "use strict";
  var P = window.Portfolio;
  var root = document.documentElement;
  var THEME_KEY = "portfolio-theme";
  var ACCENT_KEY = "portfolio-accent";
  var PAIRS = [
    ["#667eea", "#764ba2"],
    ["#f093fb", "#f5576c"],
    ["#4facfe", "#00f2fe"],
    ["#43e97b", "#38f9d7"],
    ["#fa709a", "#fee140"]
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

    document.querySelectorAll("[data-accent-cycle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = (currentIndex() + 1) % PAIRS.length;
        P.store.set(ACCENT_KEY, PAIRS[i].join(","));
        applyAccent(i);
      });
    });
  };
})();
