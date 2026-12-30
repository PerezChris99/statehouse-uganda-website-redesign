import { useEffect, useMemo } from "react";
import { Link, useLocation, matchPath } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PageHeader } from "../components/content/PageHeader.jsx";
import { routeInventory,staticRoutes } from "../routes.js";
import { officialFacts,sectionDescriptions,legalContent } from "../content.js";

function SourceState({status="SOURCE REVIEW REQUIRED"}){
 return <div className="source-state"><strong>{status}</strong><p>Content is not represented as an official record until its source, publication date, review date and rights status are verified.</p><small>Concept page reviewed 30 December 2026 · No claim of official approval.</small></div>;
}
function PageIntro({children}){return <div className="page-intro"><p>{children}</p></div>;}
function EmptyCollection({title,detail}){
 return <section className="empty-collection"><span className="empty-collection-index">RECORDS NOT LOADED</span><h2>{title}</h2><p>{detail}</p><p className="demo-label">Mock data — demonstration only</p></section>;
}
function LegalPage({route}){
 const content=legalContent[route.path];
 if(!content)return <EmptyCollection title="Legal content pending" detail="The legal page requires final legal review before it is represented as an approved policy." />;
 return <><PageIntro>{content.summary}</PageIntro><div className="legal-toc"><strong>On this page</strong><ol>{content.sections.map(([title],i)=><li key={title}><a href={`#legal-section-${i}`}>{title}</a></li>)}</ol></div>{content.sections.map(([title,body],i)=><section className="content-section" id={`legal-section-${i}`} key={title}><h2>{title}</h2><p>{body}</p></section>)}<p className="record-meta">Last updated: 30 December 2026 · Applies to this concept prototype only.</p></>;
}
function ContactPage({protocol=false}){
 return <><PageIntro>{protocol?"This page explains the boundary of the concept. Official visits and appointments are managed by the responsible State House offices; this site cannot request or schedule them.":"Official contact details supplied for reference. This demonstration does not receive messages or forward requests to State House."}</PageIntro>
  <section className="content-section"><h2>{protocol?"Protocol information":"Official contact details"}</h2><dl className="facts-list">{officialFacts.map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.href?<a href={f.href}>{f.value}</a>:f.value}</dd></div>)}</dl></section>
  <section className="content-section"><h2>Official social channels</h2><p>The supplied brief identifies X, Instagram, YouTube, TikTok and Flickr. Account URLs are not reproduced until verified against the official website.</p><p>{["X","Instagram","YouTube","TikTok","Flickr"].join(" · ")}</p></section>
  <div className="safety-callout"><strong>Demonstration only — no request is submitted.</strong><p>This page contains no contact form, protocol form, appointment request or data submission endpoint. Use the verified official website for real enquiries.</p><a href="https://statehouse.go.ug/" target="_blank" rel="noopener noreferrer">Visit the official State House domain ↗</a></div>
 </>;
}
function StateHouseOverview(){
 return <><PageIntro>The State House Service Delivery Standards 2025/26–2029/30 identify Articles 98, 99 and 108 of the Constitution as provisions for the Presidency and describe the support mandate as follows.</PageIntro><section className="content-section"><h2>Mandate</h2><p>To cater for the security, welfare and facilitation of H.E. the President, H.E. the Vice President and their immediate families, through logistical support that enables the President to uphold the Constitution, promote the welfare of citizens and protect the territorial integrity of Uganda.</p></section><section className="content-section"><h2>Vision</h2><blockquote className="institutional-quote">“An effective and efficient Presidency responsive to the needs of the people.”</blockquote></section><section className="content-section"><h2>Mission</h2><blockquote className="institutional-quote">“To provide support, at all times, to the Presidency in order to facilitate effective and efficient performance of its Constitutional and administrative responsibilities.”</blockquote></section><section className="content-section"><h2>Documented core value</h2><p>Impartiality.</p></section><SourceState status="SOURCE METADATA TO BE CONFIRMED AGAINST THE OFFICIAL SDS DOCUMENT"/></>;
}
function InitiativeList(){
 const names=["Presidential Initiative on Skilling the Girl/Boy Child (PISGBC)","Presidential Industrial Skilling Hubs","Parish Development Model (PDM)","State House Investors Protection Unit (SHIPU)","State House Local Content Unit","State House Anti-Corruption Unit (SH-ACU)"];
 return <><PageIntro>Initiative names below are included from the supplied project brief. Descriptions, beneficiaries, progress figures and programme outcomes are not populated without source records.</PageIntro><div className="record-list">{names.map((name)=><article className="record-card" key={name}><h2>{name}</h2><p>Purpose, responsible office, current status and outcome information pending authoritative verification.</p><span>Source verification required</span></article>)}</div></>;
}
function PrioritiesList(){
 const names=["National Development Plan IV (NDP IV)","Uganda Vision 2040","Tenfold Growth Strategy","NRM Manifesto 2026–2031"];
 return <><PageIntro>Framework names are reproduced from the supplied brief. Each detail page needs the actual official document, applicable dates, responsible institution and current status before publication.</PageIntro><div className="record-list">{names.map(name=><article className="record-card" key={name}><h2>{name}</h2><p>Official summary and status pending source verification.</p><span>Source verification required</span></article>)}</div></>;
}
function Sitemap(){
 const groups=useMemo(()=>routeInventory.reduce((acc,route)=>{(acc[route.section]??=[]).push(route);return acc;},{}),[]);
 return <div className="sitemap-grid">{Object.entries(groups).map(([section,items])=><section key={section}><h2>{section}</h2>{items.map(item=><Link key={item.path} to={item.path}>{item.title}{item.path.includes(":")?" (detail template)":""}</Link>)}</section>)}</div>;
}
function SearchResults({query}){
 const results=staticRoutes.filter(route=>(route.title+" "+route.path+" "+route.section).toLowerCase().includes(query.toLowerCase()));
 return <><PageIntro>Search is currently limited to the route catalogue. A verified content search index has not been connected.</PageIntro><h2>Results {query&&`for “${query}”`}</h2>{query&&!results.length?<p>No route matches that query.</p>:<div className="record-list">{results.map(route=><Link className="record-card search-result" key={route.path} to={route.path}><h3>{route.title}</h3><span>{route.section} · {route.path}</span></Link>)}</div>}</>;
}
function GenericPage({route,search}){
 const description=sectionDescriptions[route.path]||"This route is part of the supplied information architecture. Its content is being held until authoritative records and publication permissions are available.";
 if(route.path==="/the-state-house/overview"||route.path==="/the-state-house")return <StateHouseOverview/>;
 if(route.path==="/presidential-initiatives")return <InitiativeList/>;
 if(route.path==="/national-priorities")return <PrioritiesList/>;
 if(route.kind==="contact")return <ContactPage/>;
 if(route.kind==="protocol")return <ContactPage protocol/>;
 if(route.kind==="sitemap")return <Sitemap/>;
 if(route.kind==="search")return <SearchResults query={new URLSearchParams(search).get("q")||""}/>;
 if(route.kind==="legal")return <LegalPage route={route}/>;
 if(route.kind==="profile")return <><PageIntro>{description}</PageIntro><EmptyCollection title="Official profile pending verification" detail="A profile will be published only when an authoritative biography, current role record and approved official portrait or a clear text-only alternative are available."/><SourceState/></>;
 if(route.kind==="pastPresident"||route.kind==="bill"||route.kind==="initiative")return <><PageIntro>{description}</PageIntro><EmptyCollection title="Detail record not available" detail="This detail route is reserved for a verified source record. No name, biography, bill date, quotation or outcome is fabricated."/><SourceState/></>;
 if(route.kind==="article")return <><PageIntro>Media detail pages are reserved for verified publications. No article has been created from a search snippet or an unverified draft.</PageIntro><EmptyCollection title="No verified publication at this URL" detail="A real media record must include its original headline, By PPU attribution, publication date, authoritative source, full-text permission and image credits where applicable."/><SourceState/></>;
 if(route.kind==="gallery"||route.kind==="mediaHub"||route.kind==="mediaList"||route.kind==="category")return <><PageIntro>{description}</PageIntro><EmptyCollection title="No cleared media items are available" detail="Official photographs and videos will appear only after source, caption, credit, accessibility text and reuse rights have been recorded. No stock or AI-generated portraits are used."/><div className="media-requirements"><h2>Publication requirements</h2><ul><li>By PPU attribution for news, speeches, statements and releases.</li><li>Original publication date and source URL.</li><li>Authentic media with caption, photographer credit and permission record.</li><li>Transcripts or captions for video and accessible alternatives.</li></ul></div></>;
 if(route.kind==="collection")return <><PageIntro>{description}</PageIntro><EmptyCollection title="Verified records pending" detail="The collection remains empty until current authoritative source records are available. No official names, bills, statistics or biographies are invented."/><SourceState/></>;
 if(route.kind==="document")return <><PageIntro>{description}</PageIntro><EmptyCollection title="Official document required" detail="The actual document must be supplied or verified before this page can quote its content or offer a download. No sample PDF is presented as genuine."/><SourceState/></>;
 if(route.path==="/state-house-anti-corruption-unit")return <><PageIntro>{description}</PageIntro><div className="safety-callout"><p>Use the official external channel for authoritative information.</p><a href="https://sh-acu.go.ug/" target="_blank" rel="noopener noreferrer">Open State House Anti-Corruption Unit website ↗</a></div></>;
 if(route.kind==="faq")return <><PageIntro>Frequently asked questions about this independent concept.</PageIntro><div className="faq-list"><details><summary>Is this the official State House website?</summary><p>No. This is an independent concept prototype and is not affiliated with or endorsed by State House or the Government of Uganda.</p></details><details><summary>Can I submit an appointment or service request?</summary><p>No. No contact, appointment, protocol, payment or citizen case workflow is provided.</p></details><details><summary>Where can I find official information?</summary><p>Use the source links on this site and verify records directly at the responsible institution's official domain.</p></details><details><summary>Why are biographies and media records missing?</summary><p>Authentic source records and reuse permissions have not been supplied for this build. They are withheld rather than fabricated.</p></details></div></>;
 return <><PageIntro>{description}</PageIntro><SourceState/></>;
}

export function RoutePage(){
 const location=useLocation();
 const {i18n,t}=useTranslation();
 const route=routeInventory.find((item)=>matchPath({path:item.path,end:true},location.pathname));
 const title=route?.title||"Page not found";
 const section=route?.section||"Information";
 const lead=route?(sectionDescriptions[route.path]||"Institutional information presented in a clear, source-first format."):"The requested page is not part of this demonstration's route inventory.";
 useEffect(()=>{
  document.title=route?`${title} | State House Uganda — Independent Concept`:"Page not found | State House Uganda — Independent Concept";
  const description=document.querySelector('meta[name="description"]');
  if(description)description.setAttribute("content",lead);
 },[title,lead,route]);
 if(!route)return <><PageHeader section="404 · NOT FOUND" title="Page not found" lead={lead}/><div className="container route-content"><p>Check the address or use the site map to find a page.</p><Link className="button button-primary" to="/sitemap">Open the site map</Link></div></>;
 return <><PageHeader section={section} title={title} lead={lead} breadcrumbs={[section]}/><div className="container route-layout"><article className="route-content">
  {i18n.language!=="en"&&<div className="translation-notice" role="note">{t("translationPending")}</div>}
  <GenericPage route={route} search={location.search}/>
  <p className="record-meta">Project record last reviewed: 30 December 2026. Official source publication dates are shown only when available from the source record.</p>
 </article><aside className="route-aside"><div><span className="eyebrow">INDEPENDENT CONCEPT</span><h2>Source first. No fabricated records.</h2><p>Official records and services remain with their original publishers.</p><Link to="/legal/disclaimer">Read the disclaimer →</Link></div><div><span className="eyebrow">RELATED ROUTES</span>{staticRoutes.filter((item)=>item.section===section&&item.path!==route.path).slice(0,8).map(item=><Link key={item.path} to={item.path}>{item.title}</Link>)}</div></aside></div></>;
}
