/* Entry point: wires every module together. Scripts are plain (non-module) so the site also works from file://. */
(function () {
  "use strict";
  var P = window.Portfolio;
  var h = P.h;

  function renderSkills() {
    var grid = document.getElementById("skills-grid");
    if (!grid) return;
    var levels = window.PORTFOLIO_LEVELS || {};
    (window.PORTFOLIO_SKILLS || []).forEach(function (g) {
      var chips = g.items.map(function (it) {
        var lv = levels[it.level] || { label: "" };
        return h("li", { class: "chip chip--" + it.level, "aria-label": it.name + (lv.label ? ", " + lv.label : "") }, [it.name]);
      });
      grid.appendChild(h("article", { class: "skill-card", "data-reveal": true }, [
        h("div", { class: "skill-icon", "aria-hidden": "true" }, [P.icon(g.icon)]),
        h("h3", { text: g.title }),
        h("p", { text: g.text }),
        h("ul", { class: "chips" }, chips)
      ]));
    });

    var legend = document.getElementById("skills-legend");
    if (legend) {
      ["hands-on", "familiar", "learning"].forEach(function (k) {
        legend.appendChild(h("li", { class: "legend-item" }, [
          h("span", { class: "chip chip--" + k, text: levels[k].label }),
          h("span", { text: levels[k].hint })
        ]));
      });
    }
  }

  /** Show the profile photo if the file exists; otherwise keep the initials placeholder. */
  function initPhotos() {
    document.querySelectorAll("img[data-photo]").forEach(function (img) {
      // Local file first (assets/images/profile/profile.jpg), then the GitHub avatar, else keep the initials.
      function fail() {
        if (!img.dataset.fallback) { img.dataset.fallback = "1"; img.src = P.GITHUB + ".png?size=800"; }
        else img.remove();
      }
      img.addEventListener("error", fail);
      if (img.complete && img.naturalWidth === 0) fail();
    });
  }

  /** Cursor-following glow on cards (CSS reads --mx / --my). */
  function initSpotlight() {
    if (!window.matchMedia("(hover: hover)").matches) return;
    document.addEventListener("pointermove", function (e) {
      var c = e.target.closest && e.target.closest(".skill-card, .project-card, .cert-card, .info-card");
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px");
      c.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });
  }

  function init() {
    initSpotlight();
    P.hydrateIcons(document);
    P.initTheme();
    P.initNavigation();
    renderSkills();
    P.initProjects();
    initPhotos();
    P.reveal(document);
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
