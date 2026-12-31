import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { App } from "../src/App.jsx";

function LocationProbe() {
  const location = useLocation();
  return (
    <output data-testid="router-location">
      {location.pathname}{location.search}{location.hash}
    </output>
  );
}

describe("application shell", () => {
  it("renders the concept homepage and exact mandate", () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(screen.getByRole("heading", { name: /presidency of the republic of uganda/i })).toBeInTheDocument();
    expect(screen.getAllByText(/security, welfare and facilitation/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/not the official state house website/i)).toBeInTheDocument();
  });

  it("normalizes internal route navigation to a trailing slash", async () => {
    render(
      <MemoryRouter initialEntries={["/the-state-house/history?period=1962#timeline"]}>
        <App />
        <LocationProbe />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByTestId("router-location")).toHaveTextContent(
        "/the-state-house/history/?period=1962#timeline"
      );
    });
  });

  it("keeps the homepage root path unchanged", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
        <LocationProbe />
      </MemoryRouter>
    );

    expect(screen.getByTestId("router-location")).toHaveTextContent("/");
  });
});
