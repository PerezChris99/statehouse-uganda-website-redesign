import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "../src/App.jsx";

describe("application shell", () => {
  it("renders the concept homepage and exact mandate", () => {
    render(<MemoryRouter><App /></MemoryRouter>);
    expect(screen.getByRole("heading", { name: /presidency of the republic of uganda/i })).toBeInTheDocument();
    expect(screen.getAllByText(/security, welfare and facilitation/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/not the official state house website/i)).toBeInTheDocument();
  });
});
