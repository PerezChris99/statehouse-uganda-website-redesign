export const routeInventory = [
  {path:"/about-uganda",title:"About Uganda",section:"Discover Uganda",kind:"page"},
  {path:"/the-presidency",title:"The Presidency",section:"The Presidency",kind:"page"},
  {path:"/the-state-house",title:"The State House",section:"The State House",kind:"page"},
  {path:"/the-state-house/overview",title:"Overview",section:"The State House",kind:"page"},
  {path:"/the-state-house/history",title:"History",section:"The State House",kind:"page"},
  {path:"/the-state-house/past-presidents",title:"Past Presidents",section:"The State House",kind:"page"},
  {path:"/the-state-house/past-presidents/:slug",title:"Past President profile",section:"The State House",kind:"pastPresident"},
  {path:"/the-state-house/administration",title:"Administration",section:"The State House",kind:"page"},
  {path:"/the-president",title:"The President",section:"The Presidency",kind:"profile"},
  {path:"/the-vice-president",title:"The Vice President",section:"The Presidency",kind:"profile"},
  {path:"/the-first-lady",title:"The First Lady",section:"The Presidency",kind:"profile"},
  {path:"/the-government",title:"The Government",section:"The Government",kind:"page"},
  {path:"/the-government/institutional-atlas",title:"Institutional Atlas",section:"The Government",kind:"page"},
  {path:"/the-government/cabinet",title:"Cabinet",section:"The Government",kind:"collection"},
  {path:"/the-government/prime-minister",title:"Prime Minister",section:"The Government",kind:"profile"},
  {path:"/the-government/constitution",title:"Constitution",section:"The Government",kind:"page"},
  {path:"/the-government/assented-bills",title:"Assented Bills",section:"The Government",kind:"collection"},
  {path:"/the-government/assented-bills/:slug",title:"Assented Bill",section:"The Government",kind:"bill"},
  {path:"/the-government/executive",title:"The Executive",section:"The Government",kind:"page"},
  {path:"/the-government/judiciary",title:"The Judiciary",section:"The Government",kind:"page"},
  {path:"/the-government/legislature",title:"The Legislature",section:"The Government",kind:"page"},
  {path:"/national-priorities",title:"National Priorities",section:"National Direction",kind:"page"},
  {path:"/presidential-initiatives",title:"Presidential Initiatives",section:"National Direction",kind:"page"},
  {path:"/presidential-initiatives/:slug",title:"Initiative detail",section:"National Direction",kind:"initiative"},
  {path:"/media-centre",title:"Media Centre",section:"Media Centre",kind:"mediaHub"},
  {path:"/media-centre/news",title:"News",section:"Media Centre",kind:"mediaList"},
  {path:"/media-centre/speeches",title:"Speeches",section:"Media Centre",kind:"mediaList"},
  {path:"/media-centre/presidential-statements",title:"Presidential Statements",section:"Media Centre",kind:"mediaList"},
  {path:"/media-centre/press-releases",title:"Press Releases",section:"Media Centre",kind:"mediaList"},
  {path:"/media-centre/photos",title:"Photos",section:"Media Centre",kind:"gallery"},
  {path:"/media-centre/videos",title:"Videos",section:"Media Centre",kind:"gallery"},
  {path:"/media-centre/category/:slug",title:"Media category",section:"Media Centre",kind:"category"},
  {path:"/media-centre/:type/:slug",title:"Media article",section:"Media Centre",kind:"article"},
  {path:"/public-information",title:"Public Information",section:"Public Information",kind:"page"},
  {path:"/public-information/documents",title:"Public Documents",section:"Public Information",kind:"page"},
  {path:"/contact-us",title:"Contact Us",section:"Public Information",kind:"contact"},
  {path:"/contact-us/protocol",title:"Protocol and visits",section:"Public Information",kind:"protocol"},
  {path:"/client-charter",title:"Client Charter",section:"Public Information",kind:"document"},
  {path:"/service-delivery-standards",title:"Service Delivery Standards",section:"Public Information",kind:"document"},
  {path:"/strategic-development-plan",title:"Strategic Development Plan",section:"Public Information",kind:"document"},
  {path:"/state-house-anti-corruption-unit",title:"State House Anti-Corruption Unit",section:"Public Information",kind:"external"},
  {path:"/faqs",title:"Frequently Asked Questions",section:"Public Information",kind:"faq"},
  {path:"/sitemap",title:"Sitemap",section:"Public Information",kind:"sitemap"},
  {path:"/search",title:"Search",section:"Public Information",kind:"search"},
  {path:"/legal/privacy",title:"Privacy",section:"Legal Information",kind:"legal"},
  {path:"/legal/terms",title:"Terms of Use",section:"Legal Information",kind:"legal"},
  {path:"/legal/cookies",title:"Cookies",section:"Legal Information",kind:"legal"},
  {path:"/legal/accessibility",title:"Accessibility",section:"Legal Information",kind:"legal"},
  {path:"/legal/copyright",title:"Copyright",section:"Legal Information",kind:"legal"},
  {path:"/legal/disclaimer",title:"Disclaimer",section:"Legal Information",kind:"legal"},
  {path:"/legal/data-protection",title:"Data Protection",section:"Legal Information",kind:"legal"},
  {path:"/legal/verify-official-site",title:"Verify the Official Website",section:"Legal Information",kind:"legal"}
];

export function resolveRoute(pathname) {
  const normalized = (pathname || "/").replace(/\/+$/, "") || "/";
  const requested = normalized.split("/").filter(Boolean);
  return routeInventory.find((route) => {
    const segments = route.path.split("/").filter(Boolean);
    return segments.length === requested.length && segments.every((segment, index) =>
      segment.startsWith(":") || segment === requested[index]
    );
  }) || null;
}

export const staticRoutes = routeInventory.filter((route) => !route.path.includes(":"));
