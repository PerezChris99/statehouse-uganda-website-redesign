import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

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
  const [{ App }, { routeInventory, staticRoutes }] = await Promise.all([
    server.ssrLoadModule("/src/App.jsx"),
    server.ssrLoadModule("/src/routes.js")
  ]);

  const origin = (process.env.URL || process.env.DEPLOY_PRIME_URL || "").replace(/\/$/, "");
  const allRoutes = [
    { path: "/", title: "Home", section: "Home", kind: "home" },
    ...staticRoutes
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

    if (origin && canonical && !route.path.includes(":")) {
      const canonicalPath = route.path === "/" ? "/" : route.path;
      html = html.replace("</head>", '<link rel="canonical" href="' + escapeHtml(origin + canonicalPath) + '" /></head>');
    }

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
