import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteShell } from "./components/shell/SiteShell.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { RoutePage } from "./pages/RoutePage.jsx";
import { usePrefs } from "./store.js";

function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

export function App() {
  const theme = usePrefs((state) => state.theme);
  const scale = usePrefs((state) => state.scale);
  const contrast = usePrefs((state) => state.contrast);
  const underline = usePrefs((state) => state.underline);

  useEffect(() => {
    usePrefs.persist.rehydrate();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const bootstrapPreference = root.dataset.themePreference;
    const keepExplicitBootstrap = theme === "system"
      && (bootstrapPreference === "light" || bootstrapPreference === "dark");

    const applyTheme = () => {
      const resolved = theme === "system" ? (media.matches ? "dark" : "light") : theme;
      root.dataset.theme = resolved;
      root.dataset.themePreference = theme;
      document.querySelector('meta[name="theme-color"]')?.setAttribute(
        "content",
        resolved === "dark" ? "#0e1711" : "#f7f6f1"
      );
    };

    if (!keepExplicitBootstrap) applyTheme();
    const onSystemChange = () => {
      if (!keepExplicitBootstrap) applyTheme();
    };

    media.addEventListener?.("change", onSystemChange);
    return () => media.removeEventListener?.("change", onSystemChange);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.contrast = contrast ? "high" : "normal";
    root.dataset.underline = underline ? "yes" : "no";
    root.dataset.textScale = String(scale);
  }, [scale, contrast, underline]);

  return (
    <SiteShell>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<RoutePage />} />
      </Routes>
    </SiteShell>
  );
}