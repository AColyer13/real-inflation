(function () {
  "use strict";

  var THEME_KEY = "real-inflation-theme";
  var catalog = null;
  var app = document.getElementById("app");
  var nav = document.getElementById("site-nav");
  var navToggle = document.getElementById("nav-toggle");
  var themeToggle = document.getElementById("theme-toggle");
  var mastheadSearch = document.getElementById("masthead-search");
  var mastheadQuery = document.getElementById("masthead-q");

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseHash() {
    var raw = (location.hash || "#/").replace(/^#/, "");
    if (!raw || raw === "/") return { path: "/", query: {} };
    var qIndex = raw.indexOf("?");
    var path = qIndex === -1 ? raw : raw.slice(0, qIndex);
    var search = qIndex === -1 ? "" : raw.slice(qIndex + 1);
    var query = {};
    search.split("&").forEach(function (pair) {
      if (!pair) return;
      var parts = pair.split("=");
      query[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1] || "");
    });
    if (path.charAt(0) !== "/") path = "/" + path;
    return { path: path, query: query };
  }

  function setNav(path) {
    var key = "home";
    if (path.indexOf("/overview") === 0) key = "overview";
    else if (path.indexOf("/findings") === 0 || path.indexOf("/finding/") === 0) key = "findings";
    else if (path.indexOf("/syntheses") === 0) key = "syntheses";
    else if (path.indexOf("/sources") === 0) key = "sources";
    else if (path.indexOf("/entities") === 0) key = "entities";
    else if (path.indexOf("/concepts") === 0) key = "concepts";
    else if (path.indexOf("/briefs") === 0 || path.indexOf("/brief") === 0) key = "briefs";
    else if (path.indexOf("/search") === 0) key = "search";
    else if (path.indexOf("/page/") === 0) {
      var slug = path.slice(6);
      var page = catalog.pagesBySlug[slug];
      if (page) key = page.type === "brief" || page.type === "index" || page.type === "log" ? "briefs" : page.type;
    }
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (link) {
      if (link.getAttribute("data-nav") === key) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (err) {}
  }

  function initTheme() {
    var stored = null;
    try {
      stored = localStorage.getItem(THEME_KEY);
    } catch (err) {}
    if (stored === "dark" || stored === "light") {
      applyTheme(stored);
      return;
    }
    var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(dark ? "dark" : "light");
  }

  function pageHref(slug) {
    return "#/page/" + encodeURIComponent(slug);
  }

  function findingById(id) {
    return catalog.findings.filter(function (row) {
      return String(row.id) === String(id);
    })[0];
  }

  function renderHome() {
    var home = catalog.home;
    var stats = home.stats
      .map(function (stat) {
        return (
          '<div class="stat"><span class="stat-value">' +
          escapeHtml(stat.value) +
          '</span><span class="stat-label">' +
          escapeHtml(stat.label) +
          "</span></div>"
        );
      })
      .join("");
    var cards = home.cards
      .map(function (card) {
        return (
          '<article class="card"><p class="section-label">' +
          escapeHtml(card.kicker) +
          "</p><h3><a href=\"" +
          escapeHtml(card.href) +
          '">' +
          escapeHtml(card.title) +
          "</a></h3><p>" +
          escapeHtml(card.body) +
          "</p></article>"
        );
      })
      .join("");
    return (
      '<section class="hero">' +
      "<div>" +
      '<p class="kicker">Front page</p>' +
      "<h1>What a price today is worth against the record</h1>" +
      '<p class="lede">' +
      escapeHtml(home.lede) +
      "</p>" +
      '<div class="stat-row">' +
      stats +
      "</div>" +
      "</div>" +
      '<aside class="hero-aside"><p class="section-label">In this edition</p>' +
      "<p>" +
      catalog.counts.syntheses +
      " syntheses, " +
      catalog.counts.findings +
      " ledger rows, " +
      catalog.counts.sources +
      " sources, " +
      catalog.counts.entities +
      " entities, and " +
      catalog.counts.concepts +
      " concepts.</p>" +
      '<p><a href="#/overview">Read the overview</a> · <a href="#/findings">Open the findings explorer</a></p>' +
      "<p class=\"muted\">Legacy <code>kept</code> rows remain LEGACY-UNVERIFIED until a later pass reopened the source. Dropped rows stay dropped.</p>" +
      "</aside></section>" +
      '<section><p class="section-label">The three questions</p><div class="card-grid">' +
      cards +
      "</div></section>" +
      '<section><p class="section-label">Latest sourced readings</p>' +
      home.laterHtml +
      "</section>"
    );
  }

  function renderOverview() {
    return (
      '<article class="article"><p class="kicker">Overview</p><h1>Nominal prices, real prices, and the cost of inflation</h1>' +
      catalog.overviewHtml +
      "</article>"
    );
  }

  function unique(values) {
    var seen = {};
    return values.filter(function (value) {
      var key = String(value);
      if (seen[key]) return false;
      seen[key] = true;
      return true;
    });
  }

  function renderFindings(query) {
    var status = query.status || "all";
    var question = query.question || "all";
    var q = (query.q || "").trim().toLowerCase();
    var rows = catalog.findings.filter(function (row) {
      if (status !== "all" && row.status !== status) return false;
      if (question !== "all" && String(row.question_n) !== String(question) && String(row.cycle) !== String(question)) {
        return false;
      }
      if (!q) return true;
      var hay = [row.id, row.claim, row.locator, row.note, row.source_url, row.status, row.source_tier]
        .join(" ")
        .toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    var questions = unique(
      catalog.findings.map(function (row) {
        return row.question_n;
      })
    ).sort(function (a, b) {
      return Number(a) - Number(b);
    });
    var questionOptions = questions
      .map(function (n) {
        return (
          '<option value="' +
          escapeHtml(n) +
          '"' +
          (String(question) === String(n) ? " selected" : "") +
          ">Question " +
          escapeHtml(n) +
          "</option>"
        );
      })
      .join("");
    var cards = rows
      .map(function (row) {
        return (
          '<article class="finding-card"><p class="meta-line">Claim ' +
          escapeHtml(row.id) +
          " · Cycle " +
          escapeHtml(row.cycle) +
          " · Question " +
          escapeHtml(row.question_n) +
          ' · <span class="badge ' +
          escapeHtml(row.status) +
          '">' +
          escapeHtml(row.status) +
          "</span> · " +
          escapeHtml(row.source_tier) +
          "</p><h3><a href=\"#/finding/" +
          encodeURIComponent(row.id) +
          '">' +
          escapeHtml(row.claim) +
          "</a></h3><p class=\"muted\">" +
          escapeHtml(row.locator) +
          "</p></article>"
        );
      })
      .join("");
    return (
      '<section><p class="kicker">Findings explorer</p><h1>Legacy ledger from findings.tsv</h1>' +
      '<p class="lede">These ' +
      catalog.findings.length +
      " rows are the byte-preserved claims in <code>research/findings.tsv</code>. Status values are the original <code>kept</code> and <code>dropped</code> labels. The wiki inventory later marks kept rows LEGACY-UNVERIFIED.</p>" +
      '<form class="toolbar" id="findings-filter">' +
      '<input type="search" name="q" value="' +
      escapeHtml(query.q || "") +
      '" placeholder="Filter claims, locators, and notes" />' +
      '<select name="status"><option value="all">All statuses</option>' +
      '<option value="kept"' +
      (status === "kept" ? " selected" : "") +
      ">Kept</option>" +
      '<option value="dropped"' +
      (status === "dropped" ? " selected" : "") +
      ">Dropped</option></select>" +
      '<select name="question"><option value="all">All questions</option>' +
      questionOptions +
      "</select>" +
      '<button type="submit">Apply</button></form>' +
      "<p class=\"meta-line\">" +
      rows.length +
      " matching rows</p>" +
      '<div class="finding-list">' +
      (cards || "<p>No ledger rows match those filters.</p>") +
      "</div></section>"
    );
  }

  function renderFinding(id) {
    var row = findingById(id);
    if (!row) return "<p>That ledger row is not in findings.tsv.</p>";
    return (
      '<article class="article"><p class="kicker">Finding ' +
      escapeHtml(row.id) +
      "</p><h1>Claim " +
      escapeHtml(row.id) +
      "</h1>" +
      '<p><span class="badge ' +
      escapeHtml(row.status) +
      '">' +
      escapeHtml(row.status) +
      "</span> · Cycle " +
      escapeHtml(row.cycle) +
      " · Question " +
      escapeHtml(row.question_n) +
      " · " +
      escapeHtml(row.source_tier) +
      "</p>" +
      "<p>" +
      escapeHtml(row.claim) +
      "</p>" +
      "<h2>Locator</h2><p>" +
      escapeHtml(row.locator) +
      "</p>" +
      "<h2>Source</h2><p><a href=\"" +
      escapeHtml(row.source_url) +
      '" rel="noopener noreferrer">' +
      escapeHtml(row.source_url) +
      "</a></p>" +
      "<h2>Note</h2><p>" +
      escapeHtml(row.note) +
      "</p>" +
      '<p><a href="#/findings">Back to the explorer</a> · <a href="#/page/legacy-findings-inventory">Legacy findings inventory</a></p></article>'
    );
  }

  function renderCatalog(type, title, dek) {
    var pages = catalog.pages.filter(function (page) {
      return page.type === type;
    });
    var items = pages
      .map(function (page) {
        return (
          "<li><a href=\"" +
          pageHref(page.slug) +
          '">' +
          escapeHtml(page.title) +
          "</a><p class=\"muted\">" +
          escapeHtml(page.excerpt) +
          "</p></li>"
        );
      })
      .join("");
    return (
      '<section><p class="kicker">' +
      escapeHtml(title) +
      "</p><h1>" +
      escapeHtml(title) +
      "</h1><p class=\"lede\">" +
      escapeHtml(dek) +
      "</p><ul class=\"catalog-list\">" +
      items +
      "</ul></section>"
    );
  }

  function renderBriefs() {
    var pages = catalog.pages.filter(function (page) {
      return page.type === "brief" || page.type === "index" || page.type === "log";
    });
    var items = pages
      .map(function (page) {
        return (
          "<li><a href=\"" +
          pageHref(page.slug) +
          '">' +
          escapeHtml(page.title) +
          "</a><p class=\"muted\">" +
          escapeHtml(page.excerpt) +
          "</p></li>"
        );
      })
      .join("");
    return (
      '<section><p class="kicker">Briefs and index</p><h1>Briefs, catalog, and logs</h1>' +
      '<p class="lede">The research brief, findings log, wiki index, and wiki log are compiled from the research files.</p>' +
      '<ul class="catalog-list">' +
      items +
      "</ul></section>"
    );
  }

  function renderPage(slug) {
    var page = catalog.pagesBySlug[slug];
    if (!page) return "<p>That page is not in the compiled wiki.</p>";
    return (
      '<article class="article"><p class="kicker">' +
      escapeHtml(page.type) +
      "</p>" +
      page.html +
      '<p class="meta-line">Source file: <code>' +
      escapeHtml(page.source) +
      "</code></p></article>"
    );
  }

  function searchCatalog(q) {
    var needle = q.trim().toLowerCase();
    if (!needle) return [];
    var hits = [];
    catalog.findings.forEach(function (row) {
      var hay = [row.id, row.claim, row.locator, row.note, row.source_url].join(" ").toLowerCase();
      if (hay.indexOf(needle) !== -1) {
        hits.push({
          kind: "Finding",
          title: "Claim " + row.id,
          href: "#/finding/" + encodeURIComponent(row.id),
          excerpt: row.claim,
        });
      }
    });
    catalog.pages.forEach(function (page) {
      var hay = (page.title + " " + page.text).toLowerCase();
      if (hay.indexOf(needle) !== -1) {
        hits.push({
          kind: page.type,
          title: page.title,
          href: pageHref(page.slug),
          excerpt: page.excerpt,
        });
      }
    });
    return hits;
  }

  function renderSearch(query) {
    var q = query.q || "";
    var type = query.type || "all";
    var hits = searchCatalog(q).filter(function (hit) {
      if (type === "all") return true;
      if (type === "findings") return hit.kind === "Finding";
      if (type === "syntheses") return hit.kind === "synthesis";
      if (type === "sources") return hit.kind === "source";
      if (type === "entities") return hit.kind === "entity";
      if (type === "concepts") return hit.kind === "concept";
      if (type === "briefs") return hit.kind === "brief" || hit.kind === "index" || hit.kind === "log";
      return true;
    });
    var chips = [
      ["all", "All"],
      ["syntheses", "Syntheses"],
      ["findings", "Findings"],
      ["sources", "Sources"],
      ["entities", "Entities"],
      ["concepts", "Concepts"],
      ["briefs", "Briefs"],
    ]
      .map(function (pair) {
        return (
          '<button type="button" class="chip" data-type="' +
          pair[0] +
          '" aria-pressed="' +
          (type === pair[0] ? "true" : "false") +
          '">' +
          pair[1] +
          "</button>"
        );
      })
      .join("");
    var results = hits
      .map(function (hit) {
        return (
          '<article class="search-hit"><p class="meta-line">' +
          escapeHtml(hit.kind) +
          '</p><h3><a href="' +
          escapeHtml(hit.href) +
          '">' +
          escapeHtml(hit.title) +
          "</a></h3><p>" +
          escapeHtml(hit.excerpt) +
          "</p></article>"
        );
      })
      .join("");
    return (
      '<section><p class="kicker">Search</p><h1>Search the record</h1>' +
      '<form class="toolbar search-panel" id="search-form">' +
      '<input type="search" name="q" value="' +
      escapeHtml(q) +
      '" placeholder="Search full text of claims and wiki pages" />' +
      '<button type="submit">Search</button></form>' +
      '<div class="chip-row" id="search-chips">' +
      chips +
      "</div>" +
      "<p class=\"meta-line\">" +
      (q ? hits.length + " results for “" + escapeHtml(q) + "”" : "Enter a term to search.") +
      "</p>" +
      (q ? results || "<p>No matching pages or ledger rows.</p>" : "") +
      "</section>"
    );
  }

  function render() {
    if (!catalog) return;
    var route = parseHash();
    var path = route.path;
    var html = "";
    if (path === "/" || path === "") html = renderHome();
    else if (path === "/overview") html = renderOverview();
    else if (path === "/findings") html = renderFindings(route.query);
    else if (path.indexOf("/finding/") === 0) html = renderFinding(decodeURIComponent(path.slice(9)));
    else if (path === "/syntheses") {
      html = renderCatalog("synthesis", "Syntheses", "The three wiki syntheses compiled from research/wiki/syntheses.");
    } else if (path === "/sources") {
      html = renderCatalog("source", "Sources", "Seventy-five source pages, each tied to a primary reading.");
    } else if (path === "/entities") {
      html = renderCatalog("entity", "Entities", "People and institutions named in the research record.");
    } else if (path === "/concepts") {
      html = renderCatalog("concept", "Concepts", "The six concept pages that organize the brief.");
    } else if (path === "/briefs") html = renderBriefs();
    else if (path === "/search") html = renderSearch(route.query);
    else if (path.indexOf("/page/") === 0) html = renderPage(decodeURIComponent(path.slice(6)));
    else html = "<p>That route is not part of this site. <a href=\"#/\">Return to the front page</a>.</p>";
    app.innerHTML = html;
    setNav(path);
    document.title = "Real Inflation";
    bindPageForms();
    window.scrollTo(0, 0);
  }

  function bindPageForms() {
    var findingsFilter = document.getElementById("findings-filter");
    if (findingsFilter) {
      function applyFindingsFilter() {
        var data = new FormData(findingsFilter);
        var params = [];
        ["q", "status", "question"].forEach(function (key) {
          var value = String(data.get(key) || "");
          if (value && value !== "all") params.push(encodeURIComponent(key) + "=" + encodeURIComponent(value));
        });
        location.hash = "#/findings" + (params.length ? "?" + params.join("&") : "");
      }
      findingsFilter.addEventListener("submit", function (event) {
        event.preventDefault();
        applyFindingsFilter();
      });
      findingsFilter.addEventListener("change", applyFindingsFilter);
    }
    var searchForm = document.getElementById("search-form");
    if (searchForm) {
      searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var q = String(new FormData(searchForm).get("q") || "");
        var type = parseHash().query.type || "all";
        location.hash =
          "#/search?q=" + encodeURIComponent(q) + (type !== "all" ? "&type=" + encodeURIComponent(type) : "");
      });
    }
    var chips = document.getElementById("search-chips");
    if (chips) {
      chips.addEventListener("click", function (event) {
        var button = event.target.closest("button[data-type]");
        if (!button) return;
        var q = parseHash().query.q || "";
        var type = button.getAttribute("data-type");
        location.hash =
          "#/search?q=" + encodeURIComponent(q) + (type !== "all" ? "&type=" + encodeURIComponent(type) : "");
      });
    }
  }

  function loadCatalog() {
    return fetch("./data/catalog.json")
      .then(function (response) {
        if (!response.ok) throw new Error("Could not load catalog.json");
        return response.json();
      })
      .then(function (data) {
        catalog = data;
        catalog.pagesBySlug = {};
        catalog.pages.forEach(function (page) {
          catalog.pagesBySlug[page.slug] = page;
        });
        render();
      })
      .catch(function (err) {
        app.innerHTML = '<p class="error">The research catalog failed to load. Serve this folder over HTTP so <code>./data/catalog.json</code> can be read.</p>';
        console.error(err);
      });
  }

  themeToggle.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  mastheadSearch.addEventListener("submit", function (event) {
    event.preventDefault();
    location.hash = "#/search?q=" + encodeURIComponent(mastheadQuery.value || "");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "/" && document.activeElement && document.activeElement.tagName !== "INPUT") {
      event.preventDefault();
      mastheadQuery.focus();
    }
  });

  window.addEventListener("hashchange", render);
  initTheme();
  loadCatalog();
})();
