/**
 * Local static server that follows the same rules as vercel.json, for testing the production
 * build (npm run build && npm run serve): clean URLs (/about → about.html), the redirects,
 * and 404.html with a real 404 status. `vite preview` falls back to index.html instead.
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliCompressSync, gzipSync } from "node:zlib";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const config = JSON.parse(await readFile(join(root, "vercel.json"), "utf8"));
const port = Number(process.env.PORT || 4173);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain", ".json": "application/json" };

const COMPRESS = /\.(html|js|css|svg|xml|txt|json)$/;
const isFile = async (p) => { try { return (await stat(p)).isFile(); } catch { return false; } };

createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    let path = decodeURIComponent(url.pathname);
    // Vercel injects these endpoints for Web Analytics; answer them so the console stays clean locally.
    if (path.startsWith("/_vercel/insights/")) { res.writeHead(200, { "Content-Type": "text/javascript" }); return res.end(""); }
    const r = config.redirects.find((x) => x.source === path);
    if (r) { res.writeHead(r.permanent ? 308 : 307, { Location: r.destination }); return res.end(); }
    if (path.length > 1 && path.endsWith("/")) { res.writeHead(308, { Location: path.slice(0, -1) + url.search }); return res.end(); }
    if (path.endsWith(".html")) { res.writeHead(308, { Location: path.slice(0, -5) || "/" }); return res.end(); }
    const safe = normalize(path).replace(/^[/\\]+/, "");
    const tries = path === "/" ? ["index.html"] : [safe, `${safe}.html`];
    for (const t of tries) {
        const file = join(dist, t);
        if (file.startsWith(dist) && (await isFile(file))) {
            const cache = t.startsWith("assets") ? "public, max-age=31536000, immutable" : "no-cache";
            const headers = { "Content-Type": TYPES[extname(file)] || "application/octet-stream", "Cache-Control": cache };
            let body = await readFile(file);
            // Vercel compresses text responses; do the same so local Lighthouse runs are comparable.
            const ae = String(req.headers["accept-encoding"] || "");
            if (COMPRESS.test(file) && /\bbr\b/.test(ae)) { body = brotliCompressSync(body); headers["Content-Encoding"] = "br"; }
            else if (COMPRESS.test(file) && /\bgzip\b/.test(ae)) { body = gzipSync(body); headers["Content-Encoding"] = "gzip"; }
            if (headers["Content-Encoding"]) headers.Vary = "Accept-Encoding";
            res.writeHead(200, headers);
            return res.end(body);
        }
    }
    res.writeHead(404, { "Content-Type": TYPES[".html"] });
    res.end(await readFile(join(dist, "404.html")));
}).listen(port, () => console.log(`serving dist/ like Vercel on http://localhost:${port}`));
