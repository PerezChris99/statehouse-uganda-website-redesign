import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App.jsx";
import "./styles/index.css";
import "./i18n.js";

const rootElement = document.getElementById("root");
const application = <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>;

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, application);
} else {
  createRoot(rootElement).render(application);
}