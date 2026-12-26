import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App.jsx";
import PodatkiProvider from "./context/PodatkiProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <PodatkiProvider>
        <App />
      </PodatkiProvider>
    </BrowserRouter>
  </StrictMode>,
);
