import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
const root = document.getElementById("root");
const path = location.pathname.replace(/\/?$/, "/");
const view = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
);
const options = {
  onUncaughtError() {
    root.innerHTML =
      '<main class="wrap block"><h1>Unable to load this page</h1><a href="/">Return home</a> or <a href="mailto:gracenakiyemba256@gmail.com">email Grace</a>.</main>';
  },
};
if (root.querySelector("main")) hydrateRoot(root, view, options);
else createRoot(root, options).render(view);
