import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { HeroCrossfade } from "../src/components/media/HeroCrossfade.jsx";
import { usePrefs } from "../src/store.js";
import { heroSlides } from "../src/data/heroSlides.js";

const slides = Array.from({ length: 7 }, (_, index) => ({
  id: `slide-${index + 1}`,
  url: `https://images.example.test/uganda-${index + 1}.jpg`,
  alt: `State House scene ${index + 1}`,
  caption: `State House scene ${index + 1}`,
  credit: `Photographer ${index + 1}`,
  sourceUrl: `https://commons.wikimedia.org/wiki/File:Uganda_${index + 1}.jpg`,
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 1600,
  height: 900,
  rightsStatus: "approved"
}));

let preloadedImages = [];

afterEach(() => {
  cleanup();
  localStorage.clear();
  usePrefs.setState({ pauseMotion: false });
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
  preloadedImages = [];
});

function allowMotion({ autoLoadImages = true } = {}) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: vi.fn().mockImplementation(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    }))
  });

  class MockImage {
    constructor() {
      this.onload = null;
      this.onerror = null;
      this.complete = false;
      this.naturalWidth = 0;
      this._src = "";
      this.srcset = "";
      this.sizes = "";
      preloadedImages.push(this);
    }
    set src(value) {
      this._src = value;
      if (autoLoadImages) {
        this.complete = true;
        this.naturalWidth = 1600;
        this.onload?.();
      }
    }
    get src() { return this._src; }
    decode() { return Promise.resolve(); }
    removeAttribute(name) { if (name === "srcset") this.srcset = ""; if (name === "sizes") this.sizes = ""; }
  }
  vi.stubGlobal("Image", MockImage);
}

describe("State House hero slideshow", () => {
  it("renders seven approved photographs through responsive Netlify image transforms", () => {
    allowMotion();
    const { container } = render(<HeroCrossfade slides={slides} />);

    expect(screen.getByRole("region", { name: "State House and presidential activities" })).toBeInTheDocument();
    expect(container.querySelectorAll(".hero-carousel-slide")).toHaveLength(7);
    expect(container.querySelectorAll(".hero-carousel-slide img")).toHaveLength(7);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(container.querySelector(".hero-carousel-ui")).toBeNull();
    expect(screen.getByText("Photographer 1")).toBeInTheDocument();

    const images = [...container.querySelectorAll(".hero-carousel-slide img")];
    expect(images[0].getAttribute("src")).toContain("/.netlify/images?");
    expect(images[0].getAttribute("srcSet")).toContain("480w");
    expect(images[0].getAttribute("srcSet")).toContain("1440w");
    expect(images[1].getAttribute("src")).toContain("/.netlify/images?");
    expect(images.slice(2).every((image) => !image.hasAttribute("src"))).toBe(true);
    expect(images[0]).toHaveAttribute("loading", "eager");
    expect(images[1]).toHaveAttribute("loading", "eager");
    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "0");
    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-interval-ms", "5000");
  });

  it("uses available 1280px Wikimedia thumbnail variants for all homepage slides", () => {
    expect(heroSlides).toHaveLength(7);
    for (const slide of heroSlides) {
      expect(slide.url).toContain("/1280px-");
      expect(slide.url).not.toContain("/1600px-");
      expect(slide.width).toBe(1280);
      expect(Number.isInteger(slide.height)).toBe(true);
    }
  });
  it("holds each photograph for five full seconds before advancing", async () => {
    allowMotion();
    vi.useFakeTimers();
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    const { container } = render(<HeroCrossfade slides={slides} />);
    const carousel = container.querySelector(".hero-carousel");

    expect(carousel).toHaveAttribute("data-active-index", "0");
    await act(async () => {
      vi.advanceTimersByTime(4999);
      await Promise.resolve();
    });
    expect(carousel).toHaveAttribute("data-active-index", "0");

    await act(async () => {
      vi.advanceTimersByTime(1);
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(carousel).toHaveAttribute("data-active-index", "1");
  });

  it("keeps the current slide visible until the next photograph finishes loading", async () => {
    allowMotion({ autoLoadImages: false });
    vi.useFakeTimers();
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    const { container } = render(<HeroCrossfade slides={slides} />);

    await act(async () => {
      vi.advanceTimersByTime(5200);
      await Promise.resolve();
    });
    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "0");

    const nextImage = preloadedImages.find((image) => image.srcset.includes(encodeURIComponent(slides[1].url)));
    expect(nextImage).toBeDefined();
    await act(async () => {
      nextImage.complete = true;
      nextImage.naturalWidth = 1600;
      nextImage.onload?.();
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "1");
  });

  it("starts with the first photograph instead of skipping to a saved wall-clock position", async () => {
    allowMotion();
    vi.useFakeTimers();
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    const { container } = render(<HeroCrossfade slides={slides} />);

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "0");
  });

  it("applies scroll-linked hero parallax on desktop and updates it as the page scrolls", () => {
    allowMotion();
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 800 });

    let queuedFrame;
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      queuedFrame = callback;
      return 1;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});

    const { container } = render(<HeroCrossfade slides={slides} />);
    const carousel = container.querySelector(".hero-carousel");
    const image = container.querySelector(".hero-slide-image");
    let top = 300;
    vi.spyOn(carousel, "getBoundingClientRect").mockImplementation(() => ({
      top,
      bottom: top + 500,
      left: 0,
      right: 1200,
      width: 1200,
      height: 500,
      x: 0,
      y: top,
      toJSON: () => ({})
    }));

    act(() => { queuedFrame?.(0); });
    const initialOffset = image.style.getPropertyValue("--hero-parallax-y");
    expect(initialOffset).toBe("-24.00px");

    top = 2000;
    act(() => {
      window.dispatchEvent(new Event("scroll"));
      queuedFrame?.(16);
    });
    expect(image.style.getPropertyValue("--hero-parallax-y")).toBe("-88.00px");
  });

  it("keeps the image sequence paused when the global motion preference is enabled", () => {
    allowMotion();
    vi.useFakeTimers();
    usePrefs.setState({ pauseMotion: true });
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    const { container } = render(<HeroCrossfade slides={slides} />);

    act(() => { vi.advanceTimersByTime(12000); });
    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "0");
  });

  it("keeps remaining approved slides visible when one or more entries are unavailable", () => {
    const incomplete = slides.slice(0, 6);
    const unapproved = slides.map((slide, index) => index === 4 ? { ...slide, rightsStatus: "pending" } : slide);
    const { rerender, container } = render(<HeroCrossfade slides={incomplete} />);
    expect(container.querySelectorAll(".hero-carousel-slide")).toHaveLength(6);
    rerender(<HeroCrossfade slides={unapproved} />);
    expect(container.querySelectorAll(".hero-carousel-slide")).toHaveLength(6);
  });
});
