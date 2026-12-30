import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteShell } from "./components/shell/SiteShell.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { RoutePage } from "./pages/RoutePage.jsx";
import { usePrefs } from "./store.js";

function RouteEffects() {
  const location=useLocation();
  useEffect(()=>{
    window.scrollTo(0,0);
  },[location.pathname]);
  return null;
}

export function App() {
  const theme=usePrefs((state)=>state.theme);
  const scale=usePrefs((state)=>state.scale);
  const contrast=usePrefs((state)=>state.contrast);
  const underline=usePrefs((state)=>state.underline);
  useEffect(()=>{
    usePrefs.persist.rehydrate();
  },[]);
  useEffect(()=>{
    const media=window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme=()=>{document.documentElement.dataset.theme=theme==="system"?(media.matches?"dark":"light"):theme;};
    applyTheme();
    media.addEventListener?.("change",applyTheme);
    return ()=>media.removeEventListener?.("change",applyTheme);
  },[theme]);
  useEffect(()=>{
    document.documentElement.dataset.contrast=contrast?"high":"normal";
    document.documentElement.dataset.underline=underline?"yes":"no";
    document.documentElement.dataset.textScale=String(scale);
  },[scale,contrast,underline]);
  return <SiteShell>
    <RouteEffects/>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="*" element={<RoutePage/>}/>
    </Routes>
  </SiteShell>;
}