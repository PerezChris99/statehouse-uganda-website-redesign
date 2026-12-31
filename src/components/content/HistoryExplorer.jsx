import { useMemo, useState } from "react";

const historyEvents = [
  { id: "entebbe-residence", period: "before-1962", dateLabel: "Before 1962", title: "Entebbe residence", summary: "The official history describes the Entebbe residence as predating Independence and serving as the colonial Governor’s residence. Sir Walter Coutts is identified by the source as its last Governor-occupant." },
  { id: "independence", period: "1962", dateLabel: "1962", title: "Independence", summary: "Uganda became independent. The Entebbe residence and the Nakasero State Lodge continued to form part of the history of the presidential residences." },
  { id: "entebbe-state-house", period: "1966", dateLabel: "1966", title: "Entebbe as State House", summary: "The source records that Milton Obote occupied State House Entebbe after becoming President." },
  { id: "current-residences", period: "current", dateLabel: "Current source page", title: "Principal residences", summary: "The current State House history page identifies principal residences in Entebbe and Nakasero, alongside State Lodges around the country." }
];

const filters = [
  { value: "all", label: "All entries" },
  { value: "before-1962", label: "Before 1962" },
  { value: "1962", label: "1962" },
  { value: "1966", label: "1966" },
  { value: "current", label: "Current source page" }
];

export function HistoryExplorer() {
  const [period, setPeriod] = useState("all");
  const events = useMemo(
    () => period === "all" ? historyEvents : historyEvents.filter((event) => event.period === period),
    [period]
  );

  return (
    <section className="history-explorer" aria-labelledby="history-explorer-title">
      <div className="history-explorer-heading">
        <span className="eyebrow">SOURCE-LED CHRONOLOGY</span>
        <h2 id="history-explorer-title">Institutional timeline</h2>
        <p>Explore the historical milestones explicitly described on the State House history page. The timeline does not attempt to reconstruct a complete national political history.</p>
      </div>
      <div className="history-filter-group" role="group" aria-label="Filter history timeline by period">
        {filters.map((filter) => (
          <button key={filter.value} type="button" aria-pressed={period === filter.value} onClick={() => setPeriod(filter.value)}>
            {filter.label}
          </button>
        ))}
      </div>
      <p className="history-result-count" role="status" aria-live="polite">Showing {events.length} of {historyEvents.length} source entries.</p>
      <ol className="history-explorer-timeline">
        {events.map((event, index) => (
          <li key={event.id}>
            <article className="history-explorer-event">
              <span className="history-date-label">{event.dateLabel}</span>
              <div>
                <span className="history-event-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{event.title}</h3>
                <p>{event.summary}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
      <p className="record-meta">All entries paraphrase the source-linked State House history page. “Current source page” describes the current publisher page; it is not a dated historical event.</p>
    </section>
  );
}
