import { useEffect, useMemo } from "react";
import { Link, useLocation, matchPath } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PageHeader } from "../components/content/PageHeader.jsx";
import { DemoCollection } from "../components/content/templates/DemoCollection.jsx";
import { DemoDetail } from "../components/content/templates/DemoDetail.jsx";
import { routeInventory,staticRoutes } from "../routes.js";
import { useDemoResource } from "../hooks/useDemoResource.js";
import { officialFacts,sectionDescriptions,legalContent } from "../content.js";
import {
  PresidencyHub, StateHouseHub, StateHouseOverviewPage, StateHouseHistoryPage,
  StateHouseAdministrationPage, PresidentProfilePage, VicePresidentProfilePage,
  FirstLadyProfilePage, GovernmentHubPage, ConstitutionPage, CabinetPage,
  ExecutivePage, LegislaturePage, JudiciaryPage, NationalPrioritiesPage,
  InitiativesPage, MediaCentreHubPage, PublicInformationHubPage, AboutUgandaPage,
  PrimeMinisterPage, AssentedBillsPage, PastPresidentsPage, DocumentReferencePage
} from "./InstitutionalPages.jsx";
import { InstitutionalAtlasPage } from "./InstitutionalAtlasPage.jsx";
import { PublicDocumentsPage } from "./PublicDocumentsPage.jsx";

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
  <section className="content-section demo-form-section"><h2>{protocol?"Protocol request — demonstration layout":"Contact form — demonstration layout"}</h2><div className="safety-callout"><strong>Demonstration only — inputs are disabled.</strong><p>This mock layout accepts no real personal data, sends nothing and stores nothing. Use the official State House channel for actual requests.</p></div>
   <form className="demo-form" aria-describedby="demo-form-note">
    <fieldset disabled>
     <label>{protocol?"Visitor name":"Name"}<input placeholder="Disabled demonstration field"/></label>
     <label>Email address<input type="email" placeholder="Disabled demonstration field"/></label>
     {protocol&&<label>Proposed visit date<input type="date"/></label>}
     <label>{protocol?"Purpose of visit":"Message"}<textarea rows="4" placeholder="Disabled demonstration field"/></label>
     <button className="button button-primary" type="button" disabled>{protocol?"Submit protocol request":"Send message"}</button>
    </fieldset>
    <p id="demo-form-note">All controls are disabled. No submission endpoint is connected.</p>
   </form>
  </section>
  <div className="safety-callout"><strong>Official channel</strong><p>For real enquiries, verify the destination on the official State House domain before sharing any information.</p><a href="https://statehouse.go.ug/" target="_blank" rel="noopener noreferrer">Visit the official State House domain ↗</a></div>
 </>;
}
function StateHouseOverview(){
 return <><PageIntro>The State House Service Delivery Standards 2025/26–2029/30 identify Articles 98, 99 and 108 of the Constitution as provisions for the Presidency and describe the support mandate as follows.</PageIntro><section className="content-section"><h2>Mandate</h2><p>To cater for the security, welfare and facilitation of H.E. the President, H.E. the Vice President and their immediate families, through logistical support that enables the President to uphold the Constitution, promote the welfare of citizens and protect the territorial integrity of Uganda.</p></section><section className="content-section"><h2>Vision</h2><blockquote className="institutional-quote">“An effective and efficient Presidency responsive to the needs of the people.”</blockquote></section><section className="content-section"><h2>Mission</h2><blockquote className="institutional-quote">“To provide support, at all times, to the Presidency in order to facilitate effective and efficient performance of its Constitutional and administrative responsibilities.”</blockquote></section><section className="content-section"><h2>Documented core value</h2><p>Impartiality.</p></section><SourceState status="SOURCE METADATA TO BE CONFIRMED AGAINST THE OFFICIAL SDS DOCUMENT"/></>;
}
function InitiativeList(){
 const items=[
  ["Presidential Initiative on Skilling the Girl/Boy Child (PISGBC)","pisgbc"],
  ["Presidential Industrial Skilling Hubs","presidential-industrial-skilling-hubs"],
  ["Parish Development Model (PDM)","parish-development-model"],
  ["State House Investors Protection Unit (SHIPU)","shipu"],
  ["State House Local Content Unit","local-content-unit"],
  ["State House Anti-Corruption Unit (SH-ACU)","sh-acu"]
 ];
 return <><PageIntro>Initiative names below are included from the supplied project brief. Descriptions, beneficiaries, progress figures and programme outcomes are not populated without source records.</PageIntro><div className="record-list">{items.map(([name,slug])=><article className="record-card" key={slug}><h2><Link to={`/presidential-initiatives/${slug}`}>{name}</Link></h2><p>Purpose, responsible office, current status and outcome information pending authoritative verification.</p><span>Source verification required</span></article>)}</div><h2>Source-verified initiative records</h2><DemoCollection endpoint="/api/v1/initiatives" kind="record"/></>;
}
function PrioritiesList(){
 const names=["National Development Plan IV (NDP IV)","Uganda Vision 2040","Tenfold Growth Strategy","NRM Manifesto 2026–2031"];
 return <><PageIntro>Framework names are reproduced from the supplied brief. Each detail page needs the actual official document, applicable dates, responsible institution and current status before publication.</PageIntro><div className="record-list">{names.map(name=><article className="record-card" key={name}><h2>{name}</h2><p>Official summary and status pending source verification.</p><span>Source verification required</span></article>)}</div><h2>Source-verified records</h2><DemoCollection endpoint="/api/v1/national-priorities" kind="record"/></>;
}
function GovernmentHub(){
 const links=[
  ["Cabinet","/the-government/cabinet"],["Prime Minister","/the-government/prime-minister"],
  ["Constitution","/the-government/constitution"],["Assented Bills","/the-government/assented-bills"],
  ["Executive","/the-government/executive"],["Judiciary","/the-government/judiciary"],
  ["Legislature","/the-government/legislature"]
 ];
 return <><PageIntro>Explore the constitutional institutions and public records identified in this concept route inventory. Officeholder and legislative records are shown only after authoritative verification.</PageIntro><div className="feature-grid">{links.map(([label,to],index)=><Link className="feature-card" to={to} key={to}><span className="feature-number">0{index+1}</span><h3>{label}</h3><p>Institutional overview and verified public information.</p><span className="card-link">Explore section →</span></Link>)}</div></>;
}

function Sitemap(){
 const groups=useMemo(()=>routeInventory.reduce((acc,route)=>{(acc[route.section]??=[]).push(route);return acc;},{}),[]);
 return <div className="sitemap-grid">{Object.entries(groups).map(([section,items])=><section key={section}><h2>{section}</h2>{items.map(item=>item.path.includes(":")?<p key={item.path}>{item.title} — dynamic detail route</p>:<Link key={item.path} to={item.path}>{item.title}</Link>)}</section>)}</div>;
}
function SearchResults({query}){
 const {status,payload,error}=useDemoResource(query?`/api/v1/search?q=${encodeURIComponent(query)}`:null);
 const routes=staticRoutes.filter(route=>(route.title+" "+route.path+" "+route.section).toLowerCase().includes(query.toLowerCase()));
 const contentResults=payload?.data?.results||[];
 return <>
  <PageIntro>Search matches the local route directory and, when configured, the demonstration content index. API results are marked as mock data and are never treated as official records.</PageIntro>
  <h2>Page results {query&&`for “${query}”`}</h2>
  {routes.length?<div className="record-list">{routes.map(route=><Link className="record-card search-result" key={route.path} to={route.path}><h3>{route.title}</h3><span>{route.section} · {route.path}</span></Link>)}</div>:<p>No page routes match this query.</p>}
  <h2>Content results</h2>
  {status==="loading"&&<p role="status">Searching the demonstration content index…</p>}
  {status==="error"&&<p role="status">The mock content search service is not connected. Page results above remain available. {error?.message}</p>}
  {status==="success"&&payload?.isDemo===true&&contentResults.length===0&&<p>No source-verified content records are loaded for this demonstration.</p>}
  {contentResults.length>0&&<div className="record-list">{contentResults.map(item=>item.path?<Link className="record-card search-result" key={item.id||item.path} to={item.path}><h3>{item.title}</h3><p>{item.excerpt}</p><span>{item.type} · {item.publishedAt}</span></Link>:<article className="record-card" key={item.id||item.title}><h3>{item.title}</h3><p>{item.excerpt}</p><span>Mock data — demonstration only</span></article>)}</div>}
 </>;
}
function GenericPage({route,search,params}){
 const description=sectionDescriptions[route.path]||"This route is part of the supplied information architecture. Its content is being held until authoritative records and publication permissions are available.";
 const slug=params?.slug;
 const dedicatedPages={
  "/about-uganda":AboutUgandaPage,
  "/the-presidency":PresidencyHub,
  "/the-state-house":StateHouseHub,
  "/the-state-house/overview":StateHouseOverviewPage,
  "/the-state-house/history":StateHouseHistoryPage,
  "/the-state-house/administration":StateHouseAdministrationPage,
  "/the-state-house/past-presidents":PastPresidentsPage,
  "/the-president":PresidentProfilePage,
  "/the-vice-president":VicePresidentProfilePage,
  "/the-first-lady":FirstLadyProfilePage,
  "/the-government":GovernmentHubPage,
  "/the-government/institutional-atlas":InstitutionalAtlasPage,
  "/the-government/prime-minister":PrimeMinisterPage,
  "/the-government/constitution":ConstitutionPage,
  "/the-government/cabinet":CabinetPage,
  "/the-government/assented-bills":AssentedBillsPage,
  "/the-government/executive":ExecutivePage,
  "/the-government/legislature":LegislaturePage,
  "/the-government/judiciary":JudiciaryPage,
  "/national-priorities":NationalPrioritiesPage,
  "/presidential-initiatives":InitiativesPage,
  "/media-centre":MediaCentreHubPage,
  "/public-information":PublicInformationHubPage,
  "/public-information/documents":PublicDocumentsPage,
  "/client-charter":()=> <DocumentReferencePage kind="charter"/>,
  "/service-delivery-standards":()=> <DocumentReferencePage kind="standards"/>,
  "/strategic-development-plan":()=> <DocumentReferencePage kind="strategy"/>
 };
 const DedicatedPage=dedicatedPages[route.path];
 if(DedicatedPage)return <DedicatedPage/>;
 if(route.path==="/the-government")return <GovernmentHub/>;
 if(route.path==="/presidential-initiatives")return <InitiativeList/>;
 if(route.path==="/national-priorities")return <PrioritiesList/>;
 if(route.kind==="contact")return <ContactPage/>;
 if(route.kind==="protocol")return <ContactPage protocol/>;
 if(route.kind==="sitemap")return <Sitemap/>;
 if(route.kind==="search")return <SearchResults query={new URLSearchParams(search).get("q")||""}/>;
 if(route.kind==="legal")return <LegalPage route={route}/>;
 if(route.kind==="profile"){
  const presidentialProfile=["/the-president","/the-vice-president","/the-first-lady"].includes(route.path);
  return <><PageIntro>{description}</PageIntro><EmptyCollection title="Official profile pending verification" detail="A profile will be published only when an authoritative biography, current role record and approved official portrait or a clear text-only alternative are available."/>{presidentialProfile&&<DemoCollection endpoint="/api/v1/presidents" kind="record"/>}<SourceState/></>;
 }
 if(route.kind==="pastPresident")return <><PageIntro>{description}</PageIntro><DemoDetail endpoint={`/api/v1/past-presidents/${encodeURIComponent(slug||"")}`} kind="pastPresident"/></>;
 if(route.kind==="bill")return <><PageIntro>{description}</PageIntro><DemoDetail endpoint={`/api/v1/assented-bills/${encodeURIComponent(slug||"")}`} kind="bill"/></>;
 if(route.kind==="initiative")return <><PageIntro>{description}</PageIntro><DemoDetail endpoint={`/api/v1/initiatives/${encodeURIComponent(slug||"")}`} kind="initiative"/></>;
 if(route.kind==="article")return <><PageIntro>Media detail pages are rendered only from source-verified Presidential Press Unit records.</PageIntro><DemoDetail endpoint={`/api/v1/posts/${encodeURIComponent(slug||"")}`} kind="article"/></>;
 if(route.kind==="gallery")return <><PageIntro>{description}</PageIntro><DemoCollection endpoint={`/api/v1/media?type=${route.path.endsWith("/videos")?"video":"photo"}`} kind={route.path.endsWith("/videos")?"video":"photo"}/></>;
 if(route.kind==="mediaHub"||route.kind==="mediaList"||route.kind==="category"){
  const endpoint=route.kind==="category"?`/api/v1/posts?category=${encodeURIComponent(slug||"")}`: `/api/v1/posts?type=${encodeURIComponent(route.path.split("/").pop()==="media-centre"?"all":route.path.split("/").pop())}`;
  return <><PageIntro>{description}</PageIntro><div className="media-category-links"><Link to="/media-centre/news">News</Link><Link to="/media-centre/speeches">Speeches</Link><Link to="/media-centre/presidential-statements">Presidential Statements</Link><Link to="/media-centre/press-releases">Press Releases</Link><Link to="/media-centre/photos">Photos</Link><Link to="/media-centre/videos">Videos</Link></div><DemoCollection endpoint={endpoint} kind="media"/><div className="media-requirements"><h2>Publication requirements</h2><ul><li>By PPU attribution for news, speeches, statements and releases.</li><li>Original publication date and authoritative source URL.</li><li>Authentic media with caption, photographer credit and permission record.</li><li>Transcripts or captions for video and accessible alternatives.</li></ul></div></>;
 }
 if(route.kind==="collection"){
  const collections={
   "/the-state-house/past-presidents":{endpoint:"/api/v1/past-presidents",kind:"pastPresidents"},
   "/the-government/cabinet":{endpoint:"/api/v1/cabinet",kind:"cabinet"},
   "/the-government/assented-bills":{endpoint:"/api/v1/assented-bills",kind:"bills"}
  };
  const collection=collections[route.path]||{endpoint:"/api/v1/site",kind:"record"};
  return <><PageIntro>{description}</PageIntro><DemoCollection endpoint={collection.endpoint} kind={collection.kind}/><SourceState/></>;
 }
 if(route.kind==="document"){
  const documents={
   "/client-charter":{url:"https://statehouse.go.ug/state-house-client-charter-2025-2026-2029-2030",label:"Open the State House Client Charter on the official website"},
   "/service-delivery-standards":{url:"https://statehouse.go.ug/state-house-service-delivery-standards-2025-26-2029-30",label:"Open the State House Service Delivery Standards on the official website"},
   "/strategic-development-plan":{url:"https://statehouse.go.ug/state-house-strategic-plan-iii-2025-26-2029-30",label:"Open the State House Strategic Plan III on the official website"}
  };
  const document=documents[route.path];
  return <><PageIntro>{description}</PageIntro><EmptyCollection title="Official document summary pending" detail="The actual published document is held by the official State House website. This concept does not generate sample documents or reproduce unverified text."/><div className="safety-callout"><strong>Original publisher</strong><p>The linked page is on the official State House domain. The source publisher remains responsible for its document and current version.</p>{document&&<a href={document.url} target="_blank" rel="noopener noreferrer">{document.label} ↗</a>}</div><SourceState/></>;
 }
 if(route.path==="/state-house-anti-corruption-unit")return <><PageIntro>{description}</PageIntro><div className="safety-callout"><p>Use the official external channel for authoritative information.</p><a href="https://sh-acu.go.ug/" target="_blank" rel="noopener noreferrer">Open State House Anti-Corruption Unit website ↗</a></div></>;
 if(route.kind==="faq")return <><PageIntro>Frequently asked questions about this independent concept.</PageIntro><div className="faq-list"><details><summary>Is this the official State House website?</summary><p>No. This is an independent concept prototype and is not affiliated with or endorsed by State House or the Government of Uganda.</p></details><details><summary>Can I submit an appointment or service request?</summary><p>No. No contact, appointment, protocol, payment or citizen case workflow is provided.</p></details><details><summary>Where can I find official information?</summary><p>Use the source links on this site and verify records directly at the responsible institution's official domain.</p></details><details><summary>Why are biographies and media records missing?</summary><p>Authentic source records and reuse permissions have not been supplied for this build. They are withheld rather than fabricated.</p></details></div></>;
 return <><PageIntro>{description}</PageIntro><SourceState/></>;
}

export function RoutePage(){
 const location=useLocation();
 const {i18n,t}=useTranslation();
 const routeMatch=routeInventory.map((item)=>({item,match:matchPath({path:item.path,end:true},location.pathname)})).find(result=>result.match);
 const route=routeMatch?.item;
 const params=routeMatch?.match?.params||{};
 const title=route?.title||"Page not found";
 const section=route?.section||"Information";
 const lead=route?(sectionDescriptions[route.path]||"Institutional information presented in a clear, source-first format."):"The requested page is not part of this demonstration's route inventory.";
 useEffect(()=>{
  document.title=route?`${title} | State House Uganda — Independent Concept`:"Page not found | State House Uganda — Independent Concept";
  const description=document.querySelector('meta[name="description"]');
  if(description)description.setAttribute("content",lead);
 },[title,lead,route]);
 if(!route)return <><PageHeader section="404 · NOT FOUND" title="Page not found" lead={lead}/><div className="container route-content"><p>Check the address or use the site map to find a page.</p><Link className="button button-primary" to="/sitemap">Open the site map</Link></div></>;
 return <><PageHeader section={section} title={title} lead={lead} breadcrumbs={[section]}/><div className="container route-layout"><article className="route-content" data-page-kind={route.kind} data-route={route.path}>
  {i18n.language!=="en"&&<div className="translation-notice" role="note">{t("translationPending")}</div>}
  <GenericPage route={route} search={location.search} params={params}/>
  <p className="record-meta">Project record last reviewed: 30 December 2026. Official source publication dates are shown only when available from the source record.</p>
 </article><aside className="route-aside"><div><span className="eyebrow">INDEPENDENT CONCEPT</span><h2>Source first. No fabricated records.</h2><p>Official records and services remain with their original publishers.</p><Link to="/legal/disclaimer">Read the disclaimer →</Link></div><div><span className="eyebrow">RELATED ROUTES</span>{staticRoutes.filter((item)=>item.section===section&&item.path!==route.path).slice(0,8).map(item=><Link key={item.path} to={item.path}>{item.title}</Link>)}</div></aside></div></>;
}
