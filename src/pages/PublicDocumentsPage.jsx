import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const publicDocuments = [
  { id: "client-charter", title: "State House Client Charter", publisher: "State House Uganda", type: "Client charter", period: "", summary: "The published statement of service commitments, expected standards and responsibilities towards the public.", sourceUrl: "https://statehouse.go.ug/state-house-client-charter-2025-2026-2029-2030", contextUrl: "/client-charter", contextLabel: "Concept reference page" },
  { id: "service-delivery-standards", title: "State House Service Delivery Standards 2025/26–2029/30", publisher: "State House Uganda", type: "Service delivery standards", period: "2025/26–2029/30", summary: "The published service standards for the institution over the period shown in the source title.", sourceUrl: "https://statehouse.go.ug/state-house-service-delivery-standards-2025-26-2029-30", contextUrl: "/service-delivery-standards", contextLabel: "Concept reference page" },
  { id: "strategic-plan", title: "State House Strategic Plan III 2025/26–2029/30", publisher: "State House Uganda", type: "Strategic plan", period: "2025/26–2029/30", summary: "The institutional planning reference for the period stated in its existing source-page title.", sourceUrl: "https://statehouse.go.ug/state-house-strategic-plan-iii-2025-26-2029-30", contextUrl: "/strategic-development-plan", contextLabel: "Concept reference page" },
  { id: "constitution", title: "Constitution of the Republic of Uganda — State House reference page", publisher: "State House Uganda", type: "Constitutional reference", period: "", summary: "A reference page describing the Constitution and selected provisions relevant to the Presidency and government.", sourceUrl: "https://statehouse.go.ug/the-constitution/", contextUrl: "/the-government/constitution", contextLabel: "Concept overview" }
];

const documentTypes = [...new Set(publicDocuments.map((document) => document.type))];

export function PublicDocumentsPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [period, setPeriod] = useState("all");
  const filteredDocuments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return publicDocuments.filter((document) => {
      const matchesQuery = !normalizedQuery || [document.title, document.publisher, document.type, document.period, document.summary].join(" ").toLowerCase().includes(normalizedQuery);
      const matchesType = type === "all" || document.type === type;
      const matchesPeriod = period === "all" || (period === "stated" && Boolean(document.period)) || (period === "unstated" && !document.period);
      return matchesQuery && matchesType && matchesPeriod;
    });
  }, [period, query, type]);
  const resetFilters = () => { setQuery(""); setType("all"); setPeriod("all"); };

  return (
    <div className="public-document-archive">
      <section className="document-archive-intro">
        <span className="eyebrow">ORIGINAL-PUBLISHER INDEX</span>
        <p>This index contains only document reference pages already recorded in this concept. The files themselves remain with their publishers. No PDF is hosted, generated or previewed here.</p>
      </section>
      <section className="document-archive-controls" aria-label="Filter public document references">
        <div className="document-filters">
          <label htmlFor="document-search">Search references
            <input id="document-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title, type or period" autoComplete="off" />
          </label>
          <label htmlFor="document-type">Document type
            <select id="document-type" value={type} onChange={(event) => setType(event.target.value)}>
              <option value="all">All types</option>
              {documentTypes.map((documentType) => <option key={documentType} value={documentType}>{documentType}</option>)}
            </select>
          </label>
          <label htmlFor="document-period">Planning period
            <select id="document-period" value={period} onChange={(event) => setPeriod(event.target.value)}>
              <option value="all">All periods</option>
              <option value="stated">Period stated in title/reference</option>
              <option value="unstated">Period not stated</option>
            </select>
          </label>
          <button className="button button-secondary" type="button" onClick={resetFilters}>Reset filters</button>
        </div>
        <p className="document-results-count" role="status" aria-live="polite">{filteredDocuments.length} {filteredDocuments.length === 1 ? "reference" : "references"} shown from {publicDocuments.length} recorded items.</p>
      </section>
      {filteredDocuments.length ? (
        <div className="document-grid">
          {filteredDocuments.map((document) => (
            <article className="document-card" key={document.id}>
              <div className="document-card-meta"><span>{document.type}</span>{document.period && <span>{document.period}</span>}</div>
              <h2>{document.title}</h2>
              <p>{document.summary}</p>
              <dl>
                <div><dt>Publisher</dt><dd>{document.publisher}</dd></div>
                <div><dt>Publication date</dt><dd>Not stated in this reference record</dd></div>
                <div><dt>File availability</dt><dd>Original publisher page only; no file is hosted by this concept</dd></div>
              </dl>
              <div className="document-card-actions">
                <a className="button button-primary document-open-button" href={document.sourceUrl} target="_blank" rel="noopener noreferrer">Open original publisher page (new tab) ↗</a>
                <Link className="document-context-link" to={document.contextUrl}>{document.contextLabel}</Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="document-empty-state" role="status">
          <span className="eyebrow">NO MATCHES</span>
          <h2>No document references match those filters.</h2>
          <p>Try a broader search or reset the filters to view every recorded reference.</p>
          <button className="button button-primary" type="button" onClick={resetFilters}>Show all references</button>
        </section>
      )}
      <p className="record-meta">A link to a publisher page is not a guarantee that a file is available there or that the page remains current. Verify the latest edition directly with the issuing institution.</p>
    </div>
  );
}
