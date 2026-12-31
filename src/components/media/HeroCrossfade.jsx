import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { usePrefs } from "../../store.js";

const HERO_INTERVAL = 5000;
const REQUIRED_SLIDES = 10;
const STORAGE_KEY = "statehouse-hero-cycle-anchor-v1";

function readCycleAnchor() {
  try {
    const stored = Number(window.localStorage.getItem(STORAGE_KEY));
    if (Number.isFinite(stored) && stored > 0) return stored;
    const created = Date.now();
    window.localStorage.setItem(STORAGE_KEY, String(created));
    return created;
  } catch {
    return Date.now();
  }
}

export function HeroCrossfade({ slides = [] }) {
  const approvedSlides = useMemo(() => slides.filter((slide) => (
    slide.rightsStatus === "approved" && slide.url && slide.alt && slide.caption
    && slide.credit && slide.sourceUrl && slide.license && slide.licenseUrl
    && Number.isInteger(slide.width) && Number.isInteger(slide.height)
  )), [slides]);
  const [cycleAnchor, setCycleAnchor] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const pauseMotion = usePrefs((state) => state.pauseMotion);

  useEffect(() => {
    if (approvedSlides.length !== REQUIRED_SLIDES) return undefined;
    const anchor = readCycleAnchor();
    setCycleAnchor(anchor);
    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)") || {
      matches: true, addEventListener: () => {}, removeEventListener: () => {}
    };
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    const updateVisibility = () => setPageVisible(document.visibilityState === "visible");
    updateMotion();
    updateVisibility();
    motionQuery.addEventListener?.("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      motionQuery.removeEventListener?.("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, [approvedSlides.length]);

  useEffect(() => {
    if (cycleAnchor === null || approvedSlides.length !== REQUIRED_SLIDES) return undefined;
    const syncSlide = () => setActiveIndex(Math.floor(Math.max(0, Date.now() - cycleAnchor) / HERO_INTERVAL) % REQUIRED_SLIDES);
    syncSlide();
    if (reducedMotion || pauseMotion || paused || hovered || focused || !pageVisible) return undefined;
    const elapsed = Math.max(0, Date.now() - cycleAnchor);
    const remainder = elapsed % HERO_INTERVAL;
    const timer = window.setTimeout(syncSlide, HERO_INTERVAL - remainder + 20);
    return () => window.clearTimeout(timer);
  }, [approvedSlides.length, cycleAnchor, focused, hovered, pageVisible, pauseMotion, paused, reducedMotion, activeIndex]);

  if (approvedSlides.length !== REQUIRED_SLIDES) return null;

  const setSlide = (index) => {
    const next = (index + REQUIRED_SLIDES) % REQUIRED_SLIDES;
    const nextAnchor = Date.now() - (next * HERO_INTERVAL);
    try { window.localStorage.setItem(STORAGE_KEY, String(nextAnchor)); } catch { /* Storage may be unavailable. */ }
    setCycleAnchor(nextAnchor);
    setActiveIndex(next);
  };
  const resume = () => {
    const nextAnchor = Date.now() - (activeIndex * HERO_INTERVAL);
    try { window.localStorage.setItem(STORAGE_KEY, String(nextAnchor)); } catch { /* Storage may be unavailable. */ }
    setCycleAnchor(nextAnchor);
    setPaused(false);
  };
  const current = approvedSlides[activeIndex];

  return (
    <div
      className="hero-carousel"
      data-hero-crossfade
      data-active-index={activeIndex}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photographs of Uganda"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    >
      <div className="hero-carousel-slides" aria-live="off">
        {approvedSlides.map((slide, index) => {
          const isNearby = index === activeIndex || index === (activeIndex + 1) % REQUIRED_SLIDES;
          return (
            <figure className={`hero-carousel-slide ${index === activeIndex ? "is-active" : ""}`} key={slide.id} aria-hidden={index !== activeIndex}>
              <img
                className="parallax-photo"
                src={isNearby ? slide.url : undefined}
                alt={index === activeIndex ? slide.alt : ""}
                width={slide.width}
                height={slide.height}
                loading={index === activeIndex ? "eager" : "lazy"}
                fetchPriority={index === activeIndex ? "high" : "auto"}
                decoding="async"
              />
            </figure>
          );
        })}
      </div>
      <div className="hero-slide-caption" aria-live="polite">
        <strong>{current.caption}</strong>
        <span>Photograph: {current.credit} · <a href={current.sourceUrl} target="_blank" rel="noopener noreferrer">Source</a> · <a href={current.licenseUrl} target="_blank" rel="noopener noreferrer">{current.license}</a></span>
        {current.context && <small>{current.context}</small>}
      </div>
      <div className="hero-carousel-ui">
        <div className="hero-carousel-controls" aria-label="Slideshow controls">
          <button type="button" onClick={() => setSlide(activeIndex - 1)} aria-label="Previous photograph"><ChevronLeft aria-hidden="true" /></button>
          <span className="hero-slide-count" aria-live="off">{String(activeIndex + 1).padStart(2, "0")} / 10</span>
          <button type="button" onClick={() => setSlide(activeIndex + 1)} aria-label="Next photograph"><ChevronRight aria-hidden="true" /></button>
          <button type="button" onClick={() => paused ? resume() : setPaused(true)} aria-label={paused ? "Resume slideshow" : "Pause slideshow"} aria-pressed={paused}>
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
        </div>
        <div className="hero-carousel-dots" aria-label="Choose a photograph">
          {approvedSlides.map((slide, index) => (
            <button key={slide.id} type="button" className={index === activeIndex ? "is-active" : ""} onClick={() => setSlide(index)} aria-label={`Show photograph ${index + 1}: ${slide.caption}`} aria-current={index === activeIndex ? "true" : undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}
