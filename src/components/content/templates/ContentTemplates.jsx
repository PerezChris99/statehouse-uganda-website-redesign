import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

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
 const valid=article.byline==="By PPU"&&article.publishedAt&&article.sourceUrl;
 if(!valid)return <Pending title="Publication withheld pending provenance" detail="This record is missing mandatory By PPU attribution, original publication date or authoritative source URL."/>;
 const figure=article.heroImage;
 const approvedFigure=figure&&figure.rightsStatus==="approved"&&figure.alt&&figure.credit&&figure.caption&&figure.url;
 const related=Array.isArray(article.related)?article.related:[];
 const attachments=Array.isArray(article.attachments)?article.attachments:[];
 const sections=Array.isArray(article.body)?article.body:[];
 return <article className="article-template">
  <progress className="article-reading-progress" max="100" value={readingProgress} aria-label="Article reading progress">{readingProgress}%</progress>
  <span className="eyebrow">{article.category||"PRESIDENTIAL PRESS UNIT"}</span>
  <h2>{article.title}</h2>
  <div className="article-byline"><span>By PPU</span><time dateTime={article.publishedAt}>{Number.isNaN(Date.parse(article.publishedAt))?article.publishedAt:new Intl.DateTimeFormat("en-GB",{dateStyle:"long",timeZone:"Africa/Kampala"}).format(new Date(article.publishedAt))}</time></div>
  <nav className="article-toc" aria-label="Article contents"><strong>On this page</strong><ol>{sections.filter(item=>item.type==="heading").map((item,index)=><li key={index}><a href={`#article-heading-${index}`}>{item.text}</a></li>)}</ol></nav>
  {approvedFigure&&<figure><img src={figure.url} alt={figure.alt} loading="lazy"/><figcaption>{figure.caption} · Credit: {figure.credit}</figcaption></figure>}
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
 const share=async()=>{
  const data={title,text:title,url:window.location.href};
  try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard)await navigator.clipboard.writeText(data.url);}
  catch(error){if(error.name!=="AbortError"&&navigator.clipboard)await navigator.clipboard.writeText(data.url);}
 };
 return <button className="share-button" type="button" onClick={share}>Share this publication</button>;
}
export function CategoryTemplate({items=[],kind="media"}){
 const[query,setQuery]=useState(""),[year,setYear]=useState("all"),[page,setPage]=useState(1);
 const years=useMemo(()=>[...new Set(items.map(item=>String(item.publishedAt||"").slice(0,4)).filter(Boolean))].sort().reverse(),[items]);
 const filtered=items.filter(item=>(item.title||"").toLowerCase().includes(query.toLowerCase())&&(year==="all"||String(item.publishedAt||"").startsWith(year)));
 const pageSize=10,totalPages=Math.max(1,Math.ceil(filtered.length/pageSize));
 const paged=filtered.slice((page-1)*pageSize,page*pageSize);
 return <section className="category-template">
  <div className="collection-filters"><label>Search this archive<input value={query} onChange={event=>{setQuery(event.target.value);setPage(1);}} placeholder="Search titles"/></label><label>Year<select value={year} onChange={event=>{setYear(event.target.value);setPage(1);}}><option value="all">All years</option>{years.map(value=><option key={value} value={value}>{value}</option>)}</select></label></div>
  {paged.length?paged.map(item=><article className="record-card" key={item.slug||item.title}>
   <h3>{item.path?<Link to={item.path}>{item.title}</Link>:item.slug?<Link to={`/media-centre/${item.type||"news"}/${item.slug}`}>{item.title}</Link>:item.title}</h3>
   <p>{item.excerpt}</p><span>{kind==="media"?"By PPU · ":""}{item.publishedAt}</span>
  </article>):<Pending title="No verified records in this archive" detail="Archive filters are ready, but no source-verified records have been loaded. Media publications also require By PPU attribution and rights metadata."/>}
  {filtered.length>pageSize&&<nav className="pagination" aria-label="Archive pagination"><button type="button" disabled={page===1} onClick={()=>setPage(value=>value-1)}>Previous</button><span>Page {page} of {totalPages}</span><button type="button" disabled={page===totalPages} onClick={()=>setPage(value=>value+1)}>Next</button></nav>}
 </section>;
}
export function PastPresidentTemplate({record}){
 if(!record||record.verified!==true||!record.sourceUrl)return <Pending title="Historical profile pending verification" detail="A profile requires an approved biography, verified dates, an authoritative source and an approved portrait or text-only presentation."/>;
 return <article className="record-detail"><h2>{record.name}</h2><p>{record.biography}</p><p className="record-meta"><a href={record.sourceUrl} target="_blank" rel="noopener noreferrer">Official biography source ↗</a></p></article>;
}
export function BillTemplate({record}){
 if(!record||record.verified!==true||!record.sourceUrl)return <Pending title="Assented Bill record pending" detail="A bill detail requires the official title, date assented, parliamentary or Gazette reference and source-backed attachment."/>;
 return <article className="record-detail"><h2>{record.title}</h2><p>{record.summary}</p><dl><div><dt>Date assented</dt><dd>{record.dateAssented}</dd></div><div><dt>Status</dt><dd>{record.status}</dd></div></dl><a href={record.sourceUrl} target="_blank" rel="noopener noreferrer">Official bill record ↗</a></article>;
}
export function InitiativeTemplate({record}){
 if(!record||record.verified!==true||!record.sourceUrl)return <Pending title="Initiative detail pending verification" detail="Purpose, responsible office, beneficiaries, progress and outcomes are withheld until supported by authoritative sources and a review date."/>;
 return <article className="record-detail"><h2>{record.title}</h2><p>{record.purpose}</p><p>{record.beneficiaries}</p><p>{record.progress}</p><a href={record.sourceUrl} target="_blank" rel="noopener noreferrer">Official initiative source ↗</a></article>;
}
export function GalleryTemplate({items=[],type="photo"}){
 const approved=items.filter(item=>item.rightsStatus==="approved"&&item.alt&&item.caption&&item.credit&&item.url);
 if(!approved.length)return <Pending title={type==="video"?"No cleared videos are available":"No cleared photographs are available"} detail="A gallery item needs an authentic official source, explicit reuse permission, descriptive alternative text, caption and credit. Videos also require captions or transcripts."/>;
 return <div className="gallery-grid">{approved.map(item=><figure key={item.id||item.url}><img src={item.url} alt={item.alt} loading="lazy"/><figcaption>{item.caption} · Credit: {item.credit}</figcaption></figure>)}</div>;
}
export function CollectionTemplate({items=[],kind="record"}){
 if(!items.length)return <Pending title="Verified records pending" detail="No records are published until the source, review date, current status and any reuse rights have been confirmed."/>;
 const verified=kind==="media"?items.filter(item=>item.byline==="By PPU"&&item.publishedAt&&item.sourceUrl):items.filter(item=>item.verified===true&&item.sourceUrl);
 return <CategoryTemplate items={verified} kind={kind}/>;
}