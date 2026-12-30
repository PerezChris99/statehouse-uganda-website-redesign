import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AccessibilityToolbar } from "../src/components/shell/AccessibilityToolbar.jsx";
import { usePrefs } from "../src/store.js";

afterEach(() => {
  cleanup();
  usePrefs.getState().resetDisplayPreferences();
});

describe("light-only display preferences", () => {
  it("keeps theme controls out of the accessibility panel", async () => {
    const user = userEvent.setup();
    render(<AccessibilityToolbar />);

    await user.click(screen.getByRole("button", { name: "Accessibility and display preferences" }));

    expect(screen.queryByLabelText(/colour theme/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /high contrast/i })).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /underline links/i })).toBeInTheDocument();
    expect(usePrefs.getState()).not.toHaveProperty("theme");
  });

  it("resets text size and accessibility display preferences together", async () => {
    const user = userEvent.setup();
    usePrefs.setState({ scale: 1.2, contrast: true, underline: true });
    render(<AccessibilityToolbar />);

    await user.click(screen.getByRole("button", { name: "Accessibility and display preferences" }));
    await user.click(screen.getByRole("button", { name: "Reset display settings" }));

    expect(usePrefs.getState()).toMatchObject({
      scale: 1,
      contrast: false,
      underline: false
    });
    expect(usePrefs.getState()).not.toHaveProperty("theme");
  });
});