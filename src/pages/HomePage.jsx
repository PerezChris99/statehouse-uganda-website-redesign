import { Link } from "react-router-dom";
import { ArrowRight, Landmark, BookOpen, Newspaper, ShieldCheck } from "lucide-react";
import { mandate, vision, mission, navigation, officialFacts, socialChannels } from "../content.js";

const entryCards = [
  { title: "The State House", description: "Mandate, history, administration and public information.", to: "/the-state-house", icon: Landmark },
  { title: "The Presidency", description: "Institutional information about the President, Vice President and First Lady.", to: "/the-president", icon: ShieldCheck },
  { title: "The Government", description: "Constitutional institutions and public government information.", to: "/the-government", icon: BookOpen },
  { title: "Media Centre", description: "A structured archive for verified news, speeches, statements and releases.", to: "/media-centre", icon: Newspaper }
];

const imageSources = {
  queenElizabeth: "https://commons.wikimedia.org/wiki/File:Queen_Elizabeth_national_park.jpg",
  kampalaSunset: "https://commons.wikimedia.org/wiki/File:Evening_sunset_at_Kisasi_Hill_in_Kampala,_Uganda_with_scattered-clouds.jpg",
  parliament: "https://commons.wikimedia.org/wiki/File:The_Parliament_of_the_Republic_of_Uganda.jpg",
  licence: "https://creativecommons.org/licenses/by-sa/4.0/"
};

function PhotoCredit({ author, file, source }) {
  return (
    <span className="photo-credit">
      Photo: {author}, <a href={source} target="_blank" rel="noopener noreferrer">{file}</a>.
      <a href={imageSources.licence} target="_blank" rel="noopener noreferrer"> CC BY-SA 4.0</a>; cropped to fit.
    </span>
  );
}

export function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-band">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">THE REPUBLIC OF UGANDA · INDEPENDENT CONCEPT</span>
            <h1>The Presidency of the Republic of Uganda</h1>
            <p>{mandate}</p>
            <div className="hero-actions">
              <Link className="button button-gold" to="/media-centre">
                Explore the Media Centre <ArrowRight size={17} />
              </Link>
              <Link className="button button-outline-light" to="/the-state-house">The State House</Link>
            </div>
            <p className="hero-note">An independent digital experience concept. Official identity assets and State House photography remain subject to written authorization.</p>
          </div>

          <figure className="hero-image">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/47/Queen_Elizabeth_national_park.jpg"
              alt="Open savannah landscape in Queen Elizabeth National Park, western Uganda"
              width="1279"
              height="720"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>
              <strong>Queen Elizabeth National Park</strong>
              <PhotoCredit author="Tumwinekenneth" file="Queen Elizabeth national park.jpg" source={imageSources.queenElizabeth} />
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="container section-space mandate-section">
        <div className="mandate-copy">
          <span className="eyebrow">THE INSTITUTION</span>
          <h2>Service to the Presidency</h2>
          <p className="large-copy">{mandate}</p>
          <Link className="text-link" to="/the-state-house/overview">
            Read the institutional overview <ArrowRight size={16} />
          </Link>
        </div>
        <div className="vision-card">
          <span className="eyebrow">VISION</span>
          <p className="statement">{vision}</p>
          <div className="gold-rule" />
          <span className="eyebrow">MISSION</span>
          <p>{mission}</p>
          <div className="gold-rule" />
          <span className="eyebrow">DOCUMENTED CORE VALUE</span>
          <p className="statement small-statement">Impartiality</p>
          <small>As listed in the supplied Client Charter / Service Delivery Standards brief.</small>
        </div>
      </section>

      <section className="section-muted section-space">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">INSTITUTIONAL DIRECTORY</span><h2>Explore the institution</h2></div>
            <p>Separate sections, each with a clear purpose.</p>
          </div>
          <div className="feature-grid">
            {entryCards.map(({ title, description, to, icon: Icon }, index) => (
              <Link className="feature-card" to={to} key={to}>
                <span className="feature-number">0{index + 1}</span>
                <Icon className="feature-icon" size={28} />
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="card-link">Explore <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space image-stories">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">UGANDA IN FOCUS</span><h2>Places and institutions</h2></div>
            <p>Licensed documentary photographs, identified accurately and credited to their creators.</p>
          </div>

          <div className="image-story-grid">
            <figure className="image-story-card">
              <img
                src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/The_Parliament_of_the_Republic_of_Uganda.jpg/1280px-The_Parliament_of_the_Republic_of_Uganda.jpg"
                alt="Exterior entrance and signage of the Parliament of the Republic of Uganda"
                width="1280"
                height="764"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <strong>Parliament of the Republic of Uganda</strong>
                <PhotoCredit author="DitektivUg" file="The Parliament of the Republic of Uganda.jpg" source={imageSources.parliament} />
              </figcaption>
            </figure>

            <figure className="image-story-card">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/1/1b/Evening_sunset_at_Kisasi_Hill_in_Kampala%2C_Uganda_with_scattered-clouds.jpg"
                alt="Sunset and cloud formations above Kampala viewed from Kisasi Hill"
                width="2560"
                height="1920"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <strong>Kampala at sunset</strong>
                <PhotoCredit author="Emma Oruk" file="Evening sunset at Kisasi Hill.jpg" source={imageSources.kampalaSunset} />
              </figcaption>
            </figure>
          </div>

          <p className="image-policy-note">
            These photographs are documentary context, not State House premises or official event photographs. For official event imagery, consult the
            {" "}<a href="https://www.mediacentre.go.ug/gallery" target="_blank" rel="noopener noreferrer">Uganda Media Centre photo archive</a>.
            Reuse of official archive imagery requires separate permission from the relevant rights holder.
          </p>
        </div>
      </section>

      <section className="section-space directory-band">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow eyebrow-light">INFORMATION ARCHITECTURE</span><h2>Browse all sections</h2></div>
            <p>Follow a clear route to each area of public information.</p>
          </div>
          <div className="directory-links">
            {navigation.map((item) => <Link key={item.to} to={item.to}>{item.label}<ArrowRight size={15} /></Link>)}
          </div>
        </div>
      </section>

      <section className="container section-space home-contact">
        <div>
          <span className="eyebrow">PUBLIC INFORMATION</span>
          <h2>Contact and office hours</h2>
          <p>These details are provided from the supplied project specification and should be checked against the current official Client Charter before public use.</p>
        </div>
        <dl className="home-contact-facts">
          {officialFacts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
          <div><dt>Social channels listed</dt><dd>{socialChannels.join(" · ")}</dd></div>
        </dl>
      </section>

      <section className="section-muted section-space">
        <div className="container concept-bottom">
          <span className="eyebrow">INDEPENDENT BY DESIGN</span>
          <h2>Public records stay with their publishers.</h2>
          <p>This concept links to official sources; it does not replace government channels, publish unverified claims or request personal data.</p>
          <Link className="text-link" to="/legal/disclaimer">Read the project safeguards <ArrowRight size={16} /></Link>
          <p className="record-meta">Concept content last reviewed: 30 December 2026.</p>
        </div>
      </section>
    </div>
  );
}