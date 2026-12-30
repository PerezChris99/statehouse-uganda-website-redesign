(() => {
  const root = document.documentElement;
  let preference = "system";

  try {
    const stored = window.localStorage.getItem("state-house-concept-preferences");
    const parsed = stored ? JSON.parse(stored) : null;
    const savedTheme = parsed?.state?.theme;
    if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
      preference = savedTheme;
    }
  } catch {
    // System preference remains the fallback when storage is unavailable or invalid.
  }

  const systemPrefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  const resolved = preference === "system" ? (systemPrefersDark ? "dark" : "light") : preference;

  root.dataset.theme = resolved;
  root.dataset.themePreference = preference;
})();