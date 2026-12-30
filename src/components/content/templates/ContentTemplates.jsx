import { useMemo, useState } from "react";

function Pending({ title, detail }) {
  return <section className="empty-collection">
    <span className="empty-collection-index">VERIFICATION REQUIRED</span>
    <h2>{title}</h2><p>{detail}</p>
    <p className="demo-label">Mock data — demonstration only</p>
  </section>;
}

export function ArticleTemplate({ article }) {
  if (!article) return <Pending title="No verified publication at this URL" detail="A publication requires its original headline, By PPU attribution, publication date, source URL, publication permission and media credits." />;
  const valid = article.byline === "By PPU" && article.publishedAt && article.sourceUrl;
  if (!valid) return <Pending title="Publication withheld pending provenance" detail="This record is missing mandatory By PPU attribution, original publication date or authoritative source URL." />;
  const figure = article.heroImage;
  const approvedFigure = figure && figure.rightsStatus === "approved" && figure.alt && figure.credit && figure.caption && figure.url;
  return <article className="article-template">
    <span className="eyebrow">{article.category || "PRESIDENTIAL PRESS UNIT"}</span>
    <h2>{article.title}</h2>
    <div className="article-byline"><span>By PPU</span><time dateTime={article.publishedAt}>{article.publishedAt}</time></div>
    {approvedFigure && <figure><img src={figure.url} alt={figure.alt} loading="lazy" /><figcaption>{figure.caption} · Credit: {figure.credit}</figcaption></figure>}
    {Array.isArray(article.body) && article.body.map((block, index) => {
      if (block.type === "heading") return <h3 key={index}>{block.text}</h3>;
      if (block.type === "quote") return <blockquote key={index}>{block.text}</blockquote>;
      if (block.type === "list") return <ul key={index}>{(block.items || []).map((item, i) => <li key={i}>{item}</li>)}</ul>;
      return <p key={index}>{block.text}</p>;
    })}
    <p className="record-meta"><a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">Open original source ↗</a></p>
  </article>;
}

export function CategoryTemplate({ items = [], kind = "media" }) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const years = useMemo(() => [...new Set(items.map(item => String(item.publishedAt || "").slice(0, 4)).filter(Boolean))].sort().reverse(), [items]);
  const filtered = items.filter(item => {
    const matchesText = (item.title || "").toLowerCase().includes(query.toLowerCase());
    const matchesYear = year === "all" || String(item.publishedAt || "").startsWith(year);
    return matchesText && matchesYear;
  });
  return <section className="category-template">
    <div className="collection-filters">
      <label>Search this archive<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search titles" /></label>
      <label>Year<select value={year} onChange={event => setYear(event.target.value)}><option value="all">All years</option>{years.map(value => <option key={value} value={value}>{value}</option>)}</select></label>
    </div>
    {filtered.length ? filtered.map(item => <article className="record-card" key={item.slug || item.title}>
      <h3>{item.title}</h3><p>{item.excerpt}</p><span>{kind === "media" ? "By PPU · " : ""}{item.publishedAt}</span>
    </article>) : <Pending title="No verified records in this archive" detail="Archive filters are ready, but no source-verified records have been loaded. Media publications also require By PPU attribution and rights metadata." />}
  </section>;
}

export function PastPresidentTemplate({ record }) {
  if (!record || record.verified !== true || !record.sourceUrl) return <Pending title="Historical profile pending verification" detail="A profile requires an approved biography, verified dates, an authoritative source and an approved portrait or text-only presentation." />;
  return <article className="record-detail"><h2>{record.name}</h2><p>{record.biography}</p><p className="record-meta"><a href={record.sourceUrl} target="_blank" rel="noopener noreferrer">Official biography source ↗</a></p></article>;
}

export function BillTemplate({ record }) {
  if (!record || record.verified !== true || !record.sourceUrl) return <Pending title="Assented Bill record pending" detail="A bill detail requires the official title, date assented, parliamentary or Gazette reference and source-backed attachment." />;
  return <article className="record-detail"><h2>{record.title}</h2><p>{record.summary}</p><dl><div><dt>Date assented</dt><dd>{record.dateAssented}</dd></div><div><dt>Status</dt><dd>{record.status}</dd></div></dl><a href={record.sourceUrl} target="_blank" rel="noopener noreferrer">Official bill record ↗</a></article>;
}

export function InitiativeTemplate({ record }) {
  if (!record || record.verified !== true || !record.sourceUrl) return <Pending title="Initiative detail pending verification" detail="Purpose, responsible office, beneficiaries, progress and outcomes are withheld until supported by authoritative sources and a review date." />;
  return <article className="record-detail"><h2>{record.title}</h2><p>{record.purpose}</p><p>{record.beneficiaries}</p><p>{record.progress}</p><a href={record.sourceUrl} target="_blank" rel="noopener noreferrer">Official initiative source ↗</a></article>;
}

export function GalleryTemplate({ items = [], type = "photo" }) {
  const approved = items.filter(item => item.rightsStatus === "approved" && item.alt && item.caption && item.credit && item.url);
  if (!approved.length) return <Pending title={type === "video" ? "No cleared videos are available" : "No cleared photographs are available"} detail="A gallery item needs an authentic official source, explicit reuse permission, descriptive alternative text, caption and credit. Videos also require captions or transcripts." />;
  return <div className="gallery-grid">{approved.map(item => <figure key={item.id || item.url}><img src={item.url} alt={item.alt} loading="lazy" /><figcaption>{item.caption} · Credit: {item.credit}</figcaption></figure>)}</div>;
}

export function CollectionTemplate({ items = [], kind = "record" }) {
  if (!items.length) return <Pending title="Verified records pending" detail="No records are published until the source, review date, current status and any reuse rights have been confirmed." />;
  const verified = kind === "media"
    ? items.filter(item => item.byline === "By PPU" && item.publishedAt && item.sourceUrl)
    : items.filter(item => item.verified === true && item.sourceUrl);
  return <CategoryTemplate items={verified} kind={kind} />;
}