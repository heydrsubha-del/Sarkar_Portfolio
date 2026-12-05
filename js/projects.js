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
      h("a", { class: "project-link", href: detailHref(p), "aria-label": "View details: " + p.name }, [h("span", { text: "View details" }), P.icon("arrow")])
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

  function gallery(p) {
    var items = p.screenshots.length
      ? p.screenshots.map(function (s) {
          return h("figure", { class: "shot" }, [h("img", { src: s.src, alt: s.alt || p.name + " screenshot", loading: "lazy" })]);
        })
      : [1, 2, 3].map(function () {
          return h("div", { class: "shot shot--placeholder" }, [h("div", {}, [
            P.icon("image"),
            h("span", { text: "Screenshot placeholder" }),
            h("br"),
            h("small", { text: "Add real images to assets/images/projects/" + p.id + "/" })
          ])]);
        });
    return h("div", { class: "gallery" }, items);
  }

  function renderDetail(container) {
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
      h("p", { class: "section__eyebrow", text: p.category }),
      h("h1", { class: "gradient-text", text: p.name }),
      p.status ? h("p", { class: "status" }, [h("span", { text: p.status })]) : null,
      h("p", { class: "lead", text: p.summary }),
      p.tags.length ? tags(p.tags) : null,
      h("div", { style: "margin-top:24px" }, [actions])
    ])]);

    var blocks = [];
    if (p.overview) blocks.push(block("Overview", h("p", { text: p.overview })));
    if (p.problem) blocks.push(block("Problem statement", h("p", { text: p.problem })));
    if (p.solution) blocks.push(block("Solution", h("p", { text: p.solution })));
    if (p.architecture.length) blocks.push(block("Architecture", h("div", { class: "arch" }, p.architecture.map(function (a) {
      return h("div", { class: "arch-item" }, [h("h3", { text: a.title }), h("p", { text: a.text })]);
    }))));
    if (p.stack.length) blocks.push(block("Technology stack", tags(p.stack)));
    if (p.features.length) blocks.push(block("Key features", h("ul", { class: "feature-list" }, p.features.map(function (f) { return h("li", { text: f }); }))));
    if (p.workflow.length) blocks.push(block("Voice interaction workflow", h("ol", { class: "steps" }, p.workflow.map(function (s) { return h("li", { text: s }); }))));
    if (p.objectives.length) blocks.push(block("Development objectives", h("ul", { class: "feature-list" }, p.objectives.map(function (s) { return h("li", { text: s }); }))));
    blocks.push(block("Screenshots", gallery(p)));
    if (p.note) blocks.push(h("p", { class: "note", "data-reveal": true, text: p.note }));

    var others = DATA.filter(function (x) { return x.id !== p.id; });
    blocks.push(block("More projects", h("div", { class: "project-actions" }, others.map(function (o) {
      return h("a", { class: "project-link", href: detailHref(o) }, [h("span", { text: o.name }), P.icon("arrow")]);
    }))));

    main.replaceChildren(hero, h("div", { class: "container detail" }, blocks));
    P.reveal(main);
  }

  P.initProjects = function () {
    var list = document.getElementById("projects-list");
    if (list) renderList(list);
    if (document.getElementById("detail-main")) renderDetail();
  };
})();
