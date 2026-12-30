import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Search, Menu, X, ChevronDown, Moon, Sun } from "lucide-react";
import { navigation, officialFacts, socialChannels } from "../../content.js";
import { usePrefs } from "../../store.js";
import { CookieConsent } from "./consent/CookieConsent.jsx";
import { FirstVisitNotice } from "./consent/FirstVisitNotice.jsx";
import { AccessibilityToolbar } from "./AccessibilityToolbar.jsx";

function UtilityBar() {
  const {t}=useTranslation();
  const language=usePrefs((state)=>state.language);
  const setLanguage=usePrefs((state)=>state.setLanguage);
  return <div className="utility-bar">
    <p>{t("concept")}</p>
    <div className="utility-actions">
      <label className="sr-only" htmlFor="site-language">{t("language")}</label>
      <select id="site-language" value={language} onChange={(event)=>setLanguage(event.target.value)}>
        <option value="en">English</option><option value="lg">Luganda</option><option value="sw">Kiswahili</option>
      </select>
      <a href="tel:+256414231900">+256 414 231 900</a>
      <Link to="/contact-us">{t("contact")}</Link><Link to="/state-house-anti-corruption-unit">Report corruption</Link>
    </div>
  </div>;
}

function SearchDialog({open,onClose}) {
  const [query,setQuery]=useState("");
  const inputRef=useRef(null);
  const navigate=useNavigate();
  const {t}=useTranslation();
  useEffect(()=>{
    if(open){inputRef.current?.focus();}
  },[open]);
  if(!open)return null;
  const trapFocus=(event)=>{
    if(event.key!=="Tab")return;
    const nodes=event.currentTarget.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])');
    const first=nodes[0],last=nodes[nodes.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
  };
  return <div className="search-overlay" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)onClose();}}>
    <section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-dialog-title" onKeyDown={trapFocus}>
      <button className="icon-button search-dialog-close" type="button" onClick={onClose} aria-label={t("close")}><X/></button>
      <span className="eyebrow">PUBLIC INFORMATION DIRECTORY</span>
      <h2 id="search-dialog-title">{t("search")}</h2>
      <form onSubmit={(event)=>{event.preventDefault();navigate("/search?q="+encodeURIComponent(query.trim()));onClose();}}>
        <label className="sr-only" htmlFor="site-search-input">Search pages and public information</label>
        <input ref={inputRef} id="site-search-input" value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search pages, speeches, bills and initiatives" maxLength={120}/>
        <button className="button button-primary" type="submit" disabled={!query.trim()}>{t("search")}</button>
      </form>
      <p>Searches the route directory and approved demonstration content only. No external search service is contacted.</p>
      <div className="search-suggestions"><span>Suggested searches</span>{["State House mandate","Cabinet","Assented Bills","Presidential Initiatives","Past Presidents"].map((suggestion)=><button type="button" key={suggestion} onClick={()=>setQuery(suggestion)}>{suggestion}</button>)}</div>
    </section>
  </div>;
}

function Header() {
  const [mobileOpen,setMobileOpen]=useState(false);
  const [activeMenu,setActiveMenu]=useState(null);
  const [searchOpen,setSearchOpen]=useState(false);
  const menuTrigger=useRef(null);
  const activeMenuTrigger=useRef(null);
  const searchTrigger=useRef(null);
  const {t}=useTranslation();
  const theme=usePrefs((state)=>state.theme);
  const setTheme=usePrefs((state)=>state.setTheme);
  const [systemDark,setSystemDark]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia("(prefers-color-scheme: dark)");
    const update=()=>setSystemDark(media.matches);
    update();
    media.addEventListener?.("change",update);
    return ()=>media.removeEventListener?.("change",update);
  },[]);
  const resolvedTheme=theme==="system"?(systemDark?"dark":"light"):theme;

  const closeSearch=()=>{setSearchOpen(false);searchTrigger.current?.focus();};

  const closeMenus=({restoreFocus=false}={})=>{
    const target=activeMenuTrigger.current||menuTrigger.current;
    activeMenuTrigger.current=null;
    setActiveMenu(null);
    setMobileOpen(false);
    if(restoreFocus)target?.focus();
  };

  useEffect(()=>{
    const onKeyDown=(event)=>{
      if(event.key==="Escape"){
        if(searchOpen){closeSearch();}
        if(activeMenu!==null||mobileOpen)closeMenus({restoreFocus:true});
      }
    };
    const onPointerDown=(event)=>{
      if(!event.target.closest?.("[data-navigation-root]")&&(activeMenu!==null||mobileOpen))closeMenus();
    };
    document.addEventListener("keydown",onKeyDown);
    document.addEventListener("pointerdown",onPointerDown);
    return ()=>{document.removeEventListener("keydown",onKeyDown);document.removeEventListener("pointerdown",onPointerDown);};
  },[activeMenu,mobileOpen,searchOpen]);

  return <header className="site-header">
    <UtilityBar/>
    <div className="masthead container">
      <Link className="institutional-wordmark" to="/" aria-label="State House Uganda concept homepage" onClick={()=>closeMenus()}>
        <span className="wordmark-kicker">THE REPUBLIC OF UGANDA</span>
        <span className="wordmark-title">State House</span>
        <span className="wordmark-subtitle">The Presidency</span>
      </Link>
      <div className="masthead-actions">
        <button className="icon-button theme-toggle" type="button" onClick={()=>setTheme(resolvedTheme==="dark"?"light":"dark")} aria-label={resolvedTheme==="light"?"Switch to dark mode":"Switch to light mode"} title={resolvedTheme==="light"?"Switch to dark mode":"Switch to light mode"} aria-pressed={resolvedTheme==="dark"}>{resolvedTheme==="light"?<Moon aria-hidden="true"/>:<Sun aria-hidden="true"/>}</button>
        <Link className="masthead-contact" to="/contact-us">{t("contact")}</Link>
        <button ref={menuTrigger} className="icon-button mobile-menu-toggle" type="button" aria-expanded={mobileOpen} aria-controls="primary-navigation" aria-label={mobileOpen?t("closeMenu"):t("openMenu")} onClick={()=>{setMobileOpen((value)=>!value);setActiveMenu(null);}}>{mobileOpen?<X/>:<Menu/>}</button>
      </div>
    </div>
    <nav className={`primary-navigation ${mobileOpen?"is-open":""}`} id="primary-navigation" aria-label="Main navigation" data-navigation-root>
      <div className="container primary-navigation-inner">
        <NavLink end to="/" onClick={()=>closeMenus()}>{t("home")}</NavLink>
        {navigation.map((item)=>(
          <div className="navigation-item" key={item.to}>
            {item.children ? <>
              <button className="navigation-trigger" type="button" aria-expanded={activeMenu===item.label} aria-controls={`menu-${item.to.replaceAll("/","-").replaceAll(":","")}`} onClick={(event)=>{activeMenuTrigger.current=event.currentTarget;setActiveMenu((current)=>current===item.label?null:item.label);}}>
                {item.label}<ChevronDown size={14} aria-hidden="true"/>
              </button>
              <div id={`menu-${item.to.replaceAll("/","-").replaceAll(":","")}`} className={`mega-menu ${activeMenu===item.label?"is-open":""}`} hidden={activeMenu!==item.label}>
                <div className="mega-menu-heading"><span>{item.label}</span><Link to={item.to} onClick={()=>closeMenus()}>View overview →</Link></div>
                <div className="mega-menu-links">{item.children.map(([label,to])=><Link key={to} to={to} onClick={()=>closeMenus()}>{label}</Link>)}</div>
              </div>
            </> : <NavLink to={item.to} onClick={()=>closeMenus()}>{item.label}</NavLink>}
          </div>
        ))}
        <button ref={searchTrigger} className="navigation-search" type="button" onClick={()=>setSearchOpen(true)} aria-label={t("search")}><Search size={18}/></button>
      </div>
    </nav>
    <SearchDialog open={searchOpen} onClose={closeSearch}/>
  </header>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="container footer-grid">
      <section className="footer-intro"><span className="footer-kicker">INDEPENDENT DIGITAL EXPERIENCE CONCEPT</span><h2>State House</h2><p>This is a demonstration concept only. It is not the official State House website and does not provide government services.</p></section>
      <section className="footer-column"><h3>Institutions</h3><Link to="/the-state-house/overview">The State House</Link><Link to="/the-president">The President</Link><Link to="/the-vice-president">The Vice President</Link><Link to="/the-first-lady">The First Lady</Link><Link to="/the-government">The Government</Link></section>
      <section className="footer-column"><h3>Public information</h3><Link to="/national-priorities">National Priorities</Link><Link to="/presidential-initiatives">Presidential Initiatives</Link><Link to="/media-centre">Media Centre</Link><Link to="/client-charter">Client Charter</Link><Link to="/service-delivery-standards">Service Delivery Standards</Link></section>
      <section className="footer-column footer-contact"><h3>Official contact details</h3>{officialFacts.map((fact)=><p key={fact.label}><strong>{fact.label}:</strong> {fact.href?<a href={fact.href}>{fact.value}</a>:fact.value}</p>)}<h3 className="social-heading">Social channels listed by State House</h3><p>{socialChannels.join(" · ")}</p></section>
    </div>
    <div className="footer-legal"><div className="container footer-legal-inner"><span>Independent concept · Demonstration only</span><nav aria-label="Legal links"><Link to="/legal/privacy">Privacy</Link><Link to="/legal/terms">Terms</Link><Link to="/legal/cookies">Cookies</Link><Link to="/legal/accessibility">Accessibility</Link><Link to="/legal/verify-official-site">Verify official site</Link><Link to="/sitemap">Sitemap</Link></nav></div></div>
  </footer>;
}

export function SiteShell({children}) {
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <Header/>
    <main id="main-content" tabIndex="-1">{children}</main>
    <Footer/>
    <AccessibilityToolbar/>
    <CookieConsent/>
    <FirstVisitNotice/>
    <div className="demo-ribbon" role="note">MOCK DATA — DEMONSTRATION ONLY</div>
  </>;
}