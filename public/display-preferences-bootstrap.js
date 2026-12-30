(() => {
  const root = document.documentElement;
  let savedState = {};

  try {
    const stored = window.localStorage.getItem("state-house-concept-preferences");
    const parsed = stored ? JSON.parse(stored) : null;
    savedState = parsed?.state && typeof parsed.state === "object" ? parsed.state : {};
  } catch {
    // Default light theme and default display preferences remain in effect.
  }

  const savedScale = Number(savedState.scale);
  const scale = Number.isFinite(savedScale) ? Math.min(1.25, Math.max(0.9, savedScale)) : 1;

  root.style.colorScheme = "light";
  root.dataset.textScale = String(scale);
  root.dataset.contrast = savedState.contrast ? "high" : "normal";
  root.dataset.underline = savedState.underline ? "yes" : "no";
})();