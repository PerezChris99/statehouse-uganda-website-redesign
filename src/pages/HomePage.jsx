import { Link } from "react-router-dom";
import { ArrowRight, Landmark, ShieldCheck, BookOpen, Newspaper, FileText, Compass } from "lucide-react";
import { mandate, vision, mission, officialFacts } from "../content.js";
import { HeroCrossfade } from "../components/media/HeroCrossfade.jsx";
import { heroSlides } from "../data/heroSlides.js";

const accessCards = [
  { title: "The Presidency", description: "The President, Vice President and First Lady.", to: "/the-presidency", icon: ShieldCheck },
  { title: "The State House", description: "The institution, its mandate, history and administration.", to: "/the-state-house", icon: Landmark },
  { title: "The Government", description: "The Cabinet and constitutional institutions.", to: "/the-government", icon: BookOpen },
  { title: "National Direction", description: "Development frameworks and Presidential initiatives.", to: "/national-priorities", icon: Compass },
  { title: "Media Centre", description: "News, speeches, statements, photographs and video.", to: "/media-centre", icon: Newspaper },
  { title: "Public Information", description: "Service documents, contact information and public guidance.", to: "/public-information", icon: FileText }
];

const latestUpdates = [
  {
    title: "President Museveni to establish government seedling centres",
    date: "19 December 2026",
    href: "https://statehouse.go.ug/president-museveni-to-establish-government-seedling-centres-pledges-free-coffee-and-fruit-seedlings-for-farmers/"
  },
  {
    title: "President Museveni congratulates Cardinal Wamala on his 100th birthday",
    date: "17 December 2026",
    href: "https://statehouse.go.ug/president-museveni-congratulates-cardinal-wamala-on-100th-birthday-hails-his-service-to-church-and-uganda/"
  },
  {
    title: "Minister Balaam orders investigations and action in Omoro District",
    date: "16 December 2026",
    href: "https://statehouse.go.ug/minister-balaam-orders-eviction-of-cancer-institute-land-encroachers-41-omoro-officials-interdicted/"
  },
  {
    title: "President Museveni urges EASF member states to fund regional security",
    date: "16 December 2026",
    href: "https://statehouse.go.ug/president-museveni-urges-easf-member-states-to-fund-and-take-full-ownership-of-regional-security/"
  },
  {
    title: "President Museveni launches wetland protection campaign in Bunyoro",
    date: "15 December 2026",
    href: "https://statehouse.go.ug/president-museveni-launches-wetland-protection-campaign-through-fish-farming-in-bunyoro/"
  }
];

export function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <HeroCrossfade slides={heroSlides} />
        <div className="home-hero-content container">
          <span className="hero-kicker">THE REPUBLIC OF UGANDA · INDEPENDENT CONCEPT</span>
          <h1>The Presidency of the Republic of Uganda</h1>
          <p>
            A clear guide to the Presidency, State House, constitutional institutions and public information.
          </p>
          <div className="hero-actions">
            <Link className="button button-gold" to="/the-state-house">
              Explore the State House <ArrowRight size={17} />
            </Link>
            <Link className="button button-outline-light" to="/media-centre">
              PPU archive
            </Link>
          </div>
          <p className="hero-independence-note">
            Demonstration concept only. Not the official State House website or a government service.
          </p>
        </div>
      </section>

      <section className="container section-space access-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE THE INSTITUTION</span>
            <h2>Find what you need</h2>
          </div>
          <p>A simpler route through the information and services presented across the original site.</p>
        </div>
        <div className="access-grid">
          {accessCards.map(({ title, description, to, icon: Icon }, index) => (
            <Link className="access-card" to={to} key={to}>
              <span className="access-card-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="access-card-icon"><Icon size={25} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="access-card-link">Explore section <ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-muted section-space mandate-band">
        <div className="container mandate-editorial">
          <div className="mandate-editorial-copy">
            <span className="eyebrow">THE INSTITUTION</span>
            <h2>Support for the Presidency. Service to the nation.</h2>
            <p>{mandate}</p>
            <Link className="text-link" to="/the-state-house/overview">Read the institutional overview <ArrowRight size={16} /></Link>
          </div>
          <div className="mandate-editorial-facts">
            <article>
              <span className="eyebrow">VISION</span>
              <p>{vision}</p>
            </article>
            <article>
              <span className="eyebrow">MISSION</span>
              <p>{mission}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="container section-space updates-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PRESIDENTIAL PRESS UNIT</span>
            <h2>Selected recent PPU publications</h2>
          </div>
          <Link className="text-link" to="/media-centre">Open the Media Centre <ArrowRight size={16} /></Link>
        </div>
        <div className="updates-layout">
          <div className="updates-feature">
            <span className="updates-label">OFFICIAL SOURCE</span>
            <h3>News, speeches, statements and press releases</h3>
            <p>Read the original publication with its byline, date, image credits and full context on the official State House website.</p>
            <a href="https://statehouse.go.ug/ppu/" target="_blank" rel="noopener noreferrer">Open the State House PPU archive ↗</a>
          </div>
          <div className="updates-list">
            {latestUpdates.map((item) => (
              <article className="update-item" key={item.href}>
                <time>{item.date}</time>
                <h3><a href={item.href} target="_blank" rel="noopener noreferrer">{item.title}</a></h3>
                <span>By PPU · State House Uganda</span>
              </article>
            ))}
          </div>
        </div>
        <p className="updates-source-note">Selected headlines and dates are linked to the original State House publications; they are not represented as a live news feed. The concept does not republish article text or official photographs.</p>
      </section>

      <section className="section-dark section-space direction-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow eyebrow-light">NATIONAL DIRECTION</span>
              <h2>Priorities and programmes</h2>
            </div>
            <p>Separate long-term frameworks from specific Presidential initiatives and programme information.</p>
          </div>
          <div className="direction-grid">
            <article>
              <span>01 · FRAMEWORKS</span>
              <h3>National Priorities</h3>
              <p>Development plans, long-term vision and published national frameworks.</p>
              <Link to="/national-priorities">Explore national priorities <ArrowRight size={16} /></Link>
            </article>
            <article>
              <span>02 · PROGRAMMES</span>
              <h3>Presidential Initiatives</h3>
              <p>A structured directory of initiatives with direct links to their original programme sources.</p>
              <Link to="/presidential-initiatives">Explore initiatives <ArrowRight size={16} /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="container section-space documents-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PUBLIC DOCUMENTS</span>
            <h2>Service information and publications</h2>
          </div>
          <p>Key institutional documents grouped together, with the original publisher retained.</p>
        </div>
        <div className="document-shortcuts">
          <Link to="/client-charter"><span>01</span><strong>Client Charter</strong><ArrowRight size={17} /></Link>
          <Link to="/service-delivery-standards"><span>02</span><strong>Service Delivery Standards</strong><ArrowRight size={17} /></Link>
          <Link to="/strategic-development-plan"><span>03</span><strong>Strategic Development Plan III</strong><ArrowRight size={17} /></Link>
          <Link to="/the-government/constitution"><span>04</span><strong>Constitution of Uganda</strong><ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="section-muted section-space contact-band">
        <div className="container contact-band-inner">
          <div>
            <span className="eyebrow">CONTACT AND VERIFICATION</span>
            <h2>Use the official channel for official business.</h2>
            <p>This concept does not accept messages, requests, appointments, payments or citizen records. Confirm current contact details on the official State House website.</p>
            <Link className="button button-primary" to="/contact-us">View contact information</Link>
          </div>
          <dl className="contact-band-facts">
            {officialFacts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.href ? <a href={fact.href}>{fact.value}</a> : fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container section-space concept-note-section">
        <div className="concept-note">
          <span className="eyebrow">AN INDEPENDENT CONCEPT</span>
          <h2>Built around clarity, provenance and public trust.</h2>
          <p>This project reorganises public information for demonstration. It is not commissioned or endorsed by State House, does not provide government services and does not imply authorization to use official symbols or media.</p>
          <Link className="text-link" to="/legal/disclaimer">Read project safeguards <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  );
}