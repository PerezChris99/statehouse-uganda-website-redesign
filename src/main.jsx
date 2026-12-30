import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App.jsx";
import { usePrefs } from "./store.js";
import "./styles/index.css";
import "./i18n.js";

// Hydrate saved preferences before React paints so the persisted theme and language
// are applied consistently on first render. Storage may be unavailable in private modes.
try {
  usePrefs.persist.rehydrate();
} catch {
  // The app continues with system defaults when browser storage is unavailable.
}

const rootElement = document.getElementById("root");
const application = <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>;

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, application);
} else {
  createRoot(rootElement).render(application);
}