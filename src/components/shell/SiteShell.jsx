import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Search, X, ChevronDown, Home, Users, Landmark, Building2, MoreHorizontal, ArrowUpRight, ArrowUp } from "lucide-react";
import { navigation, officialFacts, socialChannels } from "../../content.js";
import { usePrefs } from "../../store.js";
import { CookieConsent } from "./consent/CookieConsent.jsx";
import { FirstVisitNotice } from "./consent/FirstVisitNotice.jsx";
import { AccessibilityToolbar } from "./AccessibilityToolbar.jsx";

function SearchDialog({ open, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const trapFocus = (event) => {
    if (event.key !== "Tab") return;
    const nodes = event.currentTarget.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])');
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return createPortal(
    <div className="search-overlay" data-search-overlay role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-dialog-title" onKeyDown={trapFocus}>
        <button className="icon-button search-dialog-close" type="button" onClick={onClose} aria-label={t("close")}><X aria-hidden="true" /></button>
        <span className="eyebrow">PUBLIC INFORMATION DIRECTORY</span>
        <h2 id="search-dialog-title">{t("search")}</h2>
        <form onSubmit={(event) => {
          event.preventDefault();
          navigate("/search?q=" + encodeURIComponent(query.trim()));
          onClose();
        }}>
          <label className="sr-only" htmlFor="site-search-input">Search pages and public information</label>
          <input ref={inputRef} id="site-search-input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages, speeches, bills and initiatives" maxLength={120} />
          <button className="button button-primary" type="submit" disabled={!query.trim()}>{t("search")}</button>
        </form>
        <p>Searches the route directory and approved demonstration content only. No external search service is contacted.</p>
        <div className="search-suggestions">
          <span>Suggested searches</span>
          {["State House mandate", "Cabinet", "Assented Bills", "Presidential Initiatives", "Past Presidents"].map((suggestion) => (
            <button type="button" key={suggestion} onClick={() => setQuery(suggestion)}>{suggestion}</button>
          ))}
        </div>
      </section>
    </div>
    , document.body
  );
}

const mobilePrimaryLinks = [
  { label: "Home", to: "/", Icon: Home, end: true },
  { label: "Presidency", to: "/the-presidency", Icon: Users },
  { label: "State House", to: "/the-state-house", Icon: Landmark },
  { label: "Government", to: "/the-government", Icon: Building2 }
];
const mobileMorePaths = [
  "/national-priorities", "/presidential-initiatives", "/media-centre",
  "/public-information", "/contact-us", "/about-uganda", "/faqs",
  "/sitemap", "/state-house-anti-corruption-unit"
];

function MobileNavigation({ moreOpen, onToggleMore, onCloseMore, onSearch, closeButtonRef, moreButtonRef, language, setLanguage }) {
  const location = useLocation();
  const moreActive = mobileMorePaths.some((path) => location.pathname === path || location.pathname.startsWith(path + "/"));

  return (
    <div className="mobile-navigation" data-mobile-dock-root>
      {moreOpen && <button className="mobile-more-scrim" type="button" aria-label="Close the additional navigation menu" onClick={onCloseMore} />}
      <section className="mobile-more-sheet" id="mobile-more-sheet" aria-labelledby="mobile-more-title" hidden={!moreOpen}>
        <div className="mobile-more-heading">
          <div><span className="eyebrow">SITE DIRECTORY</span><h2 id="mobile-more-title">All sections</h2></div>
          <button ref={closeButtonRef} className="mobile-more-close" type="button" onClick={onCloseMore} aria-label="Close additional navigation"><X aria-hidden="true" /></button>
        </div>
        <div className="mobile-more-tools">
          <button type="button" className="mobile-more-search" onClick={onSearch}>
            <Search aria-hidden="true" /><span>Search the site</span><ArrowUpRight aria-hidden="true" />
          </button>
          <label className="mobile-language-control" htmlFor="mobile-site-language">
            Language
            <select id="mobile-site-language" value={language} onChange={(event) => setLanguage(event.target.value)}>
              <option value="en">English</option><option value="lg">Luganda</option><option value="sw">Kiswahili</option>
            </select>
          </label>
        </div>
        <div className="mobile-more-groups">
          {navigation.map((item) => (
            <section className="mobile-more-group" key={item.to}>
              <h3><Link to={item.to} onClick={onCloseMore}>{item.label}</Link></h3>
              <ul>{(item.children || []).map(([label, to]) => (
                <li key={to}><Link to={to} onClick={onCloseMore}>{label}</Link></li>
              ))}</ul>
            </section>
          ))}
        </div>
        <section className="mobile-more-extras" aria-labelledby="mobile-more-extras-title">
          <h3 id="mobile-more-extras-title">More information</h3>
          <div>
            <Link to="/about-uganda" onClick={onCloseMore}>About Uganda</Link>
            <Link to="/faqs" onClick={onCloseMore}>FAQs</Link>
            <Link to="/contact-us" onClick={onCloseMore}>Contact information</Link>
            <Link to="/contact-us/protocol" onClick={onCloseMore}>Protocol and visits</Link>
            <Link to="/state-house-anti-corruption-unit" onClick={onCloseMore}>Anti-Corruption Unit</Link>
            <Link to="/sitemap" onClick={onCloseMore}>Sitemap</Link>
            <Link to="/legal/accessibility" onClick={onCloseMore}>Accessibility</Link>
            <Link to="/legal/verify-official-site" onClick={onCloseMore}>Verify the official website</Link>
          </div>
        </section>
        <p className="mobile-more-notice">Independent concept · Demonstration only · Not a government service.</p>
      </section>

      <nav className="mobile-tabbar" aria-label="Mobile primary navigation">
        {mobilePrimaryLinks.map(({ label, to, Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => isActive ? "mobile-tab is-active" : "mobile-tab"} onClick={onCloseMore}>
            <Icon aria-hidden="true" /><span>{label}</span>
          </NavLink>
        ))}
        <button ref={moreButtonRef} className={moreOpen || moreActive ? "mobile-tab mobile-tab-more is-active" : "mobile-tab mobile-tab-more"} type="button" aria-expanded={moreOpen} aria-controls="mobile-more-sheet" onClick={onToggleMore}>
          {moreOpen ? <X aria-hidden="true" /> : <MoreHorizontal aria-hidden="true" />}<span>More</span>
        </button>
      </nav>
    </div>
  );
}

function Header() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchOrigin, setSearchOrigin] = useState("desktop");
  const activeMenuTrigger = useRef(null);
  const searchTrigger = useRef(null);
  const moreButtonRef = useRef(null);
  const moreCloseButtonRef = useRef(null);
  const { t } = useTranslation();
  const language = usePrefs((state) => state.language);
  const setLanguage = usePrefs((state) => state.setLanguage);

  const openSearch = (origin = "desktop") => {
    setSearchOrigin(origin);
    setSearchOpen(true);
    setActiveMenu(null);
  };
  const closeSearch = () => {
    setSearchOpen(false);
    if (searchOrigin === "mobile") {
      setMoreOpen(false);
      moreButtonRef.current?.focus();
    } else {
      searchTrigger.current?.focus();
    }
  };
  const closeMore = ({ restoreFocus = false } = {}) => {
    setMoreOpen(false);
    if (restoreFocus) moreButtonRef.current?.focus();
  };
  const closeMenus = ({ restoreFocus = false } = {}) => {
    const target = activeMenuTrigger.current;
    activeMenuTrigger.current = null;
    setActiveMenu(null);
    if (restoreFocus) target?.focus();
  };

  useEffect(() => {
    if (moreOpen) moreCloseButtonRef.current?.focus();
  }, [moreOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch("desktop");
        return;
      }
      if (event.key === "Escape") {
        if (searchOpen) closeSearch();
        if (activeMenu !== null) closeMenus({ restoreFocus: true });
        if (moreOpen) closeMore({ restoreFocus: true });
      }
    };
    const onPointerDown = (event) => {
      const target = event.target;
      if (!target.closest?.("[data-navigation-root]") && activeMenu !== null) closeMenus();
      if (!target.closest?.("[data-mobile-dock-root]") && moreOpen) closeMore();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [activeMenu, moreOpen, searchOpen]);

  return (
    <header className="site-header">
      <div className="masthead container">
        <div className="masthead-brand">
          <Link className="institutional-wordmark" to="/" aria-label="State House Uganda concept homepage" onClick={() => closeMenus()}>
            <svg className="statehouse-crest" viewBox="0 0 64 72" role="img" aria-label="Crested crane emblem" focusable="false"><path d="M31 5c-2-3 0-5 2-4l1 4 3-3 1 5 4-2-1 6-5 3-3-2-3 3-2-4 3-6Z" fill="#d8b968"/><path d="M29 15c-5 2-7 7-5 12 2 4 7 5 11 3 3-2 5-6 4-10-1-4-5-7-10-5Z" fill="#e4ca8b"/><path d="M37 18c7 0 10 4 10 9 0 4-3 7-7 8l-4-3c4-1 6-3 6-6 0-2-2-4-5-4l-3 1-2-3 5-2Z" fill="#d8b968"/><path d="m45 25 9 2-9 2-3-1 3-3Z" fill="#e4ca8b"/><path d="M25 28c-7 3-11 8-12 14 5 6 15 9 25 5 6-2 9-7 9-12-4 2-9 2-13-1-3-2-5-4-9-6Z" fill="#d8b968"/><path d="M31 34c-2 8-1 14 4 18 4 3 7 2 10-1-5 1-7-2-8-6-1-4 0-7 2-10l-3-2-5 1Z" fill="#e4ca8b"/><path d="M34 49 30 65m9-13 2 13m-14-1h7m5 0h7" fill="none" stroke="#e4ca8b" strokeWidth="2.2" strokeLinecap="round"/><path d="M9 65h47" stroke="#d8b968" strokeWidth="2"/></svg>
            <span className="wordmark-copy"><span className="wordmark-kicker">THE REPUBLIC OF UGANDA</span>
            <span className="wordmark-title">State House</span>
            <span className="wordmark-subtitle">The Presidency</span></span>
          </Link>
          <span className="masthead-concept-label"><span>INDEPENDENT CONCEPT</span>Demonstration only</span>
        </div>
        <div className="masthead-actions">
          <label className="masthead-language" htmlFor="site-language">
            <span className="sr-only">{t("language")}</span>
            <select id="site-language" value={language} onChange={(event) => setLanguage(event.target.value)}>
              <option value="en">EN</option><option value="lg">LG</option><option value="sw">SW</option>
            </select>
          </label>
          <a className="masthead-phone" href="tel:+256414231900">+256 414 231 900</a>
          <Link className="masthead-contact" to="/contact-us">{t("contact")}</Link>
        </div>
      </div>

      <nav className="primary-navigation" id="primary-navigation" aria-label="Main navigation" data-navigation-root>
        <div className="container primary-navigation-inner">
          <NavLink end to="/" onClick={() => closeMenus()}>{t("home")}</NavLink>
          {navigation.map((item) => (
            <div className="navigation-item" key={item.to}>
              {item.children ? (
                <>
                  <button className="navigation-trigger" type="button" aria-expanded={activeMenu === item.label} aria-controls={`menu-${item.to.replaceAll("/", "-").replaceAll(":", "")}`} onClick={(event) => {
                    activeMenuTrigger.current = event.currentTarget;
                    setActiveMenu((current) => current === item.label ? null : item.label);
                  }}>
                    {item.label}<ChevronDown size={14} aria-hidden="true" />
                  </button>
                  <div id={`menu-${item.to.replaceAll("/", "-").replaceAll(":", "")}`} className={activeMenu === item.label ? "mega-menu is-open" : "mega-menu"} hidden={activeMenu !== item.label}>
                    <div className="mega-menu-heading">
                      <span>{item.label}</span>
                      <Link to={item.to} onClick={() => closeMenus()}>View overview <ArrowUpRight size={14} /></Link>
                    </div>
                    <div className="mega-menu-links">
                      {item.children.map(([label, to]) => <Link key={to} to={to} onClick={() => closeMenus()}>{label}</Link>)}
                    </div>
                  </div>
                </>
              ) : <NavLink to={item.to} onClick={() => closeMenus()}>{item.label}</NavLink>}
            </div>
          ))}
          <button ref={searchTrigger} className="navigation-search" type="button" onClick={() => openSearch("desktop")} aria-label={t("search")} aria-keyshortcuts="Control+K Meta+K">
            <Search size={18} aria-hidden="true" />
          </button>
        </div>
      </nav>

      <MobileNavigation
        moreOpen={moreOpen}
        onToggleMore={() => {
          setMoreOpen((value) => !value);
          setActiveMenu(null);
        }}
        onCloseMore={() => closeMore()}
        onSearch={() => openSearch("mobile")}
        closeButtonRef={moreCloseButtonRef}
        moreButtonRef={moreButtonRef}
        language={language}
        setLanguage={setLanguage}
      />
      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <section className="footer-brand">
          <span className="footer-kicker">INDEPENDENT CONCEPT</span>
          <h2>State House</h2>
          <p>Demonstration only. Not the official State House website or a government service.</p>
        </section>
        <nav className="footer-column" aria-label="Presidency and State House">
          <h3>Presidency &amp; State House</h3>
          <Link to="/the-presidency">The Presidency</Link>
          <Link to="/the-president">The President</Link>
          <Link to="/the-vice-president">The Vice President</Link>
          <Link to="/the-first-lady">The First Lady</Link>
          <Link to="/the-state-house">State House</Link>
          <Link to="/the-state-house/history">History</Link>
          <Link to="/the-state-house/administration">Administration</Link>
          <Link to="/the-state-house/past-presidents">Past Presidents</Link>
        </nav>
        <nav className="footer-column" aria-label="Government and institutions">
          <h3>Government &amp; Institutions</h3>
          <Link to="/the-government">Government</Link>
          <Link to="/the-government/institutional-atlas">Institutional Atlas</Link>
          <Link to="/the-government/cabinet">Cabinet</Link>
          <Link to="/the-government/constitution">Constitution</Link>
          <Link to="/the-government/executive">Executive</Link>
          <Link to="/the-government/judiciary">Judiciary</Link>
          <Link to="/the-government/legislature">Legislature</Link>
          <Link to="/the-government/assented-bills">Assented Bills</Link>
        </nav>
        <nav className="footer-column" aria-label="National direction and media">
          <h3>National Direction &amp; Media</h3>
          <Link to="/national-priorities">National Priorities</Link>
          <Link to="/presidential-initiatives">Presidential Initiatives</Link>
          <Link to="/media-centre">Media Centre</Link>
          <Link to="/media-centre/news">News</Link>
          <Link to="/media-centre/speeches">Speeches</Link>
          <Link to="/media-centre/press-releases">Press Releases</Link>
          <Link to="/media-centre/photos">Photographs</Link>
          <Link to="/media-centre/videos">Videos</Link>
        </nav>
        <nav className="footer-column" aria-label="Public information and guidance">
          <h3>Public Information</h3>
          <Link to="/public-information">Public Information</Link>
          <Link to="/public-information/documents">Public Documents</Link>
          <Link to="/client-charter">Client Charter</Link>
          <Link to="/service-delivery-standards">Service Delivery Standards</Link>
          <Link to="/strategic-development-plan">Strategic Development Plan</Link>
          <Link to="/contact-us">Contact</Link>
          <Link to="/contact-us/protocol">Protocol</Link>
          <Link to="/state-house-anti-corruption-unit">Anti-Corruption Unit</Link>
          <Link to="/faqs">FAQs</Link>
          <Link to="/sitemap">Site map</Link>
        </nav>
        <section className="footer-column footer-contact">
          <h3>Contact &amp; References</h3>
          {officialFacts.map((fact) => <p key={fact.label}><strong>{fact.label}:</strong> {fact.href ? <a href={fact.href}>{fact.value}</a> : fact.value}</p>)}
          <a href="https://www.vicepresident.go.ug/national-symbols/" target="_blank" rel="noopener noreferrer">National symbols</a>
          <a href="https://www.mediacentre.go.ug/gallery" target="_blank" rel="noopener noreferrer">Media archive</a>
          <p className="footer-social-note">Channels listed by the State House source: {socialChannels.join(" · ")}</p>
        </section>
      </div>
      <div className="footer-legal">
        <div className="container footer-legal-inner">
          <span>Independent concept · Demonstration only</span>
          <nav aria-label="Legal links">
            <Link to="/legal/privacy">Privacy</Link><Link to="/legal/terms">Terms</Link><Link to="/legal/cookies">Cookies</Link>
            <Link to="/legal/accessibility">Accessibility</Link><Link to="/legal/data-protection">Data protection</Link>
            <Link to="/legal/copyright">Copyright</Link><Link to="/legal/disclaimer">Disclaimer</Link>
            <Link to="/legal/verify-official-site">Verify official site</Link>
          </nav>
          <a className="footer-designed-by" href="https://kweeziperez.com" target="_blank" rel="noopener noreferrer">Designed by Perez</a>
        </div>
      </div>
    </footer>
  );
}


function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => {
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setVisible(window.scrollY > 280 && remaining < 520);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  if (!visible) return null;
  return <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} aria-label="Back to top">
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M31 8 34 3l2 5 4-3-1 7-5 4-3-3-3 4-2-5 5-4Z" fill="currentColor"/><path d="M31 17c-7 1-10 7-8 12 2 4 6 5 10 3 4-2 5-6 4-10-1-3-3-5-6-5Z" fill="currentColor"/><path d="M37 19c7-1 11 3 11 8 0 4-3 7-8 8l-3-3c4-1 6-3 6-5 0-2-2-4-5-4l-3 1-2-3 4-2Z" fill="currentColor"/><path d="m45 26 10 1-10 3-4-2 4-2Z" fill="currentColor"/><path d="M25 30c-7 3-11 8-12 14 7 7 18 9 27 4 5-3 8-7 8-12-5 2-10 1-14-2-3-2-5-3-9-4Z" fill="currentColor"/><path d="M33 36c-2 8-1 13 4 17 4 3 7 2 10-1-5 1-7-2-8-6-1-4 0-7 2-10l-3-2-5 2Z" fill="currentColor"/><path d="m34 51-4 12m9-11 2 11m-14 0h7m5 0h7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg>
    <ArrowUp size={16} aria-hidden="true"/>
  </button>;
}

export function SiteShell({ children }) {
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <Header />
    <main id="main-content" tabIndex="-1">{children}</main>
    <Footer />
    <BackToTop />
    <AccessibilityToolbar />
    <CookieConsent />
    <FirstVisitNotice />
    <div className="demo-ribbon" role="note">MOCK DATA — DEMONSTRATION ONLY</div>
  </>;
}
