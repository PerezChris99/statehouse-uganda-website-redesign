import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePrefs } from "../../store.js";

const REVEAL_SELECTORS = [
  ".home-page .screen-section",
  ".home-page .access-card",
  ".home-page .strategy-pathway",
  ".home-page .mandate-editorial-copy > *",
  ".home-page .mandate-editorial-facts article",
  ".home-page .news-item",
  ".home-page .home-direction",
  ".home-page .resources-contact",
  ".page-header .container > *",
  ".route-content > .page-intro",
  ".route-content > .content-section",
  ".route-content > .feature-grid > *",
  ".route-content > .record-list > *",
  ".route-content > .legal-toc",
  ".route-content > .gallery-grid > *",
  ".route-aside > div"
].join(",");

/**
 * Progressive enhancement for restrained institutional motion.
 * Content remains visible when JavaScript, IntersectionObserver or motion
 * preferences do not permit animation.
 */
export function InstitutionalMotion() {
  const { pathname } = useLocation();
  const pauseMotion = usePrefs((state) => state.pauseMotion);

  useEffect(() => {
    const root = document.documentElement;
    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const motionAllowed = !pauseMotion && !motionQuery?.matches && "IntersectionObserver" in window;

    if (!motionAllowed) {
      delete root.dataset.presidentialMotion;
      document.querySelectorAll("[data-presidential-reveal]").forEach((node) => {
        node.dataset.presidentialReveal = "visible";
      });
      return undefined;
    }

    root.dataset.presidentialMotion = "enabled";
    const nodes = [...document.querySelectorAll(REVEAL_SELECTORS)];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.presidentialReveal = "visible";
        observer.unobserve(entry.target);
      });
    }, {
      root: null,
      rootMargin: "0px 0px 72px 0px",
      threshold: 0.08
    });

    nodes.forEach((node) => {
      node.dataset.presidentialReveal = "pending";
      observer.observe(node);
    });

    return () => {
      observer.disconnect();
      nodes.forEach((node) => {
        if (node.dataset.presidentialReveal === "pending") {
          node.dataset.presidentialReveal = "visible";
        }
      });
    };
  }, [pathname, pauseMotion]);

  return null;
}
