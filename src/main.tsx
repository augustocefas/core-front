import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryProvider } from "./services/QueryProvider";
import Router from "./Router/Router";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryProvider>
      <Router />
    </QueryProvider>
  </StrictMode>
);
