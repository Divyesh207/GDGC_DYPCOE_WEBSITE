/**
 * Build step 3 of 3 (see package.json "build"): turns the client build into static pages.
 *
 *   dist/index.html            the template written by `vite build`
 *   dist-ssr/entry-server.js   the server build of src/entry-server.jsx
 *
 * For every route in allRoutes() it renders the app to HTML, writes the route's own <head>
 * (title, description, canonical, Open Graph) and saves dist/<route>.html. It also
 * writes 404.html (served by Vercel with a real 404 status), sitemap.xml and robots.txt,
 * and preloads the two fonts used above the fold.
 */
import { readFile, writeFile, mkdir, readdir, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssr = join(root, "dist-ssr");

const { render, allRoutes, SITE_URL } = await import(pathToFileURL(join(ssr, "entry-server.js")).href);

const template = await readFile(join(dist, "index.html"), "utf8");

// Preload the Latin subsets of the body font and the mono font (both used in the first screen).
const assets = await readdir(join(dist, "assets"));
const pick = (re) => assets.find((f) => re.test(f));
const preloads = [
    pick(/^instrument-sans-latin-wght-normal-.*\.woff2$/),
    pick(/^jetbrains-mono-latin-400-normal-.*\.woff2$/),
].filter(Boolean).map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`).join("\n    ");

const page = (html, head) =>
    template.replace("<!--app-head-->", `${head}\n    ${preloads}`).replace("<!--app-html-->", html);

const routes = allRoutes();
for (const url of routes) {
    const { html, head } = await render(url);
    // /about → about.html, served at /about by Vercel's cleanUrls (see vercel.json).
    const file = url === "/" ? join(dist, "index.html") : join(dist, `${url.slice(1)}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, page(html, head));
}

{
    const { html, head } = await render("/404");
    await writeFile(join(dist, "404.html"), page(html, head));
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((u) => `  <url><loc>${SITE_URL}${u === "/" ? "/" : u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`;
await writeFile(join(dist, "sitemap.xml"), sitemap);
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

await rm(ssr, { recursive: true, force: true });
console.log(`prerendered ${routes.length} routes + 404.html, sitemap.xml, robots.txt`);
