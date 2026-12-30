import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AccessibilityToolbar } from "../src/components/shell/AccessibilityToolbar.jsx";
import { usePrefs } from "../src/store.js";

afterEach(() => {
  cleanup();
  usePrefs.getState().resetDisplayPreferences();
});

describe("display preferences", () => {
  it("allows visitors to select the system, light or dark colour theme", async () => {
    const user = userEvent.setup();
    render(<AccessibilityToolbar />);

    await user.click(screen.getByRole("button", { name: "Accessibility and display preferences" }));
    const themeSelect = screen.getByRole("combobox", { name: "Colour theme" });

    await user.selectOptions(themeSelect, "dark");
    expect(usePrefs.getState().theme).toBe("dark");

    await user.selectOptions(themeSelect, "light");
    expect(usePrefs.getState().theme).toBe("light");

    await user.selectOptions(themeSelect, "system");
    expect(usePrefs.getState().theme).toBe("system");
  });

  it("resets theme, text size and accessibility display preferences together", async () => {
    const user = userEvent.setup();
    usePrefs.setState({ theme: "dark", scale: 1.2, contrast: true, underline: true });
    render(<AccessibilityToolbar />);

    await user.click(screen.getByRole("button", { name: "Accessibility and display preferences" }));
    await user.click(screen.getByRole("button", { name: "Reset display settings" }));

    expect(usePrefs.getState()).toMatchObject({
      theme: "system",
      scale: 1,
      contrast: false,
      underline: false
    });
  });
});