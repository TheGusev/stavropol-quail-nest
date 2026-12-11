import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./styles.css";
import { METRIKA_ID, trackContactClicks } from "./lib/metrika";

trackContactClicks();

const router = getRouter();
let lastUrl = location.href;
router.subscribe("onResolved", () => {
  if (location.href === lastUrl) return;
  const ym = (window as unknown as { ym?: (...a: unknown[]) => void }).ym;
  ym?.(METRIKA_ID, "hit", location.href, { referer: lastUrl });
  lastUrl = location.href;
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
