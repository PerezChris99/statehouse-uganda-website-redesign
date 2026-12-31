import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { InstitutionalAtlasPage } from "../src/pages/InstitutionalAtlasPage.jsx";
import { PublicDocumentsPage } from "../src/pages/PublicDocumentsPage.jsx";
import { HistoryExplorer } from "../src/components/content/HistoryExplorer.jsx";

describe("Institutional Atlas", () => {
  it("explains the three constitutional arms and keeps State House separate", () => {
    render(<MemoryRouter><InstitutionalAtlasPage /></MemoryRouter>);
    expect(screen.getByRole("heading", { name: "Executive" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Legislature" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Judiciary" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The same structure in words" })).toBeInTheDocument();
    expect(screen.getByText(/not shown as a fourth constitutional arm/i)).toBeInTheDocument();
  });
});

describe("History Explorer", () => {
  it("renders source-backed entries and filters to 1966", () => {
    render(<MemoryRouter><HistoryExplorer /></MemoryRouter>);
    expect(screen.getByRole("heading", { name: "Entebbe residence" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Independence" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "1966" }));
    expect(screen.getByRole("heading", { name: "Entebbe as State House" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Independence" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "All entries" }));
    expect(screen.getByRole("heading", { name: "Independence" })).toBeInTheDocument();
  });
});

describe("Public Documents archive", () => {
  it("searches four references without presenting files as hosted downloads", () => {
    render(<MemoryRouter><PublicDocumentsPage /></MemoryRouter>);
    expect(screen.getByText(/4 references shown from 4 recorded items/i)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Search references"), { target: { value: "client charter" } });
    expect(screen.getByRole("heading", { name: "State House Client Charter" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /Strategic Plan III/i })).not.toBeInTheDocument();
    expect(screen.getByText(/no pdf is hosted, generated or previewed/i)).toBeInTheDocument();
  });

  it("filters by document type and resets all filters", () => {
    render(<MemoryRouter><PublicDocumentsPage /></MemoryRouter>);
    fireEvent.change(screen.getByLabelText("Document type"), { target: { value: "Service delivery standards" } });
    expect(screen.getByRole("heading", { name: /Service Delivery Standards/i })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "State House Client Charter" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset filters" }));
    expect(screen.getByRole("heading", { name: "State House Client Charter" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Strategic Plan III/i })).toBeInTheDocument();
  });
});
