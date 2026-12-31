import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { HeroCrossfade } from "../src/components/media/HeroCrossfade.jsx";
import { usePrefs } from "../src/store.js";

const slides = Array.from({ length: 10 }, (_, index) => ({
  id: `slide-${index + 1}`,
  url: `https://images.example.test/uganda-${index + 1}.jpg`,
  alt: `Uganda landscape ${index + 1}`,
  caption: `Uganda scene ${index + 1}`,
  credit: `Photographer ${index + 1}`,
  sourceUrl: `https://commons.wikimedia.org/wiki/File:Uganda_${index + 1}.jpg`,
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 1600,
  height: 900,
  rightsStatus: "approved"
}));

afterEach(() => {
  cleanup();
  usePrefs.setState({ pauseMotion: false });
  vi.restoreAllMocks();
  vi.useRealTimers();
});

function allowMotion() {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: vi.fn().mockImplementation(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    }))
  });
}

describe("ten-image hero slideshow", () => {
  it("renders ten approved photographs without visible play, dots, arrows or image count", () => {
    allowMotion();
    const { container } = render(<HeroCrossfade slides={slides} />);

    expect(screen.getByRole("region", { name: "Photographs of Uganda" })).toBeInTheDocument();
    expect(container.querySelector(".hero-carousel-ui")).toBeNull();
    expect(container.querySelector(".hero-carousel-controls")).toBeNull();
    expect(container.querySelector(".hero-carousel-dots")).toBeNull();
    expect(screen.queryAllByRole("button")).toHaveLength(0);

    const slideLinks = [...container.querySelectorAll(".hero-carousel-slide a")];
    expect(slideLinks).toHaveLength(20);
    expect(slideLinks.filter((link) => link.tabIndex === -1)).toHaveLength(18);
    expect(slideLinks.filter((link) => link.tabIndex === 0)).toHaveLength(2);

    const images = [...container.querySelectorAll(".hero-carousel-slide img")];
    expect(images).toHaveLength(10);
    expect(images[0].getAttribute("src")).toBe(slides[0].url);
    expect(images[1].getAttribute("src")).toBe(slides[1].url);
    expect(images[9].getAttribute("src")).toBe(slides[9].url);
    expect(images.slice(2, 9).every((image) => !image.hasAttribute("src"))).toBe(true);
    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "0");
  });

  it("crossfades automatically when motion is allowed", () => {
    allowMotion();
    vi.useFakeTimers();
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    const { container } = render(<HeroCrossfade slides={slides} />);

    act(() => {
      vi.advanceTimersByTime(7000);
    });

    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "1");
  });

  it("keeps the image sequence paused when the global motion preference is enabled", () => {
    allowMotion();
    vi.useFakeTimers();
    usePrefs.setState({ pauseMotion: true });
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    const { container } = render(<HeroCrossfade slides={slides} />);

    act(() => {
      vi.advanceTimersByTime(14000);
    });

    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "0");
  });

  it("does not render an incomplete or unapproved slideshow", () => {
    const incomplete = slides.slice(0, 9);
    const unapproved = slides.map((slide, index) => (
      index === 4 ? { ...slide, rightsStatus: "pending" } : slide
    ));

    const { rerender, container } = render(<HeroCrossfade slides={incomplete} />);
    expect(container.querySelector("[data-hero-crossfade]")).toBeNull();

    rerender(<HeroCrossfade slides={unapproved} />);
    expect(container.querySelector("[data-hero-crossfade]")).toBeNull();
  });
});
