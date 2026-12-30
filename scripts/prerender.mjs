import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const root=process.cwd();
const output=join(root,"dist");
const template=await readFile(join(output,"index.html"),"utf8");
const server=await createServer({
  configFile:join(root,"vite.config.js"),
  server:{middlewareMode:true},
  appType:"custom"
});

try {
  await server.ssrLoadModule("/src/i18n.js");
  const [{App},{staticRoutes}]=await Promise.all([
    server.ssrLoadModule("/src/App.jsx"),
    server.ssrLoadModule("/src/routes.js")
  ]);
  const origin=process.env.URL||process.env.DEPLOY_PRIME_URL||"";
  const esc=(value)=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const renderRoute=async(route)=>{
    const markup=renderToString(
      React.createElement(StaticRouter,{location:route.path},React.createElement(App))
    );
    const description=route.path==="/"?"Independent concept prototype for public information about the Presidency and State House of Uganda.":`${route.title} — independent State House Uganda digital experience concept.`;
    const title=route.path==="/"?"State House Uganda — Digital Experience Concept":`${route.title} | State House Uganda — Independent Concept`;
    let html=template.replace("<!--app-html-->",markup);
    html=html.replace(/<title>[^<]*<\\/title>/,`<title>${esc(title)}</title>`);
    html=html.replace(/<meta name="description" content="[^"]*"\\s*\\/>/, `<meta name="description" content="${esc(description)}" />`);
    if(origin){
      html=html.replace("</head>",`<link rel="canonical" href="${esc(origin.replace(/\\/$/,"")+(route.path==="/"?"/":route.path))}" /></head>`);
    }
    const relative=route.path==="/ "?"index.html":route.path==="/"? "index.html":join(route.path.slice(1),"index.html");
    const target=join(output,relative);
    await mkdir(dirname(target),{recursive:true});
    await writeFile(target,html,"utf8");
  };
  for(const route of staticRoutes) await renderRoute(route);
  console.log(`Pre-rendered ${staticRoutes.length} static routes for no-JavaScript first paint.`);
} finally {
  await server.close();
}
