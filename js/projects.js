/* Renders project cards (home page) and the detail view (project.html?id=...). */
(function () {
  "use strict";
  var P = window.Portfolio;
  var h = P.h;
  var DATA = window.PORTFOLIO_PROJECTS || [];

  function tags(list) {
    return h("ul", { class: "tags", "aria-label": "Technologies" }, list.map(function (t) { return h("li", { class: "tag", text: t }); }));
  }

  function detailHref(p) { return "project.html?id=" + encodeURIComponent(p.id); }

  function artFor(p) {
    if (!(P.art && P.art[p.id])) return P.icon(p.icon || "code");
    var wrap = h("div", { class: "project-art" });
    wrap.innerHTML = P.art[p.id]; // trusted, static markup from js/art.js
    return wrap;
  }

  function card(p) {
    var flagship = !!p.flagship;
    var mark = h("div", { class: "project-mark" + (p.image ? " project-mark--logo" : ""), "aria-hidden": "true" }, [
      p.image ? h("img", { src: p.image, alt: "", width: "96", height: "96", loading: "lazy" }) : artFor(p)
    ]);
    var titles = h("div", { class: "project-titles" }, [
      h("p", { class: "cat", text: p.category }),
      h("h3", { text: p.name }),
      flagship ? h("span", { class: "badge", text: "Flagship project" }) : null,
      p.status ? h("p", { class: "status" }, [h("span", { text: p.status })]) : null
    ]);
    var actions = h("div", { class: "project-actions" }, [
      h("a", { class: "project-link project-link--main", href: detailHref(p), "aria-label": "View details: " + p.name }, [h("span", { text: "View details" }), P.icon("arrow")])
    ]);
    if (p.demo) actions.appendChild(P.ext(p.demo, "project-link", "Live app", "external"));
    if (p.repo) actions.appendChild(P.ext(p.repo, "project-link project-link--ghost", "GitHub", "github"));

    var body = [h("div", { class: "project-head" }, [mark, titles]), h("p", { class: "project-summary", text: p.summary }), tags(p.tags)];
    if (flagship && p.features.length) {
      body.push(h("ul", { class: "mini-features" }, p.features.slice(0, 6).map(function (f) { return h("li", { text: f }); })));
    }
    body.push(actions);

    return h("article", { class: "project-card" + (flagship ? " project-card--flagship" : ""), "data-reveal": true }, [
      h("div", { class: "project-content" }, body)
    ]);
  }

  function renderList(container) {
    var flagship = DATA.filter(function (p) { return p.flagship; });
    var others = DATA.filter(function (p) { return !p.flagship; });
    flagship.forEach(function (p) { container.appendChild(card(p)); });
    if (others.length) container.appendChild(h("div", { class: "projects-grid" }, others.map(card)));
    P.reveal(container);
  }

  function block(title, content) {
    return h("section", { class: "detail-block", "data-reveal": true }, [h("h2", { text: title }), content]);
  }

  /* ---- Lightbox for screenshots (native <dialog>) ---- */
  var lightbox = null;
  function openLightbox(src, alt) {
    if (!lightbox) {
      var img = h("img", { alt: "" });
      var close = h("button", { class: "lightbox__close", type: "button", "aria-label": "Close image" }, [P.icon("close")]);
      lightbox = h("dialog", { class: "lightbox", "aria-label": "Screenshot preview" }, [close, img]);
      close.addEventListener("click", function () { lightbox.close(); });
      lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.close(); });
      document.body.appendChild(lightbox);
    }
    var im = lightbox.querySelector("img");
    im.src = src; im.alt = alt;
    if (lightbox.showModal) lightbox.showModal(); else window.open(src, "_blank", "noopener");
  }

  function gallery(p) {
    var items = p.screenshots.length
      ? p.screenshots.map(function (s) {
          var alt = s.alt || p.name + " screenshot";
          var btn = h("button", { class: "shot", type: "button", "aria-label": "Enlarge: " + alt }, [h("img", { src: s.src, alt: alt, loading: "lazy" })]);
          btn.addEventListener("click", function () { openLightbox(s.src, alt); });
          return btn;
        })
      : [1].map(function () {
          return h("div", { class: "shot shot--placeholder shot--wide" }, [h("div", {}, [
            P.icon("image"),
            h("span", { text: "Screenshots coming soon" }),
            h("br"),
            h("small", { text: "Add real images to assets/images/projects/" + p.id + "/" })
          ])]);
        });
    return h("div", { class: "gallery" }, items);
  }

  function markFor(p, size) {
    return h("div", { class: "project-mark project-mark--" + size + (p.image ? " project-mark--logo" : ""), "aria-hidden": "true" }, [
      p.image ? h("img", { src: p.image, alt: "", width: "112", height: "112" }) : artFor(p)
    ]);
  }

  function glance(p) {
    var rows = [h("div", {}, [h("dt", { text: "Category" }), h("dd", { text: p.category })])];
    if (p.status) rows.push(h("div", {}, [h("dt", { text: "Status" }), h("dd", {}, [h("span", { class: "status" }, [h("span", { text: p.status })])])]));
    if (p.repo) rows.push(h("div", {}, [h("dt", { text: "Source" }), h("dd", {}, [P.ext(p.repo, "inline-link", "GitHub repository", "external")])]));
    if (p.demo) rows.push(h("div", {}, [h("dt", { text: "Live" }), h("dd", {}, [P.ext(p.demo, "inline-link", "Open live app", "external")])]));
    var kids = [h("h2", { text: "At a glance" }), h("dl", { class: "glance__list" }, rows)];
    if (p.stack.length) kids.push(h("div", { class: "glance__stack" }, [h("h3", { text: "Stack" }), tags(p.stack)]));
    return h("aside", { class: "glance", "aria-label": "Project summary" }, kids);
  }

  function projectNav(p) {
    var i = DATA.indexOf(p), n = DATA.length;
    if (n < 2) return null;
    function link(o, label, cls) {
      return h("a", { class: "proj-nav__link " + cls, href: detailHref(o) }, [
        h("span", { class: "proj-nav__label", text: label }),
        h("span", { class: "proj-nav__name", text: o.name }),
        P.icon(cls === "is-prev" ? "back" : "arrow")
      ]);
    }
    var kids = [link(DATA[(i - 1 + n) % n], "Previous project", "is-prev")];
    if (n > 2) kids.push(link(DATA[(i + 1) % n], "Next project", "is-next"));
    else kids.push(h("span"));
    return h("nav", { class: "proj-nav", "aria-label": "More projects", "data-reveal": true }, kids);
  }

  function renderDetail() {
    var id = new URLSearchParams(window.location.search).get("id");
    var p = DATA.filter(function (x) { return x.id === id; })[0];
    var main = document.getElementById("detail-main");

    if (!p) {
      document.title = "Project not found | Subhajit Sarkar";
      main.replaceChildren(h("div", { class: "container empty-state" }, [
        h("h1", { text: "Project not found" }),
        h("p", { class: "muted", text: "That project does not exist." }),
        h("p", {}, [h("a", { class: "btn btn--grad", href: "index.html#projects", text: "Back to projects" })])
      ]));
      return;
    }

    document.title = p.name + " | Subhajit Sarkar";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", p.summary);

    var actions = h("div", { class: "project-actions" });
    if (p.demo) actions.appendChild(P.ext(p.demo, "btn btn--grad", "Launch live app", "external"));
    if (p.repo) actions.appendChild(P.ext(p.repo, p.demo ? "btn btn--ghost" : "btn btn--grad", "View on GitHub", "github"));
    actions.appendChild(P.ext(P.LINKEDIN, "btn btn--ghost", "Connect on LinkedIn", "linkedin"));

    var hero = h("header", { class: "detail-hero" }, [h("div", { class: "container" }, [
      h("a", { class: "back-link", href: "index.html#projects" }, [P.icon("back"), h("span", { text: "All projects" })]),
      h("div", { class: "detail-title" }, [
        markFor(p, "xl"),
        h("div", { class: "detail-title__text" }, [
          h("p", { class: "section__eyebrow", text: p.category }),
          h("h1", { class: "gradient-text", text: p.name }),
          p.status ? h("p", { class: "status" }, [h("span", { text: p.status })]) : null
        ])
      ]),
      h("p", { class: "lead", text: p.summary }),
      actions
    ])]);

    var blocks = [];
    if (p.overview) blocks.push(block("Overview", h("p", { class: "lead-text", text: p.overview })));
    blocks.push(block("Screenshots", gallery(p)));
    if (p.problem || p.solution) {
      var ps = [];
      if (p.problem) ps.push(h("div", { class: "ps-card" }, [h("h3", { text: "Problem" }), h("p", { text: p.problem })]));
      if (p.solution) ps.push(h("div", { class: "ps-card ps-card--accent" }, [h("h3", { text: "Solution" }), h("p", { text: p.solution })]));
      blocks.push(block("Problem & solution", h("div", { class: "ps-grid" }, ps)));
    }
    if (p.architecture.length) {
      var arch = h("div", { class: "arch" }, p.architecture.map(function (a) {
        return h("div", { class: "arch-item" }, [h("h3", { text: a.title }), h("p", { text: a.text })]);
      }));
      arch.style.setProperty("--cols", String(p.architecture.length));
      blocks.push(block("Architecture", arch));
    }
    if (p.workflow.length) blocks.push(block("Voice interaction workflow", h("ol", { class: "steps" }, p.workflow.map(function (x) { return h("li", { text: x }); }))));
    if (p.features.length) blocks.push(block("Key features", h("ul", { class: "feature-list" }, p.features.map(function (f) { return h("li", { text: f }); }))));
    if (p.objectives.length) blocks.push(block("Development objectives", h("ul", { class: "feature-list" }, p.objectives.map(function (x) { return h("li", { text: x }); }))));
    if (p.note) blocks.push(h("p", { class: "note", "data-reveal": true, text: p.note }));
    var nav = projectNav(p);
    if (nav) blocks.push(nav);

    main.replaceChildren(hero, h("div", { class: "container detail-layout" }, [h("div", { class: "detail-main" }, blocks), glance(p)]));
    P.reveal(main);
  }

  P.initProjects = function () {
    var list = document.getElementById("projects-list");
    if (list) renderList(list);
    if (document.getElementById("detail-main")) renderDetail();
  };
})();
