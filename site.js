/* UR Pro website. No trackers, no outside requests. */

// >>> After you upload the installer, paste its full link between the quotes. <<<
// Example: "https://github.com/yourname/urpro/releases/download/v0.1.0/UR-Pro-Setup.exe"
var DOWNLOAD_URL = "https://github.com/ALBARAA-OR-SAY-JR/urpro-site/releases/latest/download/UR-Pro-Setup.exe";

(function () {
  "use strict";

  // ---- Download buttons ------------------------------------------------------
  function setupDownload() {
    var buttons = document.querySelectorAll("[data-download]");
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      if (DOWNLOAD_URL) {
        b.setAttribute("href", DOWNLOAD_URL);
        b.setAttribute("download", "UR-Pro-Setup.exe");
        b.removeAttribute("data-scroll");
        b.removeAttribute("aria-disabled");
      } else if (b.closest("#download")) {
        // The button inside the download section: say clearly it is not ready.
        b.setAttribute("aria-disabled", "true");
        b.removeAttribute("href");
        b.removeAttribute("data-scroll");
        b.textContent = "Download link coming soon";
      }
      // Other buttons (top of the home page) keep pointing at the download section.
    }
  }

  // ---- Open a help answer when its link is used --------------------------------
  function openTarget(id, doScroll) {
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    if (el.tagName === "DETAILS") el.open = true;
    if (doScroll !== false) {
      try { el.scrollIntoView({ block: "start" }); } catch (e) { el.scrollIntoView(); }
    }
  }

  // ---- Help search ---------------------------------------------------------------
  function setupSearch() {
    var q = document.getElementById("q");
    var list = document.getElementById("list");
    if (!q || !list) return;
    var none = document.getElementById("none");
    var items = list.querySelectorAll("[data-group-item]");
    var titles = list.querySelectorAll("[data-group]");
    var text = [];
    for (var i = 0; i < items.length; i++) text.push(items[i].textContent.toLowerCase());

    function run() {
      var words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      var shown = 0;
      var groupHas = {};
      var current = null;
      // Walk children in order so each group title knows its own items.
      var kids = list.children;
      for (var k = 0; k < kids.length; k++) {
        var node = kids[k];
        if (node.hasAttribute("data-group")) { current = node; groupHas[k] = 0; node._k = k; }
        else if (node.hasAttribute("data-group-item")) {
          var idx = Array.prototype.indexOf.call(items, node);
          var ok = true;
          for (var w = 0; w < words.length; w++) { if (text[idx].indexOf(words[w]) === -1) { ok = false; break; } }
          node.hidden = !ok;
          if (ok) { shown++; if (current) groupHas[current._k]++; }
        }
      }
      for (var t = 0; t < titles.length; t++) titles[t].hidden = words.length > 0 && !groupHas[titles[t]._k];
      if (none) none.hidden = shown !== 0;
      var nf = document.getElementById("not-here");
      if (nf) nf.hidden = false;
    }
    q.addEventListener("input", run);
    run();
  }

  setupDownload();
  setupSearch();

  window.URSite = { openTarget: openTarget, run: function () { setupDownload(); setupSearch(); } };

  // On the real multi-page site the address can point straight at an answer (help.html#ai).
  if (!document.body.hasAttribute("data-preview")) {
    var go = function () { openTarget(decodeURIComponent((location.hash || "").slice(1))); };
    if (location.hash) setTimeout(go, 50);
    window.addEventListener("hashchange", go);
  }
})();
