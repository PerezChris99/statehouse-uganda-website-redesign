import { useEffect, useMemo, useState } from "react";
import { Pause, Play } from "lucide-react";

const HERO_INTERVAL = 7000;
const REQUIRED_SLIDES = 10;

export function HeroCrossfade({ slides = [] }) {
  const approvedSlides = useMemo(() => slides.filter((slide) => (
    slide.rightsStatus === "approved"
    && slide.url
    && slide.alt
    && slide.caption
    && slide.credit
    && slide.sourceUrl
    && slide.license
    && slide.licenseUrl
    && Number.isInteger(slide.width)
    && Number.isInteger(slide.height)
  )), [slides]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    if (approvedSlides.length !== REQUIRED_SLIDES) return undefined;

    const target = document.querySelector("[data-hero-crossfade]");
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
        setIsVisible(entries.some((entry) => entry.isIntersecting));
      }, { threshold: 0.05 })
      : null;

    if (observer && target) observer.observe(target);
    else setIsVisible(true);

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)") || {
      matches: true,
      addEventListener: () => {},
      removeEventListener: () => {}
    };
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    const updateVisibility = () => setPageVisible(document.visibilityState === "visible");

    updateMotion();
    updateVisibility();
    motionQuery.addEventListener?.("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      observer?.disconnect();
      motionQuery.removeEventListener?.("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, [approvedSlides.length]);

  useEffect(() => {
    if (
      approvedSlides.length !== REQUIRED_SLIDES
      || reducedMotion
      || paused
      || hovered
      || !isVisible
      || !pageVisible
    ) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % REQUIRED_SLIDES);
    }, HERO_INTERVAL);

    return () => window.clearInterval(timer);
  }, [approvedSlides.length, hovered, isVisible, pageVisible, paused, reducedMotion]);

  if (approvedSlides.length !== REQUIRED_SLIDES) return null;

  return (
    <div
      className="hero-carousel"
      data-hero-crossfade
      role="region"
      aria-roledescription="carousel"
      aria-label="Photographs of Uganda"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setPaused(true)}
    >
      <div className="hero-carousel-slides" aria-live="off">
        {approvedSlides.map((slide, index) => {
          const isNearby = index === activeIndex
            || index === (activeIndex + 1) % REQUIRED_SLIDES
            || index === (activeIndex - 1 + REQUIRED_SLIDES) % REQUIRED_SLIDES;

          return (
            <figure
              className={`hero-carousel-slide ${index === activeIndex ? "is-active" : ""}`}
              key={slide.id}
              aria-hidden={index !== activeIndex}
            >
              <img
                src={isNearby ? slide.url : undefined}
                alt={index === activeIndex ? slide.alt : ""}
                width={slide.width}
                height={slide.height}
                loading={index === activeIndex ? "eager" : "lazy"}
                fetchPriority={index === activeIndex ? "high" : "auto"}
                decoding="async"
              />
              <figcaption className="hero-slide-caption">
                <strong>{slide.caption}</strong>
                <span>
                  Photograph: {slide.credit} ·{" "}
                  <a href={slide.sourceUrl} target="_blank" rel="noopener noreferrer" tabIndex={index === activeIndex ? 0 : -1}>Source</a>
                  {" · "}<a href={slide.licenseUrl} target="_blank" rel="noopener noreferrer" tabIndex={index === activeIndex ? 0 : -1}>{slide.license}</a>
                </span>
                {slide.context && <small>{slide.context}</small>}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="hero-carousel-ui">
        {!reducedMotion && (
          <div className="hero-carousel-controls">
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
              aria-pressed={paused}
            >
              {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </button>
          </div>
        )}
        <div className="hero-carousel-dots" role="group" aria-label="Choose a photograph">
          {approvedSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={index === activeIndex ? "is-active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show photograph: ${slide.caption}`}
              aria-current={index === activeIndex ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
