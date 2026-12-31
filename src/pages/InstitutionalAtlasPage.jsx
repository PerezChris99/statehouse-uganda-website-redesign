import { Link } from "react-router-dom";

const branches = [
  {
    id: "executive",
    title: "Executive",
    summary: "The President holds executive authority. Existing State House and Cabinet summaries describe the Vice President, Prime Minister and Cabinet within the Executive.",
    links: [["President", "/the-president"], ["Vice President", "/the-vice-president"], ["Prime Minister", "/the-government/prime-minister"], ["Cabinet", "/the-government/cabinet"]]
  },
  {
    id: "legislature",
    title: "Legislature",
    summary: "Parliament is the legislative arm, with law-making and oversight functions described in existing constitutional and institutional reference pages.",
    links: [["Legislature overview", "/the-government/legislature"], ["Assented Bills index", "/the-government/assented-bills"]]
  },
  {
    id: "judiciary",
    title: "Judiciary",
    summary: "The Judiciary comprises the courts and the administration of justice, as described in the existing Judiciary reference page.",
    links: [["Judiciary overview", "/the-government/judiciary"], ["Constitution reference", "/the-government/constitution"]]
  }
];

export function InstitutionalAtlasPage() {
  return (
    <div className="institutional-atlas-page">
      <section className="atlas-introduction">
        <span className="eyebrow">CONSTITUTIONAL ARCHITECTURE</span>
        <p>This explainer groups constitutional institutions already described in the project’s State House and government source pages. It is an orientation aid, not a substitute for the Constitution or a complete institutional chart.</p>
      </section>
      <figure className="atlas-diagram" aria-labelledby="atlas-diagram-title" aria-describedby="atlas-diagram-caption">
        <div className="atlas-constitution">
          <span className="eyebrow">FOUNDATIONAL REFERENCE</span>
          <h2 id="atlas-diagram-title">Constitution of the Republic of Uganda</h2>
          <p>The supreme-law reference used by the source pages for the constitutional offices and arms below.</p>
          <Link to="/the-government/constitution">Read the constitutional overview</Link>
        </div>
        <div className="atlas-connector" aria-hidden="true" />
        <div className="atlas-branches">
          {branches.map((branch, index) => (
            <section className={"atlas-branch atlas-branch--" + branch.id} key={branch.id} aria-labelledby={"atlas-" + branch.id + "-title"}>
              <span className="atlas-branch-number">0{index + 1}</span>
              <h3 id={"atlas-" + branch.id + "-title"}>{branch.title}</h3>
              <p>{branch.summary}</p>
              <ul>{branch.links.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
            </section>
          ))}
        </div>
        <figcaption id="atlas-diagram-caption">Three constitutional arms are shown as separate destinations. Connections are explanatory only; the diagram does not claim to describe every constitutional power, check or appointment.</figcaption>
      </figure>
      <section className="atlas-text-guide" aria-labelledby="atlas-text-guide-title">
        <span className="eyebrow">TEXT EQUIVALENT</span>
        <h2 id="atlas-text-guide-title">The same structure in words</h2>
        <ol>
          <li><strong>Executive:</strong> the President and the offices of the Vice President, Prime Minister and Cabinet are covered by linked source summaries. Begin with the <Link to="/the-government/executive">Executive overview</Link>.</li>
          <li><strong>Legislature:</strong> Parliament and its legislative and oversight role are covered in the <Link to="/the-government/legislature">Legislature overview</Link>.</li>
          <li><strong>Judiciary:</strong> the courts and administration of justice are covered in the <Link to="/the-government/judiciary">Judiciary overview</Link>.</li>
        </ol>
      </section>
      <aside className="atlas-support-note">
        <span className="eyebrow">INSTITUTIONAL SUPPORT</span>
        <h2>State House and the Presidency</h2>
        <p>State House is presented separately as the institution supporting the Presidency. It is not shown as a fourth constitutional arm or as a branch of government.</p>
        <Link to="/the-state-house/overview">Read the State House mandate and overview</Link>
      </aside>
      <section className="atlas-sources" aria-labelledby="atlas-sources-title">
        <h2 id="atlas-sources-title">Source references</h2>
        <p>Use the original publishers for the full legal and institutional records.</p>
        <ul>
          <li><a href="https://statehouse.go.ug/the-constitution/" target="_blank" rel="noopener noreferrer">State House — Constitution reference page ↗</a></li>
          <li><a href="https://op.go.ug/about" target="_blank" rel="noopener noreferrer">Office of the President — institutional overview ↗</a></li>
          <li><a href="https://statehouse.go.ug/the-cabinet/" target="_blank" rel="noopener noreferrer">State House — Cabinet listing ↗</a></li>
        </ul>
        <p className="record-meta">The relationships are based on reference pages already recorded in this project. Recheck the original publisher before relying on current officeholder or institutional details.</p>
      </section>
    </div>
  );
}
