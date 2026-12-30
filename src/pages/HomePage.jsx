import { Link } from "react-router-dom";
import { ArrowRight, Landmark, BookOpen, Newspaper, ShieldCheck } from "lucide-react";
import { mandate,vision,mission,navigation,officialFacts,socialChannels } from "../content.js";
import { HeroCrossfade } from "../components/media/HeroCrossfade.jsx";

const entryCards=[
 {title:"The State House",description:"Mandate, history, administration and public information.",to:"/the-state-house",icon:Landmark},
 {title:"The Presidency",description:"Institutional information about the President, Vice President and First Lady.",to:"/the-president",icon:ShieldCheck},
 {title:"The Government",description:"Constitutional institutions and public government information.",to:"/the-government",icon:BookOpen},
 {title:"Media Centre",description:"A structured archive for verified news, speeches, statements and releases.",to:"/media-centre",icon:Newspaper}
];

export function HomePage(){
 return <div className="home-page">
  <section className="hero-band">\n   <HeroCrossfade slides={[]} />
   <div className="container hero-grid">
    <div className="hero-copy">
     <span className="eyebrow eyebrow-light">THE REPUBLIC OF UGANDA · INDEPENDENT CONCEPT</span>
     <h1>The Presidency of the Republic of Uganda</h1>
     <p>{mandate}</p>
     <div className="hero-actions"><Link className="button button-gold" to="/media-centre">Explore the Media Centre <ArrowRight size={17}/></Link><Link className="button button-outline-light" to="/the-state-house">The State House</Link></div>
     <p className="hero-photo-pending">Official photography pending source and reuse permission. No synthetic or stock portrait is used.</p>
    </div>
    <aside className="hero-monogram" aria-label="Independent concept identity">
     <span className="monogram-rule"/><span className="monogram-letters">SH</span><span className="monogram-caption">THE PRESIDENCY<br/>INFORMATION CONCEPT</span><span className="monogram-rule"/>
    </aside>
   </div>
  </section>

  <section className="container section-space mandate-section">
   <div className="mandate-copy"><span className="eyebrow">THE INSTITUTION</span><h2>Service to the Presidency</h2><p className="large-copy">{mandate}</p><Link className="text-link" to="/the-state-house/overview">Read the institutional overview <ArrowRight size={16}/></Link></div>
   <div className="vision-card"><span className="eyebrow">VISION</span><p className="statement">{vision}</p><div className="gold-rule"/><span className="eyebrow">MISSION</span><p>{mission}</p><div className="gold-rule"/><span className="eyebrow">DOCUMENTED CORE VALUE</span><p className="statement small-statement">Impartiality</p><small>As listed in the supplied Client Charter / Service Delivery Standards brief.</small></div>
  </section>

  <section className="section-muted section-space"><div className="container"><div className="section-heading"><div><span className="eyebrow">INSTITUTIONAL DIRECTORY</span><h2>Explore the institution</h2></div><p>Separate sections, each with a clear purpose.</p></div><div className="feature-grid">{entryCards.map(({title,description,to,icon:Icon},index)=><Link className="feature-card" to={to} key={to}><span className="feature-number">0{index+1}</span><Icon className="feature-icon" size={28}/><h3>{title}</h3><p>{description}</p><span className="card-link">Explore <ArrowRight size={16}/></span></Link>)}</div></div></section>

  <section className="section-space directory-band"><div className="container"><div className="section-heading"><div><span className="eyebrow eyebrow-light">INFORMATION ARCHITECTURE</span><h2>Browse all sections</h2></div><p>Follow a clear route to each area of public information.</p></div><div className="directory-links">{navigation.map((item)=><Link key={item.to} to={item.to}>{item.label}<ArrowRight size={15}/></Link>)}</div></div></section>

  <section className="container section-space home-contact">
   <div><span className="eyebrow">PUBLIC INFORMATION</span><h2>Contact and office hours</h2><p>These details are provided from the supplied project specification and should be checked against the current official Client Charter before public use.</p></div>
   <dl className="home-contact-facts">{officialFacts.map(fact=><div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}<div><dt>Social channels listed</dt><dd>{socialChannels.join(" · ")}</dd></div></dl>
  </section>
  <section className="section-muted section-space"><div className="container concept-bottom"><span className="eyebrow">INDEPENDENT BY DESIGN</span><h2>Public records stay with their publishers.</h2><p>This concept links to official sources; it does not replace government channels, publish unverified claims or request personal data.</p><Link className="text-link" to="/legal/disclaimer">Read the project safeguards <ArrowRight size={16}/></Link><p className="record-meta">Concept content last reviewed: 30 December 2026.</p></div></section>
 </div>;
}