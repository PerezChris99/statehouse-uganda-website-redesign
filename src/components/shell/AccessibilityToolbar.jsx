import { useState } from "react";
import { Accessibility, X } from "lucide-react";
import { usePrefs } from "../../store.js";

export function AccessibilityToolbar() {
  const [open, setOpen] = useState(false);
  const scale = usePrefs((state) => state.scale);
  const setScale = usePrefs((state) => state.setScale);
  const contrast = usePrefs((state) => state.contrast);
  const toggleContrast = usePrefs((state) => state.toggleContrast);
  const underline = usePrefs((state) => state.underline);
  const toggleUnderline = usePrefs((state) => state.toggleUnderline);
  const pauseMotion = usePrefs((state) => state.pauseMotion);
  const togglePauseMotion = usePrefs((state) => state.togglePauseMotion);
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

      <section
        id="accessibility-panel"
        hidden={!open}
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

        <div className="preference-row" aria-label="Text size controls">
          <span>Text size</span>
          <button type="button" onClick={() => setScale(scale - 0.05)} disabled={scale <= 0.9} aria-label="Decrease text size">A−</button>
          <button type="button" onClick={() => setScale(1)} disabled={scale === 1} aria-label="Reset text size">A</button>
          <button type="button" onClick={() => setScale(scale + 0.05)} disabled={scale >= 1.25} aria-label="Increase text size">A+</button>
        </div>

        <label><input type="checkbox" checked={contrast} onChange={toggleContrast} /> High contrast</label>
        <label><input type="checkbox" checked={underline} onChange={toggleUnderline} /> Underline links</label>
        <label><input type="checkbox" checked={pauseMotion} onChange={togglePauseMotion} /> Pause image and parallax motion</label>

        <button className="preference-reset" type="button" onClick={reset}>Reset display settings</button>
      </section>
    </div>
  );
}