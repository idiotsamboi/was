// Progressive enhancement only: the site reads fine with JavaScript off.
(function () {
  "use strict";
  var cfg = window.WAS_SITE || {};
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Download buttons: point at the configured URLs; disable until releases are live.
  document.querySelectorAll("[data-dl]").forEach(function (a) {
    var key = a.getAttribute("data-dl");
    var href = (cfg.downloads || {})[key] || cfg.releasesUrl;
    if (cfg.releasesLive) {
      a.setAttribute("href", href);
      a.removeAttribute("aria-disabled");
    } else {
      a.setAttribute("href", "#download-status");
      a.setAttribute("aria-disabled", "true");
      a.setAttribute("tabindex", "-1");
    }
  });
  document.querySelectorAll("[data-status]").forEach(function (el) {
    el.hidden = !!cfg.releasesLive;
  });
  document.querySelectorAll("[data-repo]").forEach(function (a) { a.setAttribute("href", cfg.repoUrl || "#"); });

  // Header shadow and mobile menu.
  var header = document.querySelector(".site-header");
  var onScroll = function () { if (header) header.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Scroll reveals.
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }


  // Theme toggle: injected here so every page gets it; sets data-theme and remembers the choice.
  var nav = document.querySelector(".nav");
  if (nav && !nav.querySelector(".theme-toggle")) {
    var btn = document.createElement("button");
    btn.className = "theme-toggle";
    btn.type = "button";
    btn.setAttribute("aria-label", "Switch between light and dark theme");
    var paint = function () {
      var root = document.documentElement;
      var dark = root.getAttribute("data-theme") === "dark" ||
        (!root.getAttribute("data-theme") && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
      btn.innerHTML = dark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
      btn.setAttribute("title", dark ? "Switch to light theme" : "Switch to dark theme");
      return dark;
    };
    btn.addEventListener("click", function () {
      var next = paint() ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("was-theme", next); } catch (e) {}
      paint();
    });
    // Group theme toggle and mobile menu button at the right of the header.
    var actions = document.createElement("div");
    actions.className = "nav-actions";
    var menu = nav.querySelector(".nav-toggle");
    actions.appendChild(btn);
    if (menu) actions.appendChild(menu);
    nav.appendChild(actions);
    paint();
  }


  // Copy-to-clipboard for command blocks: <button data-copy="<id of <code>>" data-copy-status="<id>">.
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var src = document.getElementById(btn.getAttribute("data-copy"));
      var status = document.getElementById(btn.getAttribute("data-copy-status"));
      if (!src) return;
      var text = src.textContent.replace(/\s+$/, "");
      var say = function (msg, ok) { if (status) { status.textContent = msg; status.className = ok ? "copy-ok" : "copy-err"; } };
      var fallback = function () {
        var range = document.createRange();
        range.selectNodeContents(src);
        var sel = window.getSelection();
        sel.removeAllRanges(); sel.addRange(range);
        try { var ok = document.execCommand("copy"); say(ok ? "Copied to clipboard." : "Select the text and press Ctrl+C.", ok); }
        catch (e) { say("Select the text and press Ctrl+C.", false); }
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { say("Copied. Paste it into your terminal.", true); }, fallback);
      } else {
        fallback();
      }
    });
  });

  // Footer year.
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
