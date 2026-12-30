import { useState } from "react";
import { Accessibility, X } from "lucide-react";
import { usePrefs } from "../../store.js";

export function AccessibilityToolbar() {
  const [open, setOpen] = useState(false);
  const theme = usePrefs((state) => state.theme);
  const setTheme = usePrefs((state) => state.setTheme);
  const scale = usePrefs((state) => state.scale);
  const setScale = usePrefs((state) => state.setScale);
  const contrast = usePrefs((state) => state.contrast);
  const toggleContrast = usePrefs((state) => state.toggleContrast);
  const underline = usePrefs((state) => state.underline);
  const toggleUnderline = usePrefs((state) => state.toggleUnderline);
  const reset = usePrefs((state) => state.resetDisplayPreferences);

  return (
    <div className="accessibility-toolbar">
      <button
        className="accessibility-launch"
        type="button"
        aria-label="Accessibility and display preferences"
        aria-expanded={open}
        aria-controls="accessibility-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <Accessibility aria-hidden="true" />
      </button>

      {open && (
        <section
          id="accessibility-panel"
          className="accessibility-panel"
          aria-labelledby="accessibility-panel-title"
        >
          <div className="panel-heading">
            <h2 id="accessibility-panel-title">Display preferences</h2>
            <button
              className="icon-button"
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility preferences"
            >
              <X aria-hidden="true" />
            </button>
          </div>

          <label className="preference-select">
            Colour theme
            <select value={theme} onChange={(event) => setTheme(event.target.value)}>
              <option value="system">Use device setting</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>

          <div className="preference-row" aria-label="Text size controls">
            <span>Text size</span>
            <button type="button" onClick={() => setScale(scale - 0.05)} disabled={scale <= 0.9} aria-label="Decrease text size">A−</button>
            <button type="button" onClick={() => setScale(1)} disabled={scale === 1} aria-label="Reset text size">A</button>
            <button type="button" onClick={() => setScale(scale + 0.05)} disabled={scale >= 1.25} aria-label="Increase text size">A+</button>
          </div>

          <label><input type="checkbox" checked={contrast} onChange={toggleContrast} /> High contrast</label>
          <label><input type="checkbox" checked={underline} onChange={toggleUnderline} /> Underline links</label>

          <button className="preference-reset" type="button" onClick={reset}>Reset display settings</button>
        </section>
      )}
    </div>
  );
}