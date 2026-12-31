import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import tableStyles from "./DataTable.module.css";

function isHttpsUrl(value){
 try{return new URL(value).protocol==="https:";}catch{return false;}
}
function isSafeAssetUrl(value){
 return typeof value==="string"&&(value.startsWith("/")||isHttpsUrl(value));
}
function Pending({title,detail}){
 return <section className="empty-collection"><span className="empty-collection-index">VERIFICATION REQUIRED</span><h2>{title}</h2><p>{detail}</p><p className="demo-label">Mock data — demonstration only</p></section>;
}
export function ArticleTemplate({article}){
 const [readingProgress,setReadingProgress]=useState(0);
 useEffect(()=>{
  if(!article)return undefined;
  const update=()=>{
   const max=document.documentElement.scrollHeight-window.innerHeight;
   setReadingProgress(max<=0?100:Math.min(100,Math.max(0,(window.scrollY/max)*100)));
  };
  update();
  window.addEventListener("scroll",update,{passive:true});
  window.addEventListener("resize",update);
  return ()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);};
 },[article]);
 if(!article)return <Pending title="No verified publication at this URL" detail="A publication requires its original headline, By PPU attribution, publication date, source URL, publication permission and media credits."/>;
 const valid=article.byline==="By PPU"&&article.publishedAt&&article.lastUpdated&&isHttpsUrl(article.sourceUrl);
 if(!valid)return <Pending title="Publication withheld pending provenance" detail="This record is missing mandatory By PPU attribution, original publication date or authoritative source URL."/>;
 const figure=article.heroImage;
 const approvedFigure=figure&&figure.rightsStatus==="approved"&&figure.alt&&figure.credit&&figure.caption&&figure.sourceUrl&&isHttpsUrl(figure.sourceUrl)&&isSafeAssetUrl(figure.url);
 const related=Array.isArray(article.related)?article.related:[];
 const attachments=Array.isArray(article.attachments)?article.attachments:[];
 const sections=Array.isArray(article.body)?article.body:[];
 return <article className="article-template">
  <progress className="article-reading-progress" max="100" value={readingProgress} aria-label="Article reading progress">{readingProgress}%</progress>
  <span className="eyebrow">{article.category||"PRESIDENTIAL PRESS UNIT"}</span>
  <h2>{article.title}</h2>
  <div className="article-byline"><span>By PPU</span><time dateTime={article.publishedAt}>{Number.isNaN(Date.parse(article.publishedAt))?article.publishedAt:new Intl.DateTimeFormat("en-GB",{dateStyle:"long",timeZone:"Africa/Kampala"}).format(new Date(article.publishedAt))}</time></div>
  <nav className="article-toc" aria-label="Article contents"><strong>On this page</strong><ol>{sections.filter(item=>item.type==="heading").map((item,index)=><li key={index}><a href={`#article-heading-${index}`}>{item.text}</a></li>)}</ol></nav>
  {approvedFigure&&<figure><img className="parallax-photo" src={figure.url} alt={figure.alt} loading="lazy"/><figcaption>{figure.caption} · Credit: {figure.credit} · <a href={figure.sourceUrl} target="_blank" rel="noopener noreferrer">Original media source ↗</a></figcaption></figure>}
  {sections.map((block,index)=>{
   if(block.type==="heading")return <h3 id={`article-heading-${sections.slice(0,index+1).filter(item=>item.type==="heading").length-1}`} key={index}>{block.text}</h3>;
   if(block.type==="quote")return <blockquote key={index}>{block.text}</blockquote>;
   if(block.type==="list")return <ul key={index}>{(block.items||[]).map((item,i)=><li key={i}>{item}</li>)}</ul>;
   return <p key={index}>{block.text}</p>;
  })}
  {attachments.length>0&&<section className="article-attachments"><h3>Attachments</h3>{attachments.map(file=><a key={file.url} href={file.url} target="_blank" rel="noopener noreferrer">{file.title||"Download attachment"} ↗</a>)}</section>}
  <p className="record-meta"><a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">Open original source ↗</a></p>
  {related.length>0&&<section className="article-related"><h3>Related publications</h3>{related.slice(0,3).map(item=><Link key={item.path} to={item.path}>{item.title}</Link>)}</section>}
  <ShareArticle title={article.title}/>
 </article>;
}
function ShareArticle({title}){
 const [manualUrl,setManualUrl]=useState("");
 const [message,setMessage]=useState("");
 const share=async()=>{
  const data={title,text:title,url:window.location.href};
  try{
   if(navigator.share){await navigator.share(data);setMessage("Share sheet opened.");}
   else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(data.url);setMessage("Link copied.");}
   else{setManualUrl(data.url);setMessage("Copy the link below.");}
  }catch(error){
   if(error.name==="AbortError")return;
   if(navigator.clipboard?.writeText){
    try{await navigator.clipboard.writeText(data.url);setMessage("Link copied.");}
    catch{setManualUrl(data.url);setMessage("Copy the link below.");}
   }else{setManualUrl(data.url);setMessage("Copy the link below.");}
  }
 };
 return <div className="article-share"><button className="share-button" type="button" onClick={share}>Share this publication</button>{message&&<p role="status">{message}</p>}{manualUrl&&<label>Copy this link<input readOnly value={manualUrl} onFocus={event=>event.target.select()}/></label>}</div>;
}
export function CategoryTemplate({items=[],kind="media"}){
 const[searchParams,setSearchParams]=useSearchParams();
 const query=searchParams.get("q")||"";
 const year=searchParams.get("year")||"all";
 const rawPage=Number(searchParams.get("page")||"1");
 const page=Number.isInteger(rawPage)&&rawPage>0?rawPage:1;
 const update=(key,value,resetPage=false)=>{
  const next=new URLSearchParams(searchParams);
  if(value&&value!=="all")next.set(key,value);else next.delete(key);
  if(resetPage)next.delete("page");
  setSearchParams(next,{replace:true});
 };
 const years=useMemo(()=>[...new Set(items.map(item=>String(item.publishedAt||"").slice(0,4)).filter(Boolean))].sort().reverse(),[items]);
 const filtered=items.filter(item=>(item.title||"").toLowerCase().includes(query.toLowerCase())&&(year==="all"||String(item.publishedAt||"").startsWith(year)));
 const pageSize=10,totalPages=Math.max(1,Math.ceil(filtered.length/pageSize));
 const effectivePage=Math.min(page,totalPages);
 useEffect(()=>{
  if(page!==effectivePage){
   const adjusted=new URLSearchParams(searchParams);
   adjusted.set("page",String(effectivePage));
   setSearchParams(adjusted,{replace:true});
  }
 },[page,effectivePage,searchParams,setSearchParams]);
 const paged=filtered.slice((effectivePage-1)*pageSize,effectivePage*pageSize);
 const previous=new URLSearchParams(searchParams);previous.set("page",String(Math.max(1,effectivePage-1)));
 const next=new URLSearchParams(searchParams);next.set("page",String(Math.min(totalPages,effectivePage+1)));
 const formatDate=(value)=>value&&!Number.isNaN(Date.parse(value))?new Intl.DateTimeFormat("en-GB",{dateStyle:"long",timeZone:"Africa/Kampala"}).format(new Date(value)):value;
 return <section className="category-template">
  <div className={tableStyles.filters}><label>Search this archive<input value={query} onChange={event=>update("q",event.target.value,true)} placeholder="Search titles"/></label><label>Year<select value={year} onChange={event=>update("year",event.target.value,true)}><option value="all">All years</option>{years.map(value=><option key={value} value={value}>{value}</option>)}</select></label></div>
  {paged.length?paged.map(item=><article className="record-card" key={item.slug||item.title}>
   <h3>{item.path?<Link to={item.path}>{item.title}</Link>:item.slug?<Link to={kind==="pastPresidents"?`/the-state-house/past-presidents/${item.slug}`:`/media-centre/${item.type||"news"}/${item.slug}`}>{item.title}</Link>:item.title}</h3>
   <p>{item.excerpt}</p><span>{kind==="media"?"By PPU · ":""}{formatDate(item.publishedAt)}</span>
  </article>):<Pending title="No verified records in this archive" detail="Archive filters are ready, but no source-verified records have been loaded. Media publications also require By PPU attribution and rights metadata."/>}
  {filtered.length>pageSize&&<nav className="pagination" aria-label="Archive pagination">{effectivePage>1?<Link rel="prev" to={`?${previous.toString()}`}>Previous</Link>:<span aria-disabled="true">Previous</span>}<span>Page {effectivePage} of {totalPages}</span>{effectivePage<totalPages?<Link rel="next" to={`?${next.toString()}`}>Next</Link>:<span aria-disabled="true">Next</span>}</nav>}
 </section>;
}
export function PastPresidentTemplate({record}){
 if(!record||record.verified!==true||!isHttpsUrl(record.sourceUrl)||!record.lastUpdated)return <Pending title="Historical profile pending verification" detail="A profile requires an approved biography, verified dates, an authoritative source and an approved portrait or text-only presentation."/>;
 return <article className="record-detail"><h2>{record.name}</h2><p>{record.biography}</p><p className="record-meta"><a href={record.sourceUrl} target="_blank" rel="noopener noreferrer">Official biography source ↗</a></p></article>;
}
export function BillTemplate({record}){
 if(!record||record.verified!==true||!isHttpsUrl(record.sourceUrl)||!record.lastUpdated)return <Pending title="Assented Bill record pending" detail="A bill detail requires the official title, date assented, parliamentary or Gazette reference and source-backed attachment."/>;
 return <article className="record-detail"><h2>{record.title}</h2><p>{record.summary}</p><dl><div><dt>Date assented</dt><dd>{record.dateAssented}</dd></div><div><dt>Status</dt><dd>{record.status}</dd></div></dl><a href={record.sourceUrl} target="_blank" rel="noopener noreferrer">Official bill record ↗</a></article>;
}
export function InitiativeTemplate({record}){
 if(!record||record.verified!==true||!isHttpsUrl(record.sourceUrl)||!record.lastUpdated)return <Pending title="Initiative detail pending verification" detail="Purpose, responsible office, beneficiaries, progress and outcomes are withheld until supported by authoritative sources and a review date."/>;
 return <article className="record-detail"><h2>{record.title}</h2><p>{record.purpose}</p><p>{record.beneficiaries}</p><p>{record.progress}</p><a href={record.sourceUrl} target="_blank" rel="noopener noreferrer">Official initiative source ↗</a></article>;
}
export function GalleryTemplate({items=[],type="photo"}){
 const approved=items.filter(item=>item.rightsStatus==="approved"&&item.alt&&item.caption&&item.credit&&item.sourceUrl&&isHttpsUrl(item.sourceUrl)&&isSafeAssetUrl(item.url)&&(type!=="video"||(item.captionsUrl||item.transcriptUrl)));
 if(!approved.length)return <Pending title={type==="video"?"No cleared videos are available":"No cleared photographs are available"} detail="A gallery item needs an authentic official source, explicit reuse permission, descriptive alternative text, caption and credit. Videos also require captions or a transcript."/>;
 return <div className="gallery-grid">{approved.map(item=><figure key={item.id||item.url}>
  {type==="video"?<><video controls preload="none" aria-label={item.alt}><source src={item.url}/>{item.captionsUrl&&<track kind="captions" src={item.captionsUrl} srcLang={item.captionLanguage||"en"} label="Captions" default/>}Your browser does not support embedded video.</video>{item.transcriptUrl&&<a href={item.transcriptUrl} target="_blank" rel="noopener noreferrer">Read video transcript ↗</a>}</>:<img className="parallax-photo" src={item.url} alt={item.alt} loading="lazy"/>}
  <figcaption>{item.caption} · Credit: {item.credit} · <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">Original media source ↗</a></figcaption>
 </figure>)}</div>;
}
function DownloadCsv({rows,filename}){
 const download=()=>{
  if(!rows.length)return;
  const fields=Object.keys(rows[0]);
  const quote=(value)=>'"'+String(value??"").replaceAll('"','""')+'"';
  const csv=[fields.map(quote).join(","),...rows.map(row=>fields.map(field=>quote(row[field])).join(","))].join("\\r\\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  const anchor=document.createElement("a");
  anchor.href=url;anchor.download=filename;anchor.click();
  URL.revokeObjectURL(url);
 };
 return <button type="button" className={tableStyles.download} disabled={!rows.length} onClick={download}>Download CSV</button>;
}

export function CabinetTable({items=[]}){
 const [query,setQuery]=useState("");
 const [portfolio,setPortfolio]=useState("all");
 const verified=items.filter(item=>item.verified===true&&isHttpsUrl(item.sourceUrl)&&item.lastUpdated&&item.name&&item.portfolio);
 const portfolios=[...new Set(verified.map(item=>item.portfolio))].sort();
 const filtered=verified.filter(item=>(item.name+" "+item.portfolio).toLowerCase().includes(query.toLowerCase())&&(portfolio==="all"||item.portfolio===portfolio));
 if(!verified.length)return <Pending title="Cabinet directory pending verification" detail="No minister, portfolio or appointment is displayed until an authoritative current Cabinet list is verified and dated." />;
 return <section className={tableStyles.section}>
  <div className="collection-filters">
   <label>Search Cabinet<input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search names or portfolios"/></label>
   <label>Portfolio<select value={portfolio} onChange={event=>setPortfolio(event.target.value)}><option value="all">All portfolios</option>{portfolios.map(value=><option key={value}>{value}</option>)}</select></label>
  </div>
  <DownloadCsv rows={filtered.map(({name,portfolio,role,sourceUrl})=>({name,portfolio,role,sourceUrl}))} filename="verified-cabinet.csv"/>
  <div className={tableStyles.scroll} data-scroll-region="table"><table className={tableStyles.table}><caption>Verified Cabinet records. Last updated dates and official source links are shown for each record.</caption><thead><tr><th scope="col">Official photograph</th><th scope="col">Name</th><th scope="col">Portfolio</th><th scope="col">Role</th><th scope="col">Source</th></tr></thead><tbody>{filtered.map(item=><tr key={item.id||item.name}><td>{item.photoUrl&&item.photoRightsStatus==="approved"&&item.photoAlt&&item.photoCredit&&isSafeAssetUrl(item.photoUrl)?<figure className="cabinet-photo"><img className="parallax-photo" src={item.photoUrl} alt={item.photoAlt} loading="lazy"/><figcaption>{item.photoCredit}</figcaption></figure>:"Official photograph pending"}</td><th scope="row">{item.name}</th><td>{item.portfolio}</td><td>{item.role||"Minister"}</td><td><a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">Official record ↗</a><small>{item.lastUpdated}</small></td></tr>)}</tbody></table></div>
  {!filtered.length&&<p>No Cabinet records match those filters.</p>}
 </section>;
}

export function AssentedBillsTable({items=[]}){
 const verified=items.filter(item=>item.verified===true&&isHttpsUrl(item.sourceUrl)&&item.lastUpdated&&item.title&&item.dateAssented);
 if(!verified.length)return <Pending title="Assented Bills index pending verification" detail="No Bill title, date assented or status is published until an authoritative Parliament or Gazette source is available." />;
 return <section className="verified-table-section">
  <DownloadCsv rows={verified.map(({title,dateAssented,status,sourceUrl})=>({title,dateAssented,status,sourceUrl}))} filename="verified-assented-bills.csv"/>
  <div className="table-scroll" data-scroll-region="table"><table className="data-table"><caption>Verified Bills assented to. Each record links to its original source.</caption><thead><tr><th scope="col">Bill</th><th scope="col">Date assented</th><th scope="col">Status</th><th scope="col">Last updated</th><th scope="col">Source</th></tr></thead><tbody>{verified.map(item=><tr key={item.id||item.slug||item.title}><th scope="row">{item.slug?<Link to={`/the-government/assented-bills/${item.slug}`}>{item.title}</Link>:item.title}</th><td>{item.dateAssented}</td><td>{item.status||"Assented"}</td><td>{item.lastUpdated}</td><td><a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">Official record ↗</a></td></tr>)}</tbody></table></div>
 </section>;
}

export function CollectionTemplate({items=[],kind="record"}){
 if(kind==="cabinet")return <CabinetTable items={items}/>;
 if(kind==="bills")return <AssentedBillsTable items={items}/>;
 if(!items.length)return <Pending title="Verified records pending" detail="No records are published until the source, review date, current status and any reuse rights have been confirmed."/>;
 const verified=kind==="media"?items.filter(item=>item.byline==="By PPU"&&item.publishedAt&&item.lastUpdated&&isHttpsUrl(item.sourceUrl)):items.filter(item=>item.verified===true&&item.lastUpdated&&isHttpsUrl(item.sourceUrl));
 return <CategoryTemplate items={verified} kind={kind}/>;
}