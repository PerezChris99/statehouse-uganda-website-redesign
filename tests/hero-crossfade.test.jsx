import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { HeroCrossfade } from "../src/components/media/HeroCrossfade.jsx";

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
  vi.restoreAllMocks();
});

describe("ten-image hero slideshow", () => {
  it("renders ten approved slides with pause and direct-selection controls, without arrows or a count", () => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockImplementation(() => ({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      }))
    });

    const { container } = render(<HeroCrossfade slides={slides} />);

    expect(screen.getByRole("region", { name: "Photographs of Uganda" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /^Show photograph:/ })).toHaveLength(10);
    expect(screen.getByRole("button", { name: "Pause slideshow" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /previous image|next image/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/\b\d{2} \/ 10\b/)).not.toBeInTheDocument();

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

    fireEvent.click(screen.getByRole("button", { name: "Show photograph: Uganda scene 2" }));

    expect(screen.getByRole("button", { name: "Show photograph: Uganda scene 2" })).toHaveAttribute("aria-current", "true");
    expect(images[2].getAttribute("src")).toBe(slides[2].url);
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
