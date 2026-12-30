import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { createHash } from "node:crypto";

const root = process.cwd();
const output = join(root, "dist");
const template = await readFile(join(output, "index.html"), "utf8");
const server = await createServer({
  configFile: join(root, "vite.config.js"),
  server: { middlewareMode: true },
  appType: "custom"
});

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

function materializePattern(path) {
  return path.replace(/:[A-Za-z0-9_]+/g, "__dynamic__");
}

try {
  await server.ssrLoadModule("/src/i18n.js");
  const [{ App }, { routeInventory }] = await Promise.all([
    server.ssrLoadModule("/src/App.jsx"),
    server.ssrLoadModule("/src/routes.js")
  ]);

  const origin = (process.env.URL || process.env.DEPLOY_PRIME_URL || "").replace(/\/$/, "");
  const schemaHashes = new Set();
  const allRoutes = [
    { path: "/", title: "Home", section: "Home", kind: "home" },
    ...routeInventory
  ];

  async function renderRoute(route, { canonical = true } = {}) {
    const renderPath = materializePattern(route.path);
    const markup = renderToString(
      React.createElement(
        StaticRouter,
        { location: renderPath },
        React.createElement(App)
      )
    );
    const description = route.path === "/"
      ? "Independent concept prototype for public information about the Presidency and State House of Uganda."
      : route.title + " — independent State House Uganda digital experience concept.";
    const title = route.path === "/"
      ? "State House Uganda — Digital Experience Concept"
      : route.title + " | State House Uganda — Independent Concept";

    let html = template.replace("<!--app-html-->", markup);
    html = html.replace(/<title>[^<]*<\/title>/, "<title>" + escapeHtml(title) + "</title>");
    html = html.replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      '<meta name="description" content="' + escapeHtml(description) + '" />'
    );

    const isDynamic = route.path.includes(":");
    const canonicalPath = route.path === "/" ? "/" : route.path;
    const pageUrl = origin && canonical && !isDynamic ? origin + canonicalPath : "";
    const metaValues = {
      "og:type": "website",
      "og:site_name": "State House Uganda — Independent Concept",
      "og:title": title,
      "og:description": description,
      "og:url": pageUrl,
      "twitter:title": title,
      "twitter:description": description
    };
    for (const [property, value] of Object.entries(metaValues)) {
      const escaped = escapeHtml(value);
      const propertyPattern = new RegExp('(<meta (?:property|name)="' + property.replace(/[.*+?^${}()|[\\]\\]/g, "\\\\    if (origin && canonical && !route.path.includes(":")) {
      const canonicalPath = route.path === "/" ? "/" : route.path;
      html = html.replace("</head>", '<link rel="canonical" href="' + escapeHtml(origin + canonicalPath) + '" /></head>');
    }

    const relativePath") + '" content=")[^"]*(" \\/>)');
      html = html.replace(propertyPattern, "$1" + escaped + "$2");
    }

    if (pageUrl) {
      html = html.replace("</head>", '<link rel="canonical" href="' + escapeHtml(pageUrl) + '" /></head>');
    }

    const structuredData = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "name": "State House Uganda — Independent Digital Experience Concept",
          "description": "An independent, non-commissioned concept prototype. Not the official State House website.",
          "inLanguage": "en"
        },
        {
          "@type": "WebPage",
          "name": title,
          "description": description,
          ...(pageUrl ? { "url": pageUrl } : {}),
          "isPartOf": { "@type": "WebSite", "name": "State House Uganda — Independent Digital Experience Concept" }
        }
      ]
    }).replace(/</g, "\\u003c");
    const schemaHash = createHash("sha256").update(structuredData).digest("base64");
    schemaHashes.add(schemaHash);
    html = html.replace("</head>", '<script type="application/ld+json">' + structuredData + '</script></head>');

    const relativePath = route.path === "/" ? "index.html" : join(materializePattern(route.path).slice(1), "index.html");
    const target = join(output, relativePath);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, html, "utf8");
  }

  for (const route of allRoutes) {
    await renderRoute(route, { canonical: !route.path.includes(":") });
  }

  const notFoundMarkup = renderToString(
    React.createElement(
      StaticRouter,
      { location: "/__not-found__" },
      React.createElement(App)
    )
  );
  const notFoundHtml = template
    .replace("<!--app-html-->", notFoundMarkup)
    .replace(/<title>[^<]*<\/title>/, "<title>Page not found | State House Uganda — Independent Concept</title>");
  await writeFile(join(output, "404.html"), notFoundHtml, "utf8");

  const headersPath = join(output, "_headers");
  const headersText = await readFile(headersPath, "utf8");
  const hashSources = [...schemaHashes].map((hash) => "'sha256-" + hash + "'").join(" ");
  const updatedHeaders = headersText.replace(
    /script-src 'self'/,
    "script-src 'self' " + hashSources
  );
  await writeFile(headersPath, updatedHeaders, "utf8");

  if (origin) {
    const urls = allRoutes
      .filter((route) => !route.path.includes(":"))
      .map((route) => origin + (route.path === "/" ? "/" : route.path));
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls.map((url) => "  <url><loc>" + escapeHtml(url) + "</loc></url>"),
      "</urlset>"
    ].join("\n");
    await writeFile(join(output, "sitemap.xml"), xml, "utf8");
    await writeFile(
      join(output, "robots.txt"),
      "User-agent: *\nDisallow: /\nSitemap: " + origin + "/sitemap.xml\n",
      "utf8"
    );
  }

  console.log("Pre-rendered " + allRoutes.length + " route pages, dynamic templates and a 404 page.");
} finally {
  await server.close();
}
