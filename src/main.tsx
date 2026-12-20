import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RedesignShell } from "./components/redesign/redesign-shell";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RedesignShell />
  </StrictMode>,
);
