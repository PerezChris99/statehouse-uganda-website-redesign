import { Link } from "react-router-dom";
import { ArrowRight, Landmark, BookOpen, Newspaper, ShieldCheck } from "lucide-react";
import { mandate, vision, mission, navigation, officialFacts, socialChannels } from "../content.js";

const entryCards = [
  { title: "The State House", description: "Mandate, history, administration and public information.", to: "/the-state-house", icon: Landmark },
  { title: "The Presidency", description: "Institutional information about the President, Vice President and First Lady.", to: "/the-president", icon: ShieldCheck },
  { title: "The Government", description: "Constitutional institutions and public government information.", to: "/the-government", icon: BookOpen },
  { title: "Media Centre", description: "A structured archive for verified news, speeches, statements and releases.", to: "/media-centre", icon: Newspaper }
];

const licenseUrl = "https://creativecommons.org/licenses/by-sa/4.0/";
const imageSources = {
  stateHouse: "https://commons.wikimedia.org/wiki/File:State_House_Nakasero_02.jpg",
  kampala: "https://commons.wikimedia.org/wiki/File:Kampala.JPG",
  queenElizabeth: "https://commons.wikimedia.org/wiki/File:Queen_Elizabeth_national_park.jpg",
  sunset: "https://commons.wikimedia.org/wiki/File:Evening_sunset_at_Kisasi_Hill_in_Kampala,_Uganda_with_scattered-clouds.jpg"
};

function PhotoCredit({ author, file, source }) {
  return (
    <span className="photo-credit">
      Photograph by {author}.{" "}
      <a href={source} target="_blank" rel="noopener noreferrer">{file}</a>
      {" · "}
      <a href={licenseUrl} target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.
      Displayed with a responsive layout crop.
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
            <p className="hero-note">
              Independent concept only. This third-party photograph does not represent official State House media,
              endorsement or authorization.
            </p>
          </div>

          <figure className="hero-image">
            <img
              src="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/State_House_Nakasero_02.jpg/1280px-State_House_Nakasero_02.jpg"
              alt="Exterior view of the State House Nakasero building in Kampala"
              width="1280"
              height="681"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>
              <strong>State House Nakasero, Kampala</strong>
              <PhotoCredit
                author="Ssemmanda will"
                file="State House Nakasero 02.jpg"
                source={imageSources.stateHouse}
              />
              <span className="photo-context-note">
                Community-contributed photograph. Not an official State House or Presidential Press Unit image.
              </span>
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
            <div><span className="eyebrow">UGANDA IN FOCUS</span><h2>Places across Uganda</h2></div>
            <p>Documentary photographs from independent contributors, with source links and licence attribution.</p>
          </div>

          <div className="image-story-grid">
            <figure className="image-story-card">
              <img
                src="https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Kampala.JPG/960px-Kampala.JPG"
                alt="Panoramic view over Kampala's central urban area and surrounding hills"
                width="960"
                height="640"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <strong>Kampala cityscape</strong>
                <PhotoCredit author="Vebjorl" file="Kampala.JPG" source={imageSources.kampala} />
              </figcaption>
            </figure>

            <figure className="image-story-card">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/47/Queen_Elizabeth_national_park.jpg"
                alt="Open savannah landscape in Queen Elizabeth National Park, western Uganda"
                width="1279"
                height="720"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <strong>Queen Elizabeth National Park</strong>
                <PhotoCredit author="Tumwinekenneth" file="Queen Elizabeth national park.jpg" source={imageSources.queenElizabeth} />
              </figcaption>
            </figure>

            <figure className="image-story-card">
              <img
                src="https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Evening_sunset_at_Kisasi_Hill_in_Kampala%2C_Uganda_with_scattered-clouds.jpg/1280px-Evening_sunset_at_Kisasi_Hill_in_Kampala%2C_Uganda_with_scattered-clouds.jpg"
                alt="Sunset over Kampala viewed from Kisasi Hill, with layered clouds"
                width="1280"
                height="960"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <strong>Kampala at sunset</strong>
                <PhotoCredit author="Emma Oruk" file="Evening sunset at Kisasi Hill.jpg" source={imageSources.sunset} />
              </figcaption>
            </figure>
          </div>

          <p className="image-policy-note">
            These images are independently published photographs, not official press photography or evidence of government endorsement.
            Each image is credited to its photographer and links to the original file record and CC BY-SA 4.0 licence.
            The official Coat of Arms and National Flag are intentionally not reproduced in this independent concept.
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