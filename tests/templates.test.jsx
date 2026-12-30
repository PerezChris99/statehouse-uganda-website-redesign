import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import {
  ArticleTemplate,
  CabinetTable,
  AssentedBillsTable,
  GalleryTemplate
} from "../src/components/content/templates/ContentTemplates.jsx";

describe("source-gated content templates", () => {
  it("does not publish unverified Cabinet rows", () => {
    render(<CabinetTable items={[{name:"Unverified Test Name",portfolio:"Test",sourceUrl:"https://statehouse.go.ug/example"}]} />);
    expect(screen.getByText(/Cabinet directory pending verification/i)).toBeInTheDocument();
    expect(screen.queryByText("Unverified Test Name")).not.toBeInTheDocument();
  });

  it("requires source, update date and verification for Assented Bills", () => {
    render(<AssentedBillsTable items={[{verified:true,title:"Test Bill",dateAssented:"2026-01-01",sourceUrl:"https://example.com"}]} />);
    expect(screen.getByText(/Assented Bills index pending verification/i)).toBeInTheDocument();
    expect(screen.queryByText("Test Bill")).not.toBeInTheDocument();
  });

  it("requires PPU byline, publication date and HTTPS source for articles", () => {
    render(<MemoryRouter><ArticleTemplate article={{
      title:"Unverified article",
      byline:"By an unverified author",
      publishedAt:"2026-01-01",
      lastUpdated:"2026-12-30",
      sourceUrl:"https://statehouse.go.ug/example"
    }}/></MemoryRouter>);
    expect(screen.getByText(/Publication withheld pending provenance/i)).toBeInTheDocument();
  });

  it("does not render gallery media without rights, credit and source metadata", () => {
    render(<GalleryTemplate items={[{
      url:"/media/unlicensed.webp",alt:"Unlicensed image",caption:"Example",
      credit:"Unknown",rightsStatus:"pending",sourceUrl:"https://example.com"
    }]} />);
    expect(screen.getByText(/No cleared photographs are available/i)).toBeInTheDocument();
    expect(screen.queryByRole("img",{name:"Unlicensed image"})).not.toBeInTheDocument();
  });
});
