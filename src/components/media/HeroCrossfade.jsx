import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePrefs } from "../../store.js";
import {
  fallbackToOriginalImage,
  optimizedHeroImageProps,
  preloadHeroImage
} from "./optimizedHeroImage.js";

const HERO_INTERVAL = 5000;

export function HeroCrossfade({ slides = [] }) {
  const approvedSlides = useMemo(() => slides.filter((slide) => (
    slide.rightsStatus === "approved" && slide.url && slide.alt && slide.caption
    && slide.credit && slide.sourceUrl && slide.license && slide.licenseUrl
    && Number.isInteger(slide.width) && Number.isInteger(slide.height)
  )), [slides]);
  const slideCount = approvedSlides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedIndexes, setLoadedIndexes] = useState(() => new Set());
  const [failedIndexes, setFailedIndexes] = useState(() => new Set());
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const carouselRef = useRef(null);
  const loadedIndexesRef = useRef(new Set());
  const failedIndexesRef = useRef(new Set());
  const preloadPromisesRef = useRef(new Map());

  const pauseMotion = usePrefs((state) => state.pauseMotion);

  // Scroll-linked translation is active on desktop and touch screens.
  // It uses requestAnimationFrame, a larger desktop travel range, and no
  // background-attachment dependency, so it stays smooth during real scroll.
  useEffect(() => {
    if (slideCount === 0 || pauseMotion) return undefined;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const clearParallax = () => {
      carouselRef.current?.querySelectorAll(".hero-slide-image").forEach((image) => {
        image.style.removeProperty("--hero-parallax-y");
      });
    };

    const update = () => {
      if (reducedMotionQuery.matches || document.visibilityState !== "visible") {
        clearParallax();
        return;
      }
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const carousel = carouselRef.current;
        if (!carousel) return;
        const bounds = carousel.getBoundingClientRect();
        const viewportCenter = window.innerHeight / 2;
        const carouselCenter = bounds.top + bounds.height / 2;
        const isNarrowViewport = window.matchMedia("(max-width: 900px)").matches;
        const travelLimit = isNarrowViewport ? 54 : 88;
        const sensitivity = isNarrowViewport ? 0.13 : 0.16;
        const displacement = Math.max(
          -travelLimit,
          Math.min(travelLimit, (viewportCenter - carouselCenter) * sensitivity)
        );

        carousel.querySelectorAll(".hero-slide-image").forEach((image) => {
          image.style.setProperty("--hero-parallax-y", displacement.toFixed(2) + "px");
        });
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("visibilitychange", update);
    reducedMotionQuery.addEventListener?.("change", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("visibilitychange", update);
      reducedMotionQuery.removeEventListener?.("change", update);
      if (frame) window.cancelAnimationFrame(frame);
      clearParallax();
    };
  }, [pauseMotion, slideCount]);

  const markLoaded = useCallback((index) => {
    loadedIndexesRef.current.add(index);
    setLoadedIndexes((current) => {
      if (current.has(index)) return current;
      const next = new Set(current);
      next.add(index);
      return next;
    });
  }, []);

  const markFailed = useCallback((index) => {
    failedIndexesRef.current.add(index);
    setFailedIndexes((current) => {
      if (current.has(index)) return current;
      const next = new Set(current);
      next.add(index);
      return next;
    });
  }, []);

  // Transform and edge-cache hero images at responsive widths. The helper
  // retries the original public image once if the optimizer cannot serve it.
  const preloadSlide = useCallback((index) => {
    if (loadedIndexesRef.current.has(index)) return Promise.resolve(true);
    if (failedIndexesRef.current.has(index)) return Promise.resolve(false);
    if (preloadPromisesRef.current.has(index)) return preloadPromisesRef.current.get(index);

    const slide = approvedSlides[index];
    if (!slide || typeof window === "undefined") return Promise.resolve(false);

    const promise = preloadHeroImage(slide.url, { sizes: "100vw", width: 1280, quality: 76 })
      .then((ready) => {
        if (ready) markLoaded(index);
        else markFailed(index);
        return ready;
      })
      .catch(() => {
        markFailed(index);
        return false;
      });

    preloadPromisesRef.current.set(index, promise);
    return promise;
  }, [approvedSlides, markFailed, markLoaded]);

  const activateIndex = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  const activateNextAvailable = useCallback(async (startingIndex) => {
    for (let offset = 0; offset < approvedSlides.length; offset += 1) {
      const candidate = (startingIndex + offset) % approvedSlides.length;
      if (failedIndexesRef.current.has(candidate)) continue;
      const ready = loadedIndexesRef.current.has(candidate) || await preloadSlide(candidate);
      if (ready) {
        activateIndex(candidate);
        return true;
      }
    }
    return false;
  }, [activateIndex, approvedSlides.length, preloadSlide]);

  useEffect(() => {
    if (slideCount === 0) return undefined;
    const updateVisibility = () => setPageVisible(document.visibilityState === "visible");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, [slideCount]);

  useEffect(() => {
    if (slideCount === 0) return;
    const nextIndex = (activeIndex + 1) % slideCount;
    if (!failedIndexesRef.current.has(nextIndex)) void preloadSlide(nextIndex);
  }, [activeIndex, approvedSlides.length, preloadSlide]);

  useEffect(() => {
    if (
      slideCount < 2 || pauseMotion || hovered || focused || !pageVisible
    ) return undefined;

    // Give every displayed photograph a full five seconds. A per-slide
    // timeout avoids wall-clock catch-up jumps after reloads or long pauses.
    // The next image is already being preloaded by the effect above.
    const timer = window.setTimeout(() => {
      void activateNextAvailable((activeIndex + 1) % slideCount);
    }, HERO_INTERVAL);

    return () => window.clearTimeout(timer);
  }, [
    activeIndex, activateNextAvailable, focused, hovered,
    pageVisible, pauseMotion, slideCount
  ]);

  if (slideCount === 0) return null;

  const current = approvedSlides[activeIndex];

  return (
    <div
      ref={carouselRef}
      className="hero-carousel"
      data-hero-crossfade
      data-active-index={activeIndex}
      data-interval-ms={HERO_INTERVAL}
      data-loaded-count={loadedIndexes.size}
      data-failed-count={failedIndexes.size}
      role="region"
      aria-roledescription="carousel"
      aria-label="State House and presidential activities"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    >
      <div className="hero-carousel-slides" aria-live="off">
        {approvedSlides.map((slide, index) => {
          const isActive = index === activeIndex;
          const isPreloadTarget = index === (activeIndex + 1) % slideCount;
          const shouldLoad = isActive || isPreloadTarget;
          const imageProps = shouldLoad
            ? optimizedHeroImageProps(slide.url, { sizes: "100vw", width: 1280, quality: 76 })
            : { src: undefined, srcSet: undefined, sizes: undefined };

          return (
            <figure className={"hero-carousel-slide " + (isActive ? "is-active" : "")} key={slide.id} aria-hidden={!isActive}>
              <img
                className="hero-slide-image"
                src={imageProps.src}
                srcSet={imageProps.srcSet}
                sizes={imageProps.sizes}
                alt={isActive ? slide.alt : ""}
                width={slide.width}
                height={slide.height}
                loading="eager"
                fetchPriority={isActive ? "high" : "low"}
                decoding="async"
                onLoad={() => markLoaded(index)}
                onError={(event) => {
                  if (fallbackToOriginalImage(event, slide.url)) return;
                  markFailed(index);
                  if (isActive) void activateNextAvailable((index + 1) % slideCount);
                }}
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
    </div>
  );
}
