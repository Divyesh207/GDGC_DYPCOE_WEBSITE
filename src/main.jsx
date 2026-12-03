import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import AppRoutes, { preloadRoute } from "./routes.jsx";

const app = (
    <StrictMode>
        <BrowserRouter>
            <AppRoutes />
        </BrowserRouter>
    </StrictMode>
);

// Production pages are prerendered (scripts/prerender.mjs), so React hydrates the HTML that is
// already on screen. The dev server serves an empty #root, which is rendered from scratch.
const root = document.getElementById("root");
if (root.firstElementChild) {
    // Load this page's code first so hydration can reuse the prerendered HTML in one pass.
    preloadRoute(location.pathname).catch(() => {}).then(() => hydrateRoot(root, app));
} else createRoot(root).render(app);
