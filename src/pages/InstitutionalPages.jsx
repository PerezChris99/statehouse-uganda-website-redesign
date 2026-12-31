import { Link } from "react-router-dom";

const officialStateHouse = "https://statehouse.go.ug/";
const officialOp = "https://op.go.ug/about";
const officialInitiatives = "https://presidentialinitiatives.go.ug/";
const officialUmc = "https://www.mediacentre.go.ug/ministry/state-house";

function PageIntro({ children }) {
  return <div className="page-intro"><p>{children}</p></div>;
}

function SourcePanel({ title = "Official source", href = officialStateHouse, label = "Open the State House source" }) {
  return (
    <aside className="official-source-panel">
      <span className="eyebrow">SOURCE RECORD</span>
      <strong>{title}</strong>
      <p>Content is summarised for this independent concept. The original publisher remains the authoritative record.</p>
      <a href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a>
      <small>Source checked 31 December 2026 · Verify current information at the publisher.</small>
    </aside>
  );
}

function LinkCards({ items, className = "institution-card-grid" }) {
  return (
    <div className={className}>
      {items.map((item, index) => (
        <article className="institution-card" key={item.to || item.href || item.title}>
          <span className="institution-card-index">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.to ? <Link to={item.to}>{item.title}</Link> : <a href={item.href} target="_blank" rel="noopener noreferrer">{item.title} ↗</a>}</h3>
          <p>{item.description}</p>
          {item.note && <small>{item.note}</small>}
        </article>
      ))}
    </div>
  );
}

export function PresidencyHub() {
  return (
    <>
      <PageIntro>
        The Presidency is the constitutional executive office of the Republic. This directory brings together the public profiles and institutional information that the State House website presents in separate sections.
      </PageIntro>
      <LinkCards items={[
        { title: "The President", to: "/the-president", description: "Constitutional role and the published official biography." },
        { title: "The Vice President", to: "/the-vice-president", description: "The constitutional office established under Article 108." },
        { title: "The First Lady", to: "/the-first-lady", description: "The public profile and published biographical information." },
        { title: "The State House", to: "/the-state-house", description: "The institution supporting the Presidency." }
      ]} />
      <section className="content-section">
        <h2>Constitutional foundation</h2>
        <p>Articles 98 and 99 of the Constitution provide for the President and the Executive Authority of Uganda. Article 108 provides for the office of the Vice President.</p>
        <Link className="text-link" to="/the-government/constitution">Read the constitutional overview →</Link>
      </section>
      <SourcePanel title="State House — Presidency pages" href="https://statehouse.go.ug/" />
    </>
  );
}

export function StateHouseHub() {
  return (
    <>
      <PageIntro>
        State House is the institution that facilitates and supports the President, the Vice President and their families, and provides official linkages with government, foreign diplomats and the public.
      </PageIntro>
      <LinkCards items={[
        { title: "Institutional overview", to: "/the-state-house/overview", description: "Mandate, constitutional context and principal functions." },
        { title: "History", to: "/the-state-house/history", description: "The public history of the State House residences and institution." },
        { title: "Administration", to: "/the-state-house/administration", description: "Published leadership positions and the listed administrative units." },
        { title: "Past Presidents", to: "/the-state-house/past-presidents", description: "Historical archive entry point. Individual records require verified source material." }
      ]} />
      <section className="content-section">
        <h2>Public documents</h2>
        <LinkCards items={[
          { title: "Client Charter", to: "/client-charter", description: "Published service commitments and client expectations." },
          { title: "Service Delivery Standards", to: "/service-delivery-standards", description: "Published standards for the 2025/26–2029/30 period." },
          { title: "Strategic Development Plan III", to: "/strategic-development-plan", description: "The published institutional strategy for 2025/26–2029/30." }
        ]} className="institution-card-grid institution-card-grid-3" />
      </section>
      <SourcePanel title="State House Uganda" />
    </>
  );
}

export function StateHouseOverviewPage() {
  const functions = [
    ["Office of the Principal Private Secretary", "Coordinates, supervises and manages the President’s private office, household staff and related functional units."],
    ["Office of the Deputy Principal Private Secretary", "Supports the Principal Private Secretary with administration, management and selected correspondence."],
    ["Presidential Press and Public Relations Unit", "Handles media relations and public communication for the Presidency and the institution."],
    ["Protocol Unit", "Coordinates the presidential programme, official visits, guest arrangements and diplomatic protocol."],
    ["Foreign and Diplomatic Affairs Unit", "Provides diplomatic briefings and coordinates official diplomatic engagements and visits."],
    ["Legal Unit", "Handles institutional legal matters and liaison with the Attorney General."],
    ["Economic Unit", "Analyses economic issues and prepares information to support presidential decision-making."],
    ["Finance and Administration", "Coordinates institutional operations and administrative support, including finance, human resources, records, facilities and transport."]
  ];
  return (
    <>
      <PageIntro>
        The official State House overview describes the institution as a support and coordination office for the Presidency. It refers to Articles 98, 99 and 108 of the Constitution and sets out the main public-facing functions below.
      </PageIntro>
      <section className="content-section mandate-highlight">
        <span className="eyebrow">INSTITUTIONAL MANDATE</span>
        <h2>Support for the Presidency</h2>
        <p>To provide support to the Presidency so that it can effectively perform its constitutional and administrative responsibilities, while catering for the welfare of the President, the Vice President and their families.</p>
      </section>
      <section className="content-section">
        <h2>Constitutional context</h2>
        <div className="constitutional-reference-grid">
          <article><strong>Article 98</strong><span>Provides for the office of the President.</span></article>
          <article><strong>Article 99</strong><span>Vests executive authority in the President.</span></article>
          <article><strong>Article 108</strong><span>Provides for the office of the Vice President.</span></article>
        </div>
      </section>
      <section className="content-section">
        <h2>Principal functions</h2>
        <p>The official overview describes the functions of these offices and units. The descriptions below are concise summaries, not a substitute for the official administrative instruments.</p>
        <div className="institution-card-grid">
          {functions.map(([title, description], index) => (
            <article className="institution-card" key={title}>
              <span className="institution-card-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="safety-callout">
        <strong>Operational safety</strong>
        <p>This concept intentionally does not reproduce non-public security procedures, personnel movements, protected contact details or sensitive facility information.</p>
      </section>
      <SourcePanel title="Overview of the State House" href="https://statehouse.go.ug/the-state-house/state-house-overview/" />
    </>
  );
}

export function StateHouseHistoryPage() {
  return (
    <>
      <PageIntro>
        The official State House history page describes the origins of the presidential residences and the transition from the colonial Governor’s residence to the modern State House institution.
      </PageIntro>
      <section className="content-section">
        <h2>Origins</h2>
        <p>The official history identifies Entebbe as the location of the first State House, constructed before Uganda’s Independence. It served as the residence of the colonial Governor, with Sir Walter Coutts identified as its last Governor-occupant.</p>
        <p>The current Nakasero residence was previously known as State Lodge, Nakasero.</p>
      </section>
      <section className="content-section">
        <h2>Institutional timeline</h2>
        <div className="history-timeline">
          <article><time>Before 1962</time><div><h3>Entebbe residence</h3><p>The official history describes the Entebbe residence as predating Independence and serving as the colonial Governor’s residence.</p></div></article>
          <article><time>1962</time><div><h3>Independence</h3><p>Uganda became independent. The Entebbe residence and the Nakasero State Lodge continued to form part of the history of the presidential residences.</p></div></article>
          <article><time>1966</time><div><h3>Entebbe as State House</h3><p>The source records that Milton Obote occupied State House Entebbe after becoming President.</p></div></article>
          <article><time>Today</time><div><h3>Two principal residences</h3><p>The current State House history page identifies principal residences in Entebbe and Nakasero, alongside State Lodges around the country.</p></div></article>
        </div>
      </section>
      <p className="record-meta">This is a concise paraphrase of the official history page. It does not attempt to reconstruct a complete national political chronology.</p>
      <SourcePanel title="State House History" href="https://statehouse.go.ug/the-state-house/history/" />
    </>
  );
}

export function StateHouseAdministrationPage() {
  const leaders = [
    ["Mrs Jane Barekye", "State House Comptroller"],
    ["Gloria Asio Omaswa", "Principal Private Secretary to the President"],
    ["Mrs Irene Kauma", "Senior Private Secretary to the First Lady"]
  ];
  const units = [
    ["Press Unit", "The overview describes the Presidential Press and Public Relations function."],
    ["Protocol Unit", "Publicly described as coordinating official programmes, visits and diplomatic protocol."],
    ["Anti-Corruption Unit", "Unit name listed on the State House administration page. Detailed remit should be confirmed with the unit."],
    ["Investors Protection Unit", "Unit name listed on the State House administration page. Detailed remit should be confirmed with the unit."],
    ["Health Monitoring Unit", "Unit name listed on the State House administration page. Detailed remit should be confirmed with the unit."],
    ["Finance and Administration", "The overview describes institutional finance and administrative support."],
    ["Poverty Alleviation", "Unit name listed on the State House administration page. Detailed remit should be confirmed with the unit."],
    ["Foreign and Diplomatic Affairs Unit", "The overview describes diplomatic briefing and coordination."],
    ["Legal Unit", "The overview describes institutional legal work and liaison."],
    ["Security and Defence Unit", "Unit name listed on the State House administration page. Operational detail is intentionally omitted."],
    ["Agriculture", "Unit name listed on the State House administration page. Detailed remit should be confirmed with the unit."],
    ["Political Affairs", "Unit name listed on the State House administration page. Detailed remit should be confirmed with the unit."],
    ["Drugs Monitoring", "Unit name listed on the State House administration page. Detailed remit should be confirmed with the unit."],
    ["Lands Unit", "Unit name listed on the State House administration page. Detailed remit should be confirmed with the unit."],
    ["Economic Unit", "The overview describes economic analysis and briefing."]
  ];
  return (
    <>
      <PageIntro>
        This page reorganises the published State House Administration information into a people directory and a functional unit directory. Names and titles below reflect the official page reviewed on 31 December 2026 and should be rechecked before being relied on.
      </PageIntro>
      <section className="content-section">
        <h2>Published leadership positions</h2>
        <div className="institution-card-grid institution-card-grid-3">
          {leaders.map(([name, role]) => (
            <article className="institution-card" key={name}>
              <span className="eyebrow">OFFICIAL PAGE LISTING</span>
              <h3>{name}</h3>
              <p>{role}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <h2>Administrative units</h2>
        <p>The unit names below are transcribed from the official administration page. Descriptions are provided only where the official overview page explains the function; otherwise the entry is identified as a source-listed unit with its detailed remit pending verification.</p>
        <div className="institution-card-grid">
          {units.map(([title, description], index) => (
            <article className="institution-card institution-card-compact" key={title}>
              <span className="institution-card-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <SourcePanel title="State House Administration" href="https://statehouse.go.ug/administration/" />
    </>
  );
}

export function PresidentProfilePage() {
  return (
    <>
      <PageIntro>
        The current State House biography identifies Yoweri Kaguta Museveni as President of the Republic of Uganda. This summary is deliberately concise and links to the official biography for the complete record.
      </PageIntro>
      <section className="content-section profile-summary">
        <span className="eyebrow">OFFICE OF THE PRESIDENT</span>
        <h2>H.E. Yoweri Kaguta Museveni</h2>
        <p>The State House biography states that he became President on 29 January 1986 after leading the National Resistance Movement and National Resistance Army in the liberation struggle of 1981–1986. It also records his earlier involvement in the anti-Amin resistance and his studies at the University of Dar es Salaam.</p>
        <p>For the official full biography and subsequent updates, consult the State House source page.</p>
      </section>
      <SourcePanel title="The President — official biography" href="https://statehouse.go.ug/the-state-house/president/" />
    </>
  );
}

export function VicePresidentProfilePage() {
  return (
    <>
      <PageIntro>
        Article 108 of the Constitution provides for the office of the Vice President. The official State House page is the authoritative place for the current officeholder biography and portrait.
      </PageIntro>
      <section className="content-section">
        <h2>Constitutional role</h2>
        <p>The Vice President is a constitutional office within the Executive. The public profile and current officeholder details should be maintained against the official State House biography and current Cabinet record.</p>
      </section>
      <SourcePanel title="The Vice President — official profile" href="https://statehouse.go.ug/the-state-house/vice-president/" />
    </>
  );
}

export function FirstLadyProfilePage() {
  return (
    <>
      <PageIntro>
        The State House profile identifies Janet Kataaha Museveni as the First Lady of Uganda and provides biographical and public-service information.
      </PageIntro>
      <section className="content-section profile-summary">
        <span className="eyebrow">PUBLIC PROFILE</span>
        <h2>Janet Kataaha Museveni</h2>
        <p>The official biography records her birth in 1948, education at Bweranyangi Girls’ Secondary School and Makerere University, and her public life in Uganda. The live profile also describes ministerial responsibilities; current portfolio titles must be verified against the latest Cabinet listing before being repeated.</p>
      </section>
      <SourcePanel title="The First Lady — official biography" href="https://statehouse.go.ug/the-state-house/first-lady/" />
    </>
  );
}

export function GovernmentHubPage() {
  return (
    <>
      <PageIntro>
        Uganda’s constitutional framework distributes public authority across the Executive, Legislature and Judiciary. This section brings together the Cabinet, constitutional reference material and the public institutions linked from the State House website.
      </PageIntro>
      <LinkCards items={[
        { title: "The Cabinet", to: "/the-government/cabinet", description: "The Cabinet and its published ministerial roster." },
        { title: "The Prime Minister", to: "/the-government/prime-minister", description: "The office of the Prime Minister and its place in the Executive." },
        { title: "The Constitution", to: "/the-government/constitution", description: "The supreme law and the constitutional framework." },
        { title: "Assented Bills", to: "/the-government/assented-bills", description: "A public index for legislation assented to by the President." },
        { title: "The Executive", to: "/the-government/executive", description: "The President, Vice President, Prime Minister and Cabinet." },
        { title: "The Legislature", to: "/the-government/legislature", description: "Parliament and its legislative and oversight functions." },
        { title: "The Judiciary", to: "/the-government/judiciary", description: "The courts and administration of justice." }
      ]} />
      <SourcePanel title="Office of the President — institutional overview" href={officialOp} />
    </>
  );
}

export function ConstitutionPage() {
  return (
    <>
      <PageIntro>
        The Constitution of the Republic of Uganda is the supreme law. The State House page states that the current Constitution was adopted on 8 October 1995 and established the Republic’s Executive, Legislature and Judiciary.
      </PageIntro>
      <section className="content-section">
        <h2>Three arms of government</h2>
        <LinkCards items={[
          { title: "Executive", to: "/the-government/executive", description: "Responsible for executive authority and administration of government." },
          { title: "Legislature", to: "/the-government/legislature", description: "Parliament’s law-making, budget approval and oversight functions." },
          { title: "Judiciary", to: "/the-government/judiciary", description: "The courts and the administration of justice." }
        ]} className="institution-card-grid institution-card-grid-3" />
      </section>
      <section className="content-section">
        <h2>Constitutional provisions referenced by State House</h2>
        <dl className="facts-list">
          <div><dt>Article 98</dt><dd>Provides for the office of the President.</dd></div>
          <div><dt>Article 99</dt><dd>Provides for the Executive Authority of Uganda.</dd></div>
          <div><dt>Article 108</dt><dd>Provides for the office of the Vice President.</dd></div>
          <div><dt>Section 111</dt><dd>Provides for the Cabinet, as cited on the State House Cabinet page.</dd></div>
        </dl>
      </section>
      <SourcePanel title="The Constitution — State House reference page" href="https://statehouse.go.ug/the-constitution/" />
    </>
  );
}

export function CabinetPage() {
  return (
    <>
      <PageIntro>
        The State House Cabinet page reviewed on 31 December 2026 reports 32 Cabinet Ministers and 50 Ministers of State for the 2026–2031 Cabinet. Those figures are reproduced as source-reported information, not a separately verified live database.
      </PageIntro>
      <section className="content-section">
        <h2>Cabinet composition</h2>
        <div className="constitutional-reference-grid">
          <article><strong>32</strong><span>Cabinet Ministers — as reported by the current State House page.</span></article>
          <article><strong>50</strong><span>Ministers of State — as reported by the current State House page.</span></article>
          <article><strong>2026–2031</strong><span>Cabinet period shown on the State House page.</span></article>
        </div>
        <p>The official page cites Section 111 of the Constitution as the basis for the Cabinet and provides the names and portfolios. This concept links to that source rather than silently caching a roster that may change.</p>
      </section>
      <SourcePanel title="The Cabinet — current official roster" href="https://statehouse.go.ug/the-cabinet/" />
    </>
  );
}

export function ExecutivePage() {
  return (
    <>
      <PageIntro>
        The State House describes the Executive as comprising the President, Vice President, Prime Minister and Cabinet. The Constitution provides the governing framework for executive authority.
      </PageIntro>
      <LinkCards items={[
        { title: "President", to: "/the-president", description: "Head of State and constitutional holder of executive authority." },
        { title: "Vice President", to: "/the-vice-president", description: "Constitutional office within the Executive." },
        { title: "Prime Minister", to: "/the-government/prime-minister", description: "Leads government business and performs functions assigned under the Constitution." },
        { title: "Cabinet", to: "/the-government/cabinet", description: "Ministers appointed to support the Executive." }
      ]} />
      <SourcePanel title="The Executive — State House" href="https://statehouse.go.ug/the-executive/" />
    </>
  );
}

export function LegislaturePage() {
  return (
    <>
      <PageIntro>
        The Legislature is Parliament. The State House page describes Parliament’s public functions as law-making, approving public revenue and expenditure, scrutinising government policy and administration, debating national issues and vetting presidential appointments.
      </PageIntro>
      <section className="content-section">
        <h2>Core parliamentary functions</h2>
        <ul className="institutional-list">
          <li>Make laws for the peace, order, development and good governance of Uganda.</li>
          <li>Approve taxation and public expenditure.</li>
          <li>Scrutinise public policy and government administration.</li>
          <li>Debate matters of national importance.</li>
          <li>Vet appointments where the Constitution or law requires it.</li>
        </ul>
        <a className="text-link" href="https://www.parliament.go.ug/" target="_blank" rel="noopener noreferrer">Visit the Parliament of Uganda website ↗</a>
      </section>
      <SourcePanel title="The Legislature — State House" href="https://statehouse.go.ug/the-legislature/" />
    </>
  );
}

export function JudiciaryPage() {
  return (
    <>
      <PageIntro>
        The Judiciary is the arm of government responsible for interpreting and applying the law through the courts. The State House site links to the Judiciary as one of the constitutional arms of government.
      </PageIntro>
      <section className="content-section">
        <h2>Judicial independence</h2>
        <p>Information about court structure, judicial leadership, judgments and services should be taken directly from the Judiciary. This concept does not reinterpret judgments or substitute for legal advice.</p>
        <a className="text-link" href="https://judiciary.go.ug/" target="_blank" rel="noopener noreferrer">Visit the Judiciary of Uganda website ↗</a>
      </section>
      <SourcePanel title="The Judiciary — State House" href="https://statehouse.go.ug/the-judiciary/" />
    </>
  );
}

export function NationalPrioritiesPage() {
  return (
    <>
      <PageIntro>
        This section organises the national frameworks and policy references linked to the Presidency. Each document remains with its originating institution; summaries should be expanded only from the latest approved publication.
      </PageIntro>
      <LinkCards items={[
        { title: "National Development Plan IV", href: "https://www.npa.go.ug/", description: "Uganda’s current medium-term national development planning framework. Confirm the latest approved plan and publication version with the National Planning Authority." },
        { title: "Uganda Vision 2040", href: "https://www.npa.go.ug/", description: "The long-term national development vision, maintained by the National Planning Authority." },
        { title: "Tenfold Growth Strategy", href: "https://www.statehouse.go.ug/", description: "A national growth policy reference. Its current approved source and version should be confirmed before republishing detail." },
        { title: "NRM Manifesto 2026–2031", href: "https://statehouse.go.ug/wp-content/uploads/2025/09/NRM-Manifesto-2026-2031-Protecting-The-Gains.pdf", description: "The manifesto PDF is hosted on the State House website. It is a political-party publication, not a neutral government strategy document." }
      ]} />
      <section className="safety-callout">
        <strong>Classification and provenance</strong>
        <p>Government development plans, institutional strategies and political-party manifestos are different document types. They are labelled separately so that the concept does not present party material as an official government policy.</p>
      </section>
      <SourcePanel title="National Priorities — State House" href="https://statehouse.go.ug/national-priorities/" />
    </>
  );
}

export function InitiativesPage() {
  const items = [
    ["Banana Industrial Development", "Establishing value-addition and processing enterprises.", "https://presidentialinitiatives.go.ug/"],
    ["Emyooga", "A programme presented on the official initiative site as a livelihood and employment initiative.", "https://presidentialinitiatives.go.ug/"],
    ["Kisoboka Agriculture Initiative", "Promoting improved agricultural practice and household income.", "https://presidentialinitiatives.go.ug/"],
    ["Makerere University CEDAT innovation support", "Support for viable innovation ideas through institutional innovation desks.", "https://presidentialinitiatives.go.ug/"],
    ["Operation Wealth Creation", "A programme presented as supporting household income and wealth creation.", "https://presidentialinitiatives.go.ug/"],
    ["Parish Development Model", "A government last-mile service delivery model focused on household income and welfare at parish level.", "https://presidentialinitiatives.go.ug/parish-development-model-to-drive-more-smallholder-farmers-into-ugandas-money-economy/"],
    ["Poverty Alleviation Programme", "A programme area described on the official initiatives website.", "https://presidentialinitiatives.go.ug/"],
    ["Fast-Track Initiative on Ending HIV/AIDS", "A health initiative listed on the official initiatives website; consult the original source for scope and current status.", "https://presidentialinitiatives.go.ug/"],
    ["Youth Livelihood Programme", "A programme listed on the official initiatives website.", "https://presidentialinitiatives.go.ug/"],
    ["Skilling the Boy and Girl Child", "A skills initiative linked from the official programme navigation.", "https://presidentialinitiatives.go.ug/"],
    ["The 4-Acre Model", "An agricultural model linked from the official programme navigation.", "https://presidentialinitiatives.go.ug/"],
    ["Presidential Hubs", "Regional hub programme directory, with regional pages linked from the original website.", "https://presidentialinitiatives.go.ug/"]
  ];
  return (
    <>
      <PageIntro>
        The Presidential Initiatives website publishes a wider programme directory than the State House menu exposes. The list below reorganises its published programme names into one browseable catalogue. It does not reproduce unverified beneficiary figures, progress claims or programme outcomes.
      </PageIntro>
      <div className="institution-card-grid">
        {items.map(([title, description, href], index) => (
          <article className="institution-card" key={title}>
            <span className="institution-card-index">{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <a href={href} target="_blank" rel="noopener noreferrer">Open original initiative source ↗</a>
          </article>
        ))}
      </div>
      <SourcePanel title="Presidential Initiatives — official programme directory" href={officialInitiatives} />
    </>
  );
}

export function MediaCentreHubPage() {
  return (
    <>
      <PageIntro>
        The Media Centre is the Presidency’s public-information archive. The concept separates news, speeches, presidential statements, press releases, photographs and video so each item can be searched and understood in its original context.
      </PageIntro>
      <LinkCards items={[
        { title: "News", to: "/media-centre/news", description: "News and official updates attributed to the Presidential Press Unit." },
        { title: "Speeches", to: "/media-centre/speeches", description: "Speeches with original date, event context and source record." },
        { title: "Presidential Statements", to: "/media-centre/presidential-statements", description: "Presidential statements with their original publication source." },
        { title: "Press Releases", to: "/media-centre/press-releases", description: "Formal press releases and media notices." },
        { title: "Photographs", to: "/media-centre/photos", description: "Official image records, captions, credits and reuse rights." },
        { title: "Videos", to: "/media-centre/videos", description: "Video with captions, transcripts and original publisher links." }
      ]} />
      <section className="content-section">
        <h2>Official publishing channels</h2>
        <LinkCards items={[
          { title: "State House Press Unit", href: "https://statehouse.go.ug/ppu/", description: "The State House PPU archive." },
          { title: "Uganda Media Centre", href: officialUmc, description: "The government’s State House publisher page and press record." }
        ]} className="institution-card-grid institution-card-grid-3" />
      </section>
      <SourcePanel title="State House — Media Centre" href="https://statehouse.go.ug/ppu/" />
    </>
  );
}

export function PublicInformationHubPage() {
  return (
    <>
      <PageIntro>
        A single place for published service documents, public contact information, protocol guidance and answers to common questions. This concept does not accept applications, messages, bookings or personal records.
      </PageIntro>
      <LinkCards items={[
        { title: "Contact information", to: "/contact-us", description: "Published phone and postal contact details with links to official channels." },
        { title: "Protocol and visits", to: "/contact-us/protocol", description: "Public information about protocol. No appointment request or booking is offered here." },
        { title: "Client Charter", to: "/client-charter", description: "Service commitments and client responsibilities." },
        { title: "Service Delivery Standards", to: "/service-delivery-standards", description: "Published service standards and timeframes." },
        { title: "Strategic Development Plan", to: "/strategic-development-plan", description: "The institution’s published strategic plan." },
        { title: "Frequently Asked Questions", to: "/faqs", description: "Answers about this concept and how to reach official State House channels." }
      ]} />
      <SourcePanel title="State House Uganda — official website" />
    </>
  );
}

export function AboutUgandaPage() {
  return (
    <>
      <PageIntro>
        A concise national introduction with official-source links. Detailed demographics, district figures, economic statistics and current administrative data are not copied into this concept unless a current official dataset and publication date can be attached.
      </PageIntro>
      <section className="content-section">
        <h2>Uganda</h2>
        <p>Uganda is a landlocked country in East Africa. Kampala is its capital. Its public institutions, landscapes, cultures and communities are diverse and are represented through different official information and tourism channels.</p>
      </section>
      <LinkCards items={[
        { title: "Uganda Tourism Board", href: "https://utb.go.ug/", description: "Official tourism destination information and travel guidance." },
        { title: "Uganda Bureau of Statistics", href: "https://www.ubos.org/", description: "Official national statistics, census and demographic publications." },
        { title: "Office of the President", href: officialOp, description: "Official Presidency and public-sector information." }
      ]} />
      <p className="record-meta">This page is a brief orientation, not a substitute for official travel, statistical, immigration or safety advice.</p>
    </>
  );
}

export function PrimeMinisterPage() {
  return (
    <>
      <PageIntro>
        The Prime Minister is a member of the Executive and leads government business in Parliament, as described on the State House Cabinet page. The concept does not cache an officeholder name or appointment detail without a complete current official record.
      </PageIntro>
      <section className="content-section">
        <h2>Office and responsibilities</h2>
        <p>The Prime Minister’s constitutional and administrative functions are described in the Constitution and official government material. Public appointments and portfolio details should always be checked against the current Cabinet listing.</p>
        <Link className="text-link" to="/the-government/cabinet">View Cabinet information →</Link>
      </section>
      <SourcePanel title="The Cabinet — official State House listing" href="https://statehouse.go.ug/the-cabinet/" />
    </>
  );
}

export function AssentedBillsPage() {
  return (
    <>
      <PageIntro>
        The State House website provides an Assented Bills section under its Constitution and Government navigation. A complete bill entry must include the exact title, year, assent date and authoritative legislative or Gazette reference.
      </PageIntro>
      <section className="content-section">
        <h2>How the register is organised</h2>
        <div className="institution-card-grid institution-card-grid-3">
          <article className="institution-card"><span className="eyebrow">01 · IDENTIFICATION</span><h3>Bill and Act title</h3><p>Use the exact published title and Act number. Do not infer or shorten a legal title.</p></article>
          <article className="institution-card"><span className="eyebrow">02 · STATUS</span><h3>Assent information</h3><p>Show the date of assent and the corresponding parliamentary or Gazette record.</p></article>
          <article className="institution-card"><span className="eyebrow">03 · SOURCE</span><h3>Official document</h3><p>Link to the official text and retain the publisher’s version and date.</p></article>
        </div>
        <a className="text-link" href="https://www.parliament.go.ug/" target="_blank" rel="noopener noreferrer">Open the Parliament of Uganda website →</a>
      </section>
      <SourcePanel title="Assented Bills — State House navigation" href="https://statehouse.go.ug/the-constitution/" />
    </>
  );
}

export function PastPresidentsPage() {
  return (
    <>
      <PageIntro>
        The State House website lists a Past Presidents page, but the page reviewed on 31 December 2026 does not display individual historical profiles or a structured list. This concept does not invent a presidential archive to fill that gap.
      </PageIntro>
      <section className="content-section">
        <h2>Historical archive</h2>
        <p>The official history page provides contextual information about Uganda’s early State House residences and selected presidential periods. It is linked below as the available primary source.</p>
        <Link className="text-link" to="/the-state-house/history">Read State House history →</Link>
      </section>
      <SourcePanel title="Past Presidents — official page" href="https://statehouse.go.ug/the-state-house/past-presidents/" />
    </>
  );
}

export function DocumentReferencePage({ kind }) {
  const documents = {
    charter: {
      title: "State House Client Charter",
      summary: "The Client Charter is the institution’s published statement of service commitments, expected standards and responsibilities towards the public.",
      href: "https://statehouse.go.ug/state-house-client-charter-2025-2026-2029-2030"
    },
    standards: {
      title: "State House Service Delivery Standards 2025/26–2029/30",
      summary: "The Service Delivery Standards identify the institution’s services and published standards for delivery over the stated planning period.",
      href: "https://statehouse.go.ug/state-house-service-delivery-standards-2025-26-2029-30"
    },
    strategy: {
      title: "State House Strategic Plan III 2025/26–2029/30",
      summary: "The Strategic Plan is the institutional planning document for the stated five-year period. This concept links to the original document rather than reproducing an unverified extract.",
      href: "https://statehouse.go.ug/state-house-strategic-plan-iii-2025-26-2029-30"
    }
  };
  const document = documents[kind];
  if (!document) return <SourcePanel />;
  return (
    <>
      <PageIntro>{document.summary}</PageIntro>
      <section className="document-reference-card">
        <span className="eyebrow">OFFICIAL DOCUMENT · ORIGINAL PUBLISHER</span>
        <h2>{document.title}</h2>
        <p>The source document remains the authoritative version. Confirm the date and current revision before relying on its contents.</p>
        <a className="button button-primary" href={document.href} target="_blank" rel="noopener noreferrer">Open official document ↗</a>
      </section>
      <SourcePanel title="State House official document library" />
    </>
  );
}
