import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePrefs } from "../../store.js";

const HERO_INTERVAL = 5000;
const REQUIRED_SLIDES = 7;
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
  const [loadedIndexes, setLoadedIndexes] = useState(() => new Set());
  const [failedIndexes, setFailedIndexes] = useState(() => new Set());
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const activeIndexRef = useRef(0);
  const loadedIndexesRef = useRef(new Set());
  const failedIndexesRef = useRef(new Set());
  const preloadPromisesRef = useRef(new Map());
  const pauseMotion = usePrefs((state) => state.pauseMotion);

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

  // Preload and decode before changing the visible slide. The current photograph
  // remains in place while a slow connection fetches the next one.
  const preloadSlide = useCallback((index) => {
    if (loadedIndexesRef.current.has(index)) return Promise.resolve(true);
    if (failedIndexesRef.current.has(index)) return Promise.resolve(false);
    if (preloadPromisesRef.current.has(index)) return preloadPromisesRef.current.get(index);

    const slide = approvedSlides[index];
    if (!slide || typeof window === "undefined") return Promise.resolve(false);

    const promise = new Promise((resolve) => {
      const image = new window.Image();
      let finished = false;
      const finish = async (loaded) => {
        if (finished) return;
        finished = true;
        if (loaded && image.naturalWidth > 0) {
          try {
            await image.decode?.();
          } catch {
            // A successfully loaded image can still be displayed when decode()
            // is unsupported or rejects; the browser will decode it on paint.
          }
          markLoaded(index);
          resolve(true);
          return;
        }
        markFailed(index);
        resolve(false);
      };

      image.decoding = "async";
      image.onload = () => { void finish(true); };
      image.onerror = () => { void finish(false); };
      image.src = slide.url;
      if (image.complete && image.naturalWidth > 0) void finish(true);
    });

    preloadPromisesRef.current.set(index, promise);
    return promise;
  }, [approvedSlides, markFailed, markLoaded]);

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

  // Warm the next image immediately, not only when its five-second slot arrives.
  useEffect(() => {
    if (approvedSlides.length !== REQUIRED_SLIDES) return;
    const nextIndex = (activeIndex + 1) % REQUIRED_SLIDES;
    void preloadSlide(nextIndex);
  }, [activeIndex, approvedSlides.length, preloadSlide]);

  useEffect(() => {
    if (cycleAnchor === null || approvedSlides.length !== REQUIRED_SLIDES) return undefined;

    const syncSlide = () => {
      const targetIndex = Math.floor(Math.max(0, Date.now() - cycleAnchor) / HERO_INTERVAL) % REQUIRED_SLIDES;
      if (targetIndex === activeIndexRef.current) return;
      void preloadSlide(targetIndex).then((ready) => {
        if (!ready || reducedMotion || pauseMotion || hovered || focused || !pageVisible) return;
        activeIndexRef.current = targetIndex;
        setActiveIndex(targetIndex);
      });
    };

    syncSlide();
    if (reducedMotion || pauseMotion || hovered || focused || !pageVisible) return undefined;

    // Check the wall-clock boundary without ever blanking the current image.
    const timer = window.setInterval(syncSlide, 500);
    return () => window.clearInterval(timer);
  }, [activeIndex, approvedSlides.length, cycleAnchor, focused, hovered, pageVisible, pauseMotion, preloadSlide, reducedMotion]);

  if (approvedSlides.length !== REQUIRED_SLIDES) return null;

  const current = approvedSlides[activeIndex];

  return (
    <div
      className="hero-carousel"
      data-hero-crossfade
      data-active-index={activeIndex}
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
          const isPreloadTarget = index === (activeIndex + 1) % REQUIRED_SLIDES;
          const shouldLoad = isActive || isPreloadTarget;
          return (
            <figure className={`hero-carousel-slide ${isActive ? "is-active" : ""}`} key={slide.id} aria-hidden={!isActive}>
              <img
                className="parallax-photo"
                src={shouldLoad ? slide.url : undefined}
                alt={isActive ? slide.alt : ""}
                width={slide.width}
                height={slide.height}
                loading="eager"
                fetchPriority={isActive ? "high" : "low"}
                decoding="async"
                onLoad={() => markLoaded(index)}
                onError={() => {
                  markFailed(index);
                  if (isActive) {
                    const fallbackIndex = (index + 1) % REQUIRED_SLIDES;
                    void preloadSlide(fallbackIndex).then((ready) => {
                      if (ready) {
                        activeIndexRef.current = fallbackIndex;
                        setActiveIndex(fallbackIndex);
                      }
                    });
                  }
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
