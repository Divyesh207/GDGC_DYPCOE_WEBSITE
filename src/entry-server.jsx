/* Build-time entry for scripts/prerender.mjs (not a component module). */
/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router";
import AppRoutes from "./routes.jsx";
import { allRoutes, headTags, metaFor, NOT_FOUND_META, SITE_URL } from "./lib/seo.js";

export { allRoutes, SITE_URL };

/**
 * Renders one URL to HTML, waiting for every lazy route and Suspense boundary.
 * progressiveChunkSize: Infinity keeps every boundary inline. By default React moves a large
 * boundary (here the whole <main>) into a hidden <div> and swaps it in with an inline script
 * after the first animation frame, which costs a full extra layout and paint on load.
 */
export async function render(url) {
    const { prelude } = await prerenderToNodeStream(
        <StrictMode>
            <StaticRouter location={url}>
                <AppRoutes />
            </StaticRouter>
        </StrictMode>,
        { progressiveChunkSize: Infinity },
    );
    let html = "";
    for await (const chunk of prelude) html += chunk;
    const meta = metaFor(url) || NOT_FOUND_META;
    return { html, head: headTags(meta) };
}
