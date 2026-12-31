import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { mandate, vision, mission, officialFacts } from "../content.js";
import { HeroCrossfade } from "../components/media/HeroCrossfade.jsx";
import { heroSlides } from "../data/heroSlides.js";

const accessCards = [
  { title: "The Presidency", description: "The President, Vice President and First Lady.", to: "/the-presidency" },
  { title: "The State House", description: "The institution, its mandate, history and administration.", to: "/the-state-house" },
  { title: "The Government", description: "Cabinet and constitutional institutions.", to: "/the-government" },
  { title: "National Direction", description: "Development frameworks and Presidential initiatives.", to: "/national-priorities" },
  { title: "Media Centre", description: "News, speeches, statements, photographs and video.", to: "/media-centre" },
  { title: "Public Information", description: "Service documents, contact details and public guidance.", to: "/public-information" }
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
  }
];

export function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-hero-title">
        <HeroCrossfade slides={heroSlides} />
        <div className="home-hero-content container">
          <span className="hero-kicker">THE REPUBLIC OF UGANDA · INDEPENDENT CONCEPT</span>
          <h1 id="home-hero-title">The Presidency of the Republic of Uganda</h1>
          <p>
            <span>Institutional information, public statements and reference material,</span>
            <span>organised around authoritative sources.</span>
          </p>
          <div className="hero-actions" aria-label="Featured destinations">
            <Link className="hero-water-link" to="/the-state-house">
              <span className="hero-water-index">01</span>
              <span className="hero-water-copy"><strong>State House</strong><small>Mandate, history and institution</small></span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link className="hero-water-link" to="/media-centre">
              <span className="hero-water-index">02</span>
              <span className="hero-water-copy"><strong>PPU archive</strong><small>Speeches, statements and publications</small></span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <p className="hero-independence-note">
            <span>Demonstration concept only.</span>
            <span>Not the official State House website or a government service.</span>
          </p>
        </div>
      </section>

      <section className="container section-space access-section screen-section" aria-labelledby="access-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">INFORMATION DIRECTORY</span>
            <h2 id="access-title">Explore the institution</h2>
          </div>
          <p>Six clear routes to institutional, government and public information.</p>
        </div>
        <div className="access-grid">
          {accessCards.map(({ title, description, to }, index) => (
            <Link className="access-card" to={to} key={to}>
              <span className="access-card-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="access-card-link" aria-hidden="true"><ArrowUpRight size={18} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section-space strategy-pathways screen-section" aria-labelledby="strategy-pathways-title">
        <div className="section-heading">
          <div><span className="eyebrow">EXPLORE IN CONTEXT</span><h2 id="strategy-pathways-title">Go deeper into the record</h2></div>
          <p>Three focused tools connect institutional structure, history and original-publisher documents.</p>
        </div>
        <div className="strategy-pathway-grid">
          <Link className="strategy-pathway" to="/the-government/institutional-atlas">
            <span className="strategy-pathway-index">01 · GOVERNMENT</span><h3>Institutional Atlas</h3>
            <p>Understand the Executive, Legislature and Judiciary, with a readable text equivalent.</p>
            <span className="strategy-pathway-link">Explore the structure <ArrowUpRight size={17} /></span>
          </Link>
          <Link className="strategy-pathway" to="/the-state-house/history">
            <span className="strategy-pathway-index">02 · STATE HOUSE</span><h3>History Explorer</h3>
            <p>Filter historical milestones already described by the State House source.</p>
            <span className="strategy-pathway-link">Explore the chronology <ArrowUpRight size={17} /></span>
          </Link>
          <Link className="strategy-pathway" to="/public-information/documents">
            <span className="strategy-pathway-index">03 · PUBLIC INFORMATION</span><h3>Public Documents</h3>
            <p>Search source-linked document references without moving files away from their publishers.</p>
            <span className="strategy-pathway-link">Browse references <ArrowUpRight size={17} /></span>
          </Link>
        </div>
      </section>

      <section className="section-muted section-space mandate-band screen-section" aria-labelledby="mandate-title">
        <div className="container mandate-editorial">
          <div className="mandate-editorial-copy">
            <span className="eyebrow">THE INSTITUTION</span>
            <h2 id="mandate-title">Support for the Presidency. Service to the nation.</h2>
            <p>{mandate}</p>
            <Link className="text-link" to="/the-state-house/overview">
              Institutional mandate <ArrowRight size={16} />
            </Link>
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

      <section className="container section-space homepage-editorial screen-section" aria-labelledby="public-affairs-title">
        <div className="homepage-editorial-grid">
          <div className="home-news">
            <div className="section-heading">
              <div>
                <span className="eyebrow">PRESIDENTIAL PRESS UNIT</span>
                <h2 id="public-affairs-title">Recent publications</h2>
              </div>
              <Link className="text-link" to="/media-centre">Media Centre <ArrowRight size={16} /></Link>
            </div>
            <div className="news-list">
              {latestUpdates.map((item) => (
                <article className="news-item" key={item.href}>
                  <time>{item.date}</time>
                  <h3><a href={item.href} target="_blank" rel="noopener noreferrer">{item.title}</a></h3>
                  <span>Presidential Press Unit · Original publication</span>
                </article>
              ))}
            </div>
            <p className="news-source-note">
              Headlines link to the original State House publications. This is a selected reference list, not a live news feed.
            </p>
            <a className="text-link" href="https://statehouse.go.ug/ppu/" target="_blank" rel="noopener noreferrer">
              Open the official PPU archive <ArrowUpRight size={16} />
            </a>
          </div>

          <aside className="home-direction">
            <span className="eyebrow eyebrow-light">NATIONAL DIRECTION</span>
            <h2>Plans and programmes</h2>
            <p>Distinguish national development frameworks from individual Presidential initiatives.</p>
            <div className="home-direction-links">
              <Link to="/national-priorities">
                <span><small>01</small><strong>National Priorities</strong></span>
                <ArrowUpRight size={18} />
              </Link>
              <Link to="/presidential-initiatives">
                <span><small>02</small><strong>Presidential Initiatives</strong></span>
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-muted section-space public-resources-section screen-section" aria-labelledby="resources-title">
        <div className="container resources-editorial">
          <div className="resources-documents">
            <span className="eyebrow">PUBLIC DOCUMENTS</span>
            <h2 id="resources-title">Reference and service information</h2>
            <p>Documents remain with their original publishers. Check the source for the current edition.</p>
            <div className="document-shortcuts">
              <Link to="/client-charter"><strong>State House Client Charter</strong><ArrowRight size={17} /></Link>
              <Link to="/service-delivery-standards"><strong>Service Delivery Standards</strong><ArrowRight size={17} /></Link>
              <Link to="/strategic-development-plan"><strong>Strategic Development Plan III</strong><ArrowRight size={17} /></Link>
              <Link to="/the-government/constitution"><strong>Constitution of Uganda</strong><ArrowRight size={17} /></Link>
            </div>
          </div>

          <div className="resources-contact">
            <span className="eyebrow">CONTACT AND VERIFICATION</span>
            <h2>For official business, use the official channel.</h2>
            <p>This concept does not receive messages, appointments, payments or citizen records. Verify contact details on the official State House website.</p>
            <dl className="contact-band-facts">
              {officialFacts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.href ? <a href={fact.href}>{fact.value}</a> : fact.value}</dd>
                </div>
              ))}
            </dl>
            <Link className="text-link" to="/contact-us">Contact information <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
