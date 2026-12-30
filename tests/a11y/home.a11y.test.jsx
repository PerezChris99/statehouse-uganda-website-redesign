import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import axe from "axe-core";
import { SiteShell } from "../../src/components/shell/SiteShell.jsx";
import { HomePage } from "../../src/pages/HomePage.jsx";

describe("Home page accessibility smoke audit", () => {
  it("has no detectable WCAG A/AA violations in the rendered shell", async () => {
    const { container } = render(
      <MemoryRouter>
        <SiteShell><HomePage /></SiteShell>
      </MemoryRouter>
    );
    const results = await axe.run(container, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]
      }
    });
    expect(results.violations).toEqual([]);
  });
});
