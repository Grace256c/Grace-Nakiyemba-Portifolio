import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const root = document.getElementById("root");
createRoot(root, {
  onUncaughtError() {
    root.innerHTML =
      '<main class="wrap"><h1>Unable to load this page</h1><a href="/">Return home</a> or <a href="mailto:gracenakiyemba256@gmail.com">email Grace</a>.</main>';
  },
}).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
