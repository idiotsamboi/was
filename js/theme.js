// Runs in <head> before paint so the page never flashes the wrong theme.
// Choice is remembered in localStorage when available; otherwise the system setting applies.
(function () {
  try {
    var t = localStorage.getItem("was-theme");
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
  } catch (e) { /* storage blocked: system theme */ }
})();
