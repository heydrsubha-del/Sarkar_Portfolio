/* Navigation: mobile drawer (accessible), scrolled state, active-section indicator. */
(function () {
  "use strict";
  var P = window.Portfolio;

  P.initNavigation = function () {
    var nav = document.getElementById("nav");
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("primary-nav");
    if (!nav || !toggle || !menu) return;

    var MOBILE = window.matchMedia("(max-width: 900px)");

    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.replaceChildren(P.icon(open ? "close" : "menu"));
    }
    function isOpen() { return menu.classList.contains("is-open"); }

    toggle.addEventListener("click", function () { setOpen(!isOpen()); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });

    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") { setOpen(false); toggle.focus(); return; }
      if (e.key === "Tab") { // keep focus inside the header while the drawer is open
        var f = Array.prototype.filter.call(nav.querySelectorAll("a[href], button"), function (el) { return el.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // Outside click closes the drawer. composedPath() is read at dispatch time, so it still works after the
    // toggle swaps its own icon (the clicked <svg> is detached by then and nav.contains(target) would be false).
    document.addEventListener("click", function (e) {
      var path = e.composedPath ? e.composedPath() : [];
      if (isOpen() && path.indexOf(nav) === -1) setOpen(false);
    });
    (MOBILE.addEventListener ? MOBILE.addEventListener.bind(MOBILE, "change") : MOBILE.addListener.bind(MOBILE))(function () { if (!MOBILE.matches) setOpen(false); });

    // Scrolled state
    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    nav.appendChild(bar);
    function onScroll() {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Active section (home page only)
    var sections = document.querySelectorAll("main section[id]");
    var links = menu.querySelectorAll('a[href*="#"]');
    if (!sections.length || !("IntersectionObserver" in window)) return;

    function setActive(id) {
      links.forEach(function (a) {
        var on = id && a.getAttribute("href").split("#")[1] === id;
        a.classList.toggle("is-active", !!on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  };
})();
