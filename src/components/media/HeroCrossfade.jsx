import { useEffect, useMemo, useState } from "react";

const HERO_INTERVAL = 7000;

export function HeroCrossfade({ slides = [] }) {
  const approvedSlides = useMemo(() => slides
    .filter((slide) => slide.rightsStatus === "approved"
      && slide.url && slide.alt && slide.caption && slide.credit
      && Number.isInteger(slide.width) && Number.isInteger(slide.height))
    .slice(0, 5), [slides]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    if (approvedSlides.length !== 5) return undefined;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener?.("change", updateMotion);
    const target = document.querySelector("[data-hero-crossfade]");
    if (!target) return () => media.removeEventListener?.("change", updateMotion);
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => setIsVisible(entries.some((entry) => entry.isIntersecting)))
      : null;
    if (observer) observer.observe(target);
    else setIsVisible(true);
    return () => {
      observer?.disconnect();
      media.removeEventListener?.("change", updateMotion);
    };
  }, [approvedSlides.length]);

  useEffect(() => {
    if (approvedSlides.length !== 5 || reducedMotion || !isVisible) return undefined;
    const nextSlide = () => {
      if (document.visibilityState === "visible") {
        setActiveIndex((current) => (current + 1) % 5);
      }
    };
    const timer = window.setInterval(nextSlide, HERO_INTERVAL);
    const onVisibility = () => {
      if (document.visibilityState !== "visible") return;
      setActiveIndex((current) => current);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [approvedSlides.length, isVisible, reducedMotion]);

  if (approvedSlides.length !== 5) return null;

  return <div className="hero-carousel" data-hero-crossfade role="group" aria-roledescription="carousel" aria-label="Official State House photography">
    {approvedSlides.map((slide, index) => <figure className={`hero-carousel-slide ${index === activeIndex ? "is-active" : ""}`} key={slide.id || slide.url} aria-hidden={index !== activeIndex}>
      <img
        src={slide.url}
        alt={slide.alt}
        width={slide.width}
        height={slide.height}
        loading={index === 0 ? "eager" : "lazy"}
        decoding="async"
      />
      {index === activeIndex && <figcaption>{slide.caption} · Credit: {slide.credit}</figcaption>}
    </figure>)}
  </div>;
}
