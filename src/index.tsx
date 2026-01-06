import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { UaeHome } from "./screens/UaeHome";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <UaeHome />
  </StrictMode>,
);
