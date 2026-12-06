(function () {
  "use strict";
  var THEME_LABELS = {
    en: ["Switch to dark mode", "Switch to light mode"],
    id: ["Beralih ke mode gelap", "Beralih ke mode terang"],
    ar: ["التبديل إلى الوضع الداكن", "التبديل إلى الوضع الفاتح"]
  };

  function applyTheme(dark) {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    try { localStorage.setItem("radova-theme", dark ? "dark" : "light"); } catch (e) {}
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      var lang = (document.documentElement.lang || "en").slice(0, 2);
      var pair = THEME_LABELS[lang] || THEME_LABELS.en;
      var label = dark ? pair[1] : pair[0];
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      var vh = btn.querySelector(".visually-hidden");
      if (vh) vh.textContent = label;
    }
  }

  function initUI() {
    var saved = null;
    try { saved = localStorage.getItem("radova-theme"); } catch (e) {}
    applyTheme(saved === "dark");

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn && !themeBtn.dataset.bound) {
      themeBtn.dataset.bound = "1";
      themeBtn.addEventListener("click", function () {
        applyTheme(document.documentElement.getAttribute("data-theme") !== "dark");
      });
    }

    var navBtn = document.querySelector(".nav-toggle");
    var menu = document.getElementById("header-menu");
    if (navBtn && menu && !navBtn.dataset.bound) {
      navBtn.dataset.bound = "1";
      navBtn.addEventListener("click", function () {
        var open = menu.classList.toggle("is-open");
        navBtn.setAttribute("aria-expanded", String(open));
        document.body.style.overflow = open ? "hidden" : "";
      });
    }

    var aboutBtn = document.getElementById("about-menu-btn");
    var aboutDrop = document.getElementById("about-dropdown");
    if (aboutBtn && aboutDrop && !aboutBtn.dataset.bound) {
      aboutBtn.dataset.bound = "1";
      aboutBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = aboutDrop.classList.toggle("is-open");
        aboutBtn.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("click", function (e) {
        if (!aboutDrop.contains(e.target) && e.target !== aboutBtn) {
          aboutDrop.classList.remove("is-open");
          aboutBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    var langBtn = document.getElementById("lang-toggle");
    var langList = document.getElementById("lang-list");
    if (langBtn && langList && !langBtn.dataset.bound) {
      langBtn.dataset.bound = "1";
      langBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = langList.hidden;
        langList.hidden = !open;
        langBtn.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("click", function (e) {
        if (!langList.hidden && !langList.contains(e.target) && e.target !== langBtn) {
          langList.hidden = true;
          langBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    var search = document.getElementById("wiki-filter");
    if (search && !search.dataset.bound) {
      search.dataset.bound = "1";
      search.addEventListener("input", function () {
        var q = search.value.trim().toLowerCase();
        var cards = document.querySelectorAll(".wiki-card");
        var shown = 0;
        cards.forEach(function (card) {
          var match = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
          card.hidden = !match;
          if (match) shown++;
        });
        var empty = document.getElementById("wiki-empty");
        if (empty) empty.classList.toggle("is-visible", shown === 0);
      });
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      var langBtn = document.getElementById("lang-toggle");
    var langList = document.getElementById("lang-list");
    if (langBtn && langList && !langBtn.dataset.bound) {
      langBtn.dataset.bound = "1";
      langBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = langList.hidden;
        langList.hidden = !open;
        langBtn.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("click", function (e) {
        if (!langList.hidden && !langList.contains(e.target) && e.target !== langBtn) {
          langList.hidden = true;
          langBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    var search = document.getElementById("wiki-filter");
      if (search) { e.preventDefault(); search.focus(); }
    }
    if (e.key === "Escape") {
      var menu = document.getElementById("header-menu");
      var navBtn = document.querySelector(".nav-toggle");
      if (menu && menu.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        if (navBtn) navBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
      var aboutDrop = document.getElementById("about-dropdown");
      var aboutBtn = document.getElementById("about-menu-btn");
      if (aboutDrop && aboutDrop.classList.contains("is-open")) {
        aboutDrop.classList.remove("is-open");
        if (aboutBtn) aboutBtn.setAttribute("aria-expanded", "false");
      }
      var langList = document.getElementById("lang-list");
      var langBtn = document.getElementById("lang-toggle");
      if (langList && !langList.hidden) {
        langList.hidden = true;
        if (langBtn) langBtn.setAttribute("aria-expanded", "false");
      }
    }
  });

  initUI();
  document.addEventListener("htmx:afterSwap", function () {
    document.body.style.overflow = "";
    initUI();
  });
})();
