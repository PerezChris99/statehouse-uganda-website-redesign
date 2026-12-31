import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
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

const STORAGE_KEY = "statehouse-hero-cycle-anchor-v1";

afterEach(() => {
  cleanup();
  localStorage.clear();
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
  it("renders ten approved photographs with accessible controls and source attribution", () => {
    allowMotion();
    const { container } = render(<HeroCrossfade slides={slides} />);

    expect(screen.getByRole("region", { name: "Photographs of Uganda" })).toBeInTheDocument();
    expect(container.querySelectorAll(".hero-carousel-slide")).toHaveLength(10);
    expect(container.querySelectorAll(".hero-carousel-slide img")).toHaveLength(10);
    expect(screen.getByRole("button", { name: "Previous photograph" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next photograph" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pause slideshow" })).toBeInTheDocument();
    expect(container.querySelectorAll(".hero-carousel-dots button")).toHaveLength(10);
    expect(screen.getByText("Photographer 1")).toBeInTheDocument();

    const images = [...container.querySelectorAll(".hero-carousel-slide img")];
    expect(images[0].getAttribute("src")).toBe(slides[0].url);
    expect(images[1].getAttribute("src")).toBe(slides[1].url);
    expect(images.slice(2).every((image) => !image.hasAttribute("src"))).toBe(true);
    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "0");
  });

  it("advances on the five-second wall-clock boundary", () => {
    allowMotion();
    vi.useFakeTimers();
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    const { container } = render(<HeroCrossfade slides={slides} />);

    act(() => { vi.advanceTimersByTime(5020); });
    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "1");
  });

  it("restores the correct slide from the persisted cycle anchor after a page reload", () => {
    allowMotion();
    vi.useFakeTimers();
    localStorage.setItem(STORAGE_KEY, String(Date.now() - 16000));
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    const { container } = render(<HeroCrossfade slides={slides} />);

    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "3");
  });

  it("lets visitors pause, resume, and select a slide without breaking persistence", () => {
    allowMotion();
    vi.useFakeTimers();
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
    const { container } = render(<HeroCrossfade slides={slides} />);

    fireEvent.click(screen.getByRole("button", { name: "Next photograph" }));
    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "1");
    expect(localStorage.getItem(STORAGE_KEY)).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Pause slideshow" }));
    expect(screen.getByRole("button", { name: "Resume slideshow" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Resume slideshow" }));
    expect(screen.getByRole("button", { name: "Pause slideshow" })).toBeInTheDocument();
  });

  it("keeps the image sequence paused when the global motion preference is enabled", () => {
    allowMotion();
    vi.useFakeTimers();
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
    usePrefs.setState({ pauseMotion: true });
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    const { container } = render(<HeroCrossfade slides={slides} />);

    act(() => { vi.advanceTimersByTime(12000); });
    expect(container.querySelector(".hero-carousel")).toHaveAttribute("data-active-index", "0");
  });

  it("does not render an incomplete or unapproved slideshow", () => {
    const incomplete = slides.slice(0, 9);
    const unapproved = slides.map((slide, index) => index === 4 ? { ...slide, rightsStatus: "pending" } : slide);
    const { rerender, container } = render(<HeroCrossfade slides={incomplete} />);
    expect(container.querySelector("[data-hero-crossfade]")).toBeNull();
    rerender(<HeroCrossfade slides={unapproved} />);
    expect(container.querySelector("[data-hero-crossfade]")).toBeNull();
  });
});
