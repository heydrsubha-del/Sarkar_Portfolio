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

  function renderCertificates() {
    var grid = document.getElementById("certs-grid");
    if (!grid) return;
    (window.PORTFOLIO_CERTIFICATES || []).forEach(function (c) {
      var preview = c.image
        ? h("div", { class: "cert-card__preview" }, [h("img", { src: c.image, alt: "Certificate: " + c.title, loading: "lazy" })])
        : h("div", { class: "cert-card__preview" }, [h("div", {}, [P.icon("award"), h("span", { text: "Certificate preview to be added" })])]);

      var meta = h("dl", { class: "meta" });
      [["Issued by", c.issuer], ["Issued", c.date], ["Credential ID", c.credentialId]].forEach(function (r) {
        if (r[1]) meta.appendChild(h("div", {}, [h("dt", { text: r[0] + ": " }), h("dd", { text: r[1] })]));
      });

      var kids = [preview, h("h3", { text: c.title })];
      if (meta.children.length) kids.push(meta);
      if (c.url) kids.push(P.ext(c.url, "project-link", "Verify credential", "external"));
      grid.appendChild(h("article", { class: "cert-card", "data-reveal": true }, kids));
    });
  }

  /** Show the profile photo if the file exists; otherwise keep the initials placeholder. */
  function initPhotos() {
    document.querySelectorAll("img[data-photo]").forEach(function (img) {
      function hide() { img.remove(); }
      img.addEventListener("error", hide);
      if (img.complete && img.naturalWidth === 0) hide();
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
    renderCertificates();
    P.initProjects();
    initPhotos();
    P.reveal(document);
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
