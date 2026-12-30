(() => {
  const root = document.documentElement;
  let preference = "system";
  let savedState = {};

  try {
    const stored = window.localStorage.getItem("state-house-concept-preferences");
    const parsed = stored ? JSON.parse(stored) : null;
    savedState = parsed?.state && typeof parsed.state === "object" ? parsed.state : {};
    const savedTheme = savedState.theme;
    if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
      preference = savedTheme;
    }
  } catch {
    // System preference and default display settings are used when storage is unavailable.
  }

  const systemPrefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  const resolved = preference === "system" ? (systemPrefersDark ? "dark" : "light") : preference;
  const savedScale = Number(savedState.scale);
  const scale = Number.isFinite(savedScale) ? Math.min(1.25, Math.max(0.9, savedScale)) : 1;

  root.dataset.theme = resolved;
  root.dataset.themePreference = preference;
  root.dataset.textScale = String(scale);
  root.dataset.contrast = savedState.contrast ? "high" : "normal";
  root.dataset.underline = savedState.underline ? "yes" : "no";
})();