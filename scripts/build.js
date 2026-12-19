#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const RESEARCH = path.join(ROOT, "research");
const SITE_SRC = path.join(ROOT, "site");
const OUT = path.join(ROOT, "_site");

const EXPECTED = {
  syntheses: 3,
  sources: 75,
  entities: 15,
  concepts: 6,
  findings: 55,
};

const ALLOWLIST = {
  findings: "research/findings.tsv",
  briefs: [
    { rel: "research/research-brief.md", slug: "research-brief", type: "brief" },
    { rel: "research/findings-log.md", slug: "findings-log", type: "log" },
    { rel: "research/wiki/index.md", slug: "wiki-index", type: "index" },
    { rel: "research/wiki/log.md", slug: "wiki-log", type: "log" },
  ],
  dirs: [
    { rel: "research/wiki/syntheses", type: "synthesis" },
    { rel: "research/wiki/sources", type: "source" },
    { rel: "research/wiki/entities", type: "entity" },
    { rel: "research/wiki/concepts", type: "concept" },
  ],
};

function fail(message) {
  console.error("build failed: " + message);
  process.exit(1);
}

function readUtf8(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function rmDir(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
  }
}

function copyFile(from, to) {
  ensureDir(path.dirname(to));
  fs.copyFileSync(from, to);
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function listMarkdown(relDir) {
  const abs = path.join(ROOT, relDir);
  if (!fs.existsSync(abs)) fail("missing allowlisted directory " + relDir);
  return fs
    .readdirSync(abs)
    .filter(function (name) {
      return name.endsWith(".md");
    })
    .sort()
    .map(function (name) {
      return {
        rel: path.posix.join(relDir, name),
        slug: name.replace(/\.md$/, ""),
        abs: path.join(abs, name),
      };
    });
}

function parseTsv(text) {
  const lines = text.replace(/\r\n/g, "\n").replace(/\n$/, "").split("\n");
  if (lines.length < 2) fail("findings.tsv has no data rows");
  const headers = lines[0].split("\t");
  const expectedHeaders = [
    "id",
    "cycle",
    "question_n",
    "status",
    "claim",
    "source_url",
    "locator",
    "source_tier",
    "note",
  ];
  if (headers.join("\t") !== expectedHeaders.join("\t")) {
    fail("findings.tsv headers do not match the ledger schema");
  }
  return lines.slice(1).map(function (line, index) {
    const cols = line.split("\t");
    if (cols.length !== headers.length) {
      fail("findings.tsv row " + (index + 2) + " has " + cols.length + " columns");
    }
    const row = {};
    headers.forEach(function (header, i) {
      row[header] = cols[i];
    });
    return row;
  });
}

function firstHeading(markdown, fallback) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

function excerptFrom(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i].trim();
    if (!line || line.charAt(0) === "#" || line.charAt(0) === "|" || line.charAt(0) === "-") continue;
    return line
      .replace(/\[\[([^\]|#]+)(?:\|([^\]]+))?\]\]/g, function (_, slug, label) {
        return (label || slug).trim();
      })
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .slice(0, 220);
  }
  return "";
}

function plainText(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/[#>*_`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function renderInline(text, slugMap) {
  const slots = [];
  function stash(html) {
    const token = "@@SLOT" + slots.length + "@@";
    slots.push(html);
    return token;
  }

  let out = String(text);

  out = out.replace(/`([^`]+)`/g, function (_, code) {
    return stash("<code>" + escapeHtml(code) + "</code>");
  });

  out = out.replace(/\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|([^\]]+))?\]\]/g, function (_, slug, label) {
    const clean = slug.trim();
    const page = slugMap[clean];
    const textLabel = escapeHtml((label || (page && page.title) || clean).trim());
    if (!page) {
      return stash('<span class="wiki-link missing" title="Unresolved wiki link">' + textLabel + "</span>");
    }
    return stash(
      '<a class="wiki-link" href="#/page/' + encodeURIComponent(page.slug) + '">' + textLabel + "</a>"
    );
  });

  out = out.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, function (_, label, href) {
    return stash(
      '<a href="' +
        escapeHtml(href) +
        '" rel="noopener noreferrer">' +
        escapeHtml(label) +
        "</a>"
    );
  });

  out = escapeHtml(out);

  out = out.replace(/(^|[\s(])((?:https?:\/\/)[^\s<]+[^\s<.,;:)])/g, function (_, lead, href) {
    return (
      lead +
      stash(
        '<a href="' + href + '" rel="noopener noreferrer">' + href + "</a>"
      )
    );
  });

  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^\*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");

  out = out.replace(
    /\b(KEEP|DROP|CONTESTED|SUPERSEDED|UNVERIFIED|LEGACY-UNVERIFIED)\b/g,
    function (token) {
      const cls = token.toLowerCase().replace("legacy-unverified", "legacy");
      return '<span class="badge ' + cls + '">' + token + "</span>";
    }
  );

  slots.forEach(function (html, i) {
    out = out.replace("@@SLOT" + i + "@@", html);
  });
  return out;
}

function isTableDivider(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.charAt(0) === "|") trimmed = trimmed.slice(1);
  if (trimmed.charAt(trimmed.length - 1) === "|") trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map(function (cell) {
    return cell.trim();
  });
}

function renderMarkdown(markdown, slugMap) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let i = 0;
  const usedIds = {};

  function headingId(text) {
    let id = slugify(text) || "section";
    let n = 2;
    const base = id;
    while (usedIds[id]) {
      id = base + "-" + n;
      n += 1;
    }
    usedIds[id] = true;
    return id;
  }

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (/^```/.test(line)) {
      const fence = [];
      i += 1;
      while (i < lines.length && !/^```/.test(lines[i])) {
        fence.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      html.push("<pre><code>" + escapeHtml(fence.join("\n")) + "</code></pre>");
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = headingId(text);
      html.push(
        "<h" + level + ' id="' + id + '">' + renderInline(text, slugMap) + "</h" + level + ">"
      );
      i += 1;
      continue;
    }

    if (/^\s*\|/.test(line) && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      let table = '<div class="table-wrap"><table><thead><tr>';
      headers.forEach(function (cell) {
        table += "<th>" + renderInline(cell, slugMap) + "</th>";
      });
      table += "</tr></thead><tbody>";
      rows.forEach(function (row) {
        table += "<tr>";
        headers.forEach(function (_, idx) {
          table += "<td>" + renderInline(row[idx] || "", slugMap) + "</td>";
        });
        table += "</tr>";
      });
      table += "</tbody></table></div>";
      html.push(table);
      continue;
    }

    if (/^\s*>/.test(line)) {
      const quote = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        quote.push(lines[i].replace(/^\s*>\s?/, ""));
        i += 1;
      }
      html.push("<blockquote><p>" + renderInline(quote.join(" "), slugMap) + "</p></blockquote>");
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      html.push("<ul>");
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        html.push("<li>" + renderInline(lines[i].replace(/^\s*[-*]\s+/, ""), slugMap) + "</li>");
        i += 1;
      }
      html.push("</ul>");
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      html.push("<ol>");
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        html.push("<li>" + renderInline(lines[i].replace(/^\s*\d+\.\s+/, ""), slugMap) + "</li>");
        i += 1;
      }
      html.push("</ol>");
      continue;
    }

    if (/^\s*---+\s*$/.test(line)) {
      html.push("<hr />");
      i += 1;
      continue;
    }

    const para = [line.trim()];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6})\s+/.test(lines[i]) &&
      !/^\s*\|/.test(lines[i]) &&
      !/^\s*>/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^```/.test(lines[i])
    ) {
      para.push(lines[i].trim());
      i += 1;
    }
    html.push("<p>" + renderInline(para.join(" "), slugMap) + "</p>");
  }

  return html.join("\n");
}

function findingClaim(findings, id) {
  const row = findings.filter(function (item) {
    return String(item.id) === String(id);
  })[0];
  if (!row) fail("missing findings.tsv claim " + id);
  return row;
}

function extractMarkdownTables(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const tables = [];
  for (let i = 0; i < lines.length - 1; i += 1) {
    if (/^\s*\|/.test(lines[i]) && isTableDivider(lines[i + 1])) {
      const headers = splitTableRow(lines[i]);
      const rows = [];
      i += 2;
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      tables.push({ headers: headers, rows: rows });
      i -= 1;
    }
  }
  return tables;
}

function tableHtml(table, slugMap) {
  let html = '<div class="table-wrap"><table><thead><tr>';
  table.headers.forEach(function (cell) {
    html += "<th>" + renderInline(cell, slugMap) + "</th>";
  });
  html += "</tr></thead><tbody>";
  table.rows.forEach(function (row) {
    html += "<tr>";
    table.headers.forEach(function (_, idx) {
      html += "<td>" + renderInline(row[idx] || "", slugMap) + "</td>";
    });
    html += "</tr>";
  });
  html += "</tbody></table></div>";
  return html;
}

function buildHomeAndOverview(findings, pagesBySlug, slugMap) {
  const cpi1980 = findingClaim(findings, 2);
  const cpi2000 = findingClaim(findings, 3);
  const cpi2020 = findingClaim(findings, 4);
  const cpiLatestLegacy = findingClaim(findings, 5);
  const rise8020 = findingClaim(findings, 6);
  const boskin = findingClaim(findings, 35);
  const earnings = findingClaim(findings, 52);
  const lucas = findingClaim(findings, 44);
  const levy = findingClaim(findings, 46);

  const staplePage = pagesBySlug["real-staple-prices"];
  const longRunPage = pagesBySlug["long-run-price-index"];
  const cpiPage = pagesBySlug["cpi-u"];
  const biasPage = pagesBySlug["cpi-measurement-bias"];
  const welfarePage = pagesBySlug["inflation-welfare-costs"];
  const earningsPage = pagesBySlug["real-weekly-earnings"];
  if (!staplePage || !longRunPage || !cpiPage || !biasPage || !welfarePage || !earningsPage) {
    fail("overview requires the six concept pages");
  }

  const stapleTables = extractMarkdownTables(staplePage.markdown);
  const longRunTables = extractMarkdownTables(longRunPage.markdown);

  const home = {
    lede:
      "This record asks whether a sticker price today is high or low against historical numbers, how far the official price level has moved, where the CPI is known to mismeasure the cost of living, and how large the measured costs of inflation are.",
    stats: [
      { value: "77.8", label: "CPI-U, January 1980" },
      { value: "336.940", label: "CPI-U, September 2026 ledger" },
      { value: "1.10", label: "Boskin Table 3 total, pp/year" },
      { value: "370", label: "Real weekly earnings, 2026 Q3" },
    ],
    cards: [
      {
        kicker: "Nominal and real prices",
        title: "Sticker prices against earlier dollars",
        href: "#/page/real-staple-prices",
        body: findingClaim(findings, 26).claim,
      },
      {
        kicker: "CPI measurement",
        title: "Where the index is known to miss",
        href: "#/page/cpi-measurement-bias",
        body: boskin.claim,
      },
      {
        kicker: "Costs of inflation",
        title: "Welfare, menu costs, and bracket creep",
        href: "#/page/inflation-welfare-costs",
        body: lucas.claim,
      },
    ],
    laterHtml:
      "<p>The wiki’s later readings sit beside the ledger. " +
      '<a href="#/page/cpi-u">CPI-U</a> records November 2026 CUUR0000SA0 at 336.040. ' +
      '<a href="#/page/real-staple-prices">Real staple prices</a> records October 2026 average prices after September 2026 ceased to be latest. ' +
      '<a href="#/page/cbo-bracket-creep-2019">The CBO bracket-creep page</a> records 1.5 percent of GDP by 2049 after the June 2019 deck was opened. ' +
      "Those later figures are wiki readings, not rewritten ledger rows.</p>",
  };

  const overviewHtml = [
    "<p>The brief asks for sourced figures. The tables below are taken from <code>research/findings.tsv</code> and from markdown tables on the concept pages. Legacy <code>kept</code> rows stay LEGACY-UNVERIFIED on the wiki inventory.</p>",
    "<h2>Official price level</h2>",
    "<p>" + renderInline(cpi1980.claim, slugMap) + "</p>",
    '<div class="table-wrap"><table><thead><tr><th>Claim</th><th>Ledger reading</th><th>Locator</th></tr></thead><tbody>',
    [2, 3, 4, 5, 6, 7, 8]
      .map(function (id) {
        const row = findingClaim(findings, id);
        return (
          "<tr><td><a href=\"#/finding/" +
          id +
          '">' +
          id +
          "</a></td><td>" +
          escapeHtml(row.claim) +
          "</td><td>" +
          escapeHtml(row.locator) +
          "</td></tr>"
        );
      })
      .join(""),
    "</tbody></table></div>",
    "<p>Later wiki reading on <a href=\"#/page/cpi-u\">CPI-U</a>: November 2026 CUUR0000SA0 is 336.040, down 0.4 percent on the month and up 3.7 percent from November 2025 at 324.122. That November print is a later source-page reading. It does not rewrite claims 5 or 8.</p>",
    "<h2>Nominal versus real staple prices</h2>",
    "<p>Average prices are published levels. The ledger rescales the latest sticker price into comparison-month dollars with all-items CUUR0000SA0. That is a purchasing-power comparison.</p>",
    stapleTables[0] ? tableHtml(stapleTables[0], slugMap) : "",
    "<p>October 2026 later readings on <a href=\"#/page/real-staple-prices\">real staple prices</a>: nominal prices 1.861, 2.320, 4.608, and 4.101, equal to 0.428981, 0.534786, 1.062195, and 1.852984 in comparison-month dollars, using CUUR0000SA0 at 337.511.</p>",
    "<h2>Long-run index prints</h2>",
    longRunTables[0] ? tableHtml(longRunTables[0], slugMap) : "",
    "<p>The 1774 and 1913 disagreement between MeasuringWorth and HSUS series Cc1 is CONTESTED on <a href=\"#/page/long-run-price-index\">the long-run price index</a>.</p>",
    "<h2>CPI measurement bias</h2>",
    "<p>" + escapeHtml(boskin.claim) + "</p>",
    "<p>" + escapeHtml(findingClaim(findings, 36).claim) + "</p>",
    "<p>BLS dated a geometric mean for most basic indexes to January 1999 and the chained CPI-U to August 2002. Claim 39 stays dropped: the Bureau did not adopt 1.1 as its own remaining-bias estimate. Housing age-bias readings, including the post-1999 national estimate in the 0.2 to 0.3 range, are collected on <a href=\"#/page/cpi-measurement-bias\">CPI measurement bias</a>.</p>",
    "<h2>Costs of inflation</h2>",
    "<p>" + escapeHtml(lucas.claim) + "</p>",
    "<p>" + escapeHtml(findingClaim(findings, 48).claim) + "</p>",
    "<p>" + escapeHtml(levy.claim) + "</p>",
    "<p>The CBO June 2019 deck, opened later from an archive capture, records real bracket creep at 1.5 percent of GDP by 2049. Legacy claim 49 remains the original DROP filed when the PDF did not open; the wiki marks that DROP SUPERSEDED on <a href=\"#/page/cbo-bracket-creep-2019\">the CBO page</a>.</p>",
    "<h2>Real weekly earnings</h2>",
    "<p>" + escapeHtml(findingClaim(findings, 50).claim) + "</p>",
    "<p>" + escapeHtml(findingClaim(findings, 51).claim) + "</p>",
    "<p>" + escapeHtml(earnings.claim) + "</p>",
    "<p>These LES1252881600 figures are already in constant 1982–84 CPI-U dollars. See <a href=\"#/page/real-weekly-earnings\">real weekly earnings</a>.</p>",
    "<p class=\"muted\">Ledger windows used above: January 1980 index " +
      escapeHtml(cpi1980.claim) +
      " January 2000: " +
      escapeHtml(cpi2000.claim) +
      " January 2020: " +
      escapeHtml(cpi2020.claim) +
      " September 2026: " +
      escapeHtml(cpiLatestLegacy.claim) +
      " Cumulative change: " +
      escapeHtml(rise8020.claim) +
      "</p>",
  ].join("\n");

  return { home: home, overviewHtml: overviewHtml };
}

function collectPages() {
  const pages = [];
  ALLOWLIST.briefs.forEach(function (item) {
    const abs = path.join(ROOT, item.rel);
    if (!fs.existsSync(abs)) fail("missing allowlisted file " + item.rel);
    const markdown = readUtf8(abs);
    pages.push({
      slug: item.slug,
      type: item.type,
      source: item.rel,
      markdown: markdown,
      title: firstHeading(markdown, item.slug),
    });
  });
  ALLOWLIST.dirs.forEach(function (dir) {
    listMarkdown(dir.rel).forEach(function (file) {
      const markdown = readUtf8(file.abs);
      pages.push({
        slug: file.slug,
        type: dir.type,
        source: file.rel,
        markdown: markdown,
        title: firstHeading(markdown, file.slug),
      });
    });
  });
  return pages;
}

function verifyOutput(catalog) {
  const required = [
    path.join(OUT, "index.html"),
    path.join(OUT, ".nojekyll"),
    path.join(OUT, "assets", "site.css"),
    path.join(OUT, "assets", "site.js"),
    path.join(OUT, "data", "catalog.json"),
    path.join(OUT, "favicon.svg"),
  ];
  required.forEach(function (filePath) {
    if (!fs.existsSync(filePath)) fail("missing build output " + path.relative(ROOT, filePath));
  });
  const html = readUtf8(path.join(OUT, "index.html"));
  if (html.indexOf('href="./assets/site.css"') === -1 || html.indexOf('src="./assets/site.js"') === -1) {
    fail("index.html is missing relative ./ asset paths");
  }
  if (/href="\//.test(html) || /src="\//.test(html)) {
    fail("index.html contains a root-absolute path");
  }
  if (catalog.findings.length !== EXPECTED.findings) {
    fail("expected " + EXPECTED.findings + " findings, got " + catalog.findings.length);
  }
  ["syntheses", "sources", "entities", "concepts"].forEach(function (key) {
    if (catalog.counts[key] !== EXPECTED[key]) {
      fail("expected " + EXPECTED[key] + " " + key + ", got " + catalog.counts[key]);
    }
  });
}

function main() {
  const findingsPath = path.join(ROOT, ALLOWLIST.findings);
  if (!fs.existsSync(findingsPath)) fail("missing " + ALLOWLIST.findings);
  const findings = parseTsv(readUtf8(findingsPath));
  if (findings.length !== EXPECTED.findings) {
    fail("findings.tsv must contain " + EXPECTED.findings + " rows, found " + findings.length);
  }

  const rawPages = collectPages();
  const slugMap = {};
  rawPages.forEach(function (page) {
    if (slugMap[page.slug]) fail("duplicate slug " + page.slug);
    slugMap[page.slug] = page;
  });

  const pages = rawPages.map(function (page) {
    const title = firstHeading(page.markdown, page.slug);
    return {
      slug: page.slug,
      type: page.type,
      source: page.source,
      title: title,
      excerpt: excerptFrom(page.markdown),
      text: plainText(page.markdown),
      html: renderMarkdown(page.markdown, slugMap),
      markdown: page.markdown,
    };
  });

  const pagesBySlug = {};
  pages.forEach(function (page) {
    pagesBySlug[page.slug] = page;
  });

  const counts = {
    syntheses: pages.filter(function (page) { return page.type === "synthesis"; }).length,
    sources: pages.filter(function (page) { return page.type === "source"; }).length,
    entities: pages.filter(function (page) { return page.type === "entity"; }).length,
    concepts: pages.filter(function (page) { return page.type === "concept"; }).length,
    findings: findings.length,
    briefs: pages.filter(function (page) {
      return page.type === "brief" || page.type === "index" || page.type === "log";
    }).length,
  };

  const featured = buildHomeAndOverview(findings, pagesBySlug, slugMap);
  const catalogPages = pages.map(function (page) {
    return {
      slug: page.slug,
      type: page.type,
      source: page.source,
      title: page.title,
      excerpt: page.excerpt,
      text: page.text,
      html: page.html,
    };
  });

  const catalog = {
    generatedAt: new Date().toISOString(),
    counts: counts,
    findings: findings,
    pages: catalogPages,
    home: featured.home,
    overviewHtml: featured.overviewHtml,
  };

  rmDir(OUT);
  ensureDir(path.join(OUT, "assets"));
  ensureDir(path.join(OUT, "data"));

  copyFile(path.join(SITE_SRC, "index.html"), path.join(OUT, "index.html"));
  copyFile(path.join(SITE_SRC, "assets", "site.css"), path.join(OUT, "assets", "site.css"));
  copyFile(path.join(SITE_SRC, "assets", "site.js"), path.join(OUT, "assets", "site.js"));
  copyFile(path.join(SITE_SRC, "favicon.svg"), path.join(OUT, "favicon.svg"));
  fs.writeFileSync(path.join(OUT, "data", "catalog.json"), JSON.stringify(catalog));
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

  verifyOutput(catalog);

  console.log(
    "Built _site with " +
      counts.findings +
      " findings, " +
      counts.syntheses +
      " syntheses, " +
      counts.sources +
      " sources, " +
      counts.entities +
      " entities, " +
      counts.concepts +
      " concepts."
  );
}

main();
