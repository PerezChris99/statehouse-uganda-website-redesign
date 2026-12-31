import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteShell } from "./components/shell/SiteShell.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { RoutePage } from "./pages/RoutePage.jsx";
import { usePrefs } from "./store.js";
import { InstitutionalMotion } from "./components/motion/InstitutionalMotion.jsx";

function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

export function App() {
  const scale = usePrefs((state) => state.scale);
  const contrast = usePrefs((state) => state.contrast);
  const underline = usePrefs((state) => state.underline);
  const pauseMotion = usePrefs((state) => state.pauseMotion);

  useEffect(() => {
    usePrefs.persist.rehydrate();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.contrast = contrast ? "high" : "normal";
    root.dataset.underline = underline ? "yes" : "no";
    root.dataset.textScale = String(scale);
    root.dataset.motionPaused = pauseMotion ? "yes" : "no";
  }, [scale, contrast, underline, pauseMotion]);

  return (
    <SiteShell>
      <RouteEffects />
      <InstitutionalMotion />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<RoutePage />} />
      </Routes>
    </SiteShell>
  );
}