/** Member ID helpers: a stable code from the name + team, a QR check link, and an on-demand image renderer. */

export function hashString(s) {
    let h = 2166136261;
    for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
    return h >>> 0;
}

/** e.g. "GDGC-WEB-4F7K" – deterministic, so the same name and team always get the same code. */
export function memberCode(name, shortName = "GDG") {
    const h = hashString(`${name.trim().toLowerCase()}|${shortName}`).toString(36).toUpperCase().padStart(6, "0").slice(-4);
    const team = shortName.replace(/[^a-z]/gi, "").slice(0, 4).toUpperCase() || "GDG";
    return `GDGC-${team}-${h}`;
}

/** Bar widths (1–4) for the decorative barcode, derived from the code. */
export function barcode(code, n = 34) {
    let h = hashString(code);
    return Array.from({ length: n }, () => { h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; return 1 + (h % 4); });
}

/** Text printed on every card so nobody can pass it off as an official membership card. */
export const UNOFFICIAL = "SELF-MADE · NOT AN OFFICIAL MEMBERSHIP CARD";

/** QR modules (true = dark) for a text, using the qrcode-generator module passed in. */
export function qrMatrix(qrcode, text) {
    const q = qrcode(0, "M");
    q.addData(text);
    q.make();
    const n = q.getModuleCount();
    return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => q.isDark(r, c)));
}

/** SVG path for a QR matrix (one unit per module). */
export function qrPath(m) {
    let d = "";
    m.forEach((row, y) => row.forEach((on, x) => { if (on) d += `M${x} ${y}h1v1h-1z`; }));
    return d;
}

/** Is this code the one this site would print for that name and team? */
export function checkCode(code, name, shortName) {
    return String(code).trim().toUpperCase() === memberCode(String(name).trim() || "member", shortName);
}

/** Draws the ID card to a canvas (only when the visitor downloads or shares) and returns a PNG blob. */
export async function renderIdPng({ name, team, color, code, cycle, finish, link }) {
    const { default: qrcode } = await import("qrcode-generator");
    await (document.fonts?.ready ?? Promise.resolve());
    const W = 900, H = 1260, c = document.createElement("canvas");
    c.width = W; c.height = H;
    const g = c.getContext("2d");
    const R = 48;
    g.fillStyle = "#07080B"; g.fillRect(0, 0, W, H);
    // card body
    g.save();
    g.beginPath(); g.roundRect(40, 40, W - 80, H - 80, R); g.clip();
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, finish === "matte" ? "#14161c" : "#151821"); bg.addColorStop(1, "#0b0d12");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const glow = g.createRadialGradient(W * 0.85, 160, 10, W * 0.85, 160, 620);
    glow.addColorStop(0, color + "66"); glow.addColorStop(1, color + "00");
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    if (finish === "holographic" || finish === "metallic") {
        const foil = g.createLinearGradient(0, H, W, 0);
        const stops = finish === "holographic" ? ["#8ab4f855", "#81c99544", "#fdd66344", "#f28b8255", "#8ab4f800"] : ["#ffffff10", "#ffffff2a", "#ffffff08", "#ffffff20", "#ffffff00"];
        stops.forEach((s, i) => foil.addColorStop(i / (stops.length - 1), s));
        g.fillStyle = foil; g.fillRect(0, 0, W, H);
    }
    // security pattern: faint diagonal "self-made" microtext across the whole card
    g.save();
    g.translate(W / 2, H / 2); g.rotate(-Math.PI / 6);
    g.fillStyle = "rgba(255,255,255,0.045)"; g.font = '600 18px "JetBrains Mono", monospace';
    for (let y = -H; y < H; y += 46) g.fillText(`${UNOFFICIAL} · ${UNOFFICIAL}`, -W * 1.1 + ((y / 46) % 2) * 60, y);
    g.restore();
    g.fillStyle = color; g.fillRect(40, 40, W - 80, 14);
    // bracket mark
    g.lineCap = "round"; g.lineWidth = 22;
    [["#EA4335", 170, 140, 110, 188], ["#4285F4", 110, 188, 170, 236], ["#34A853", 222, 140, 282, 188], ["#FBBC04", 282, 188, 222, 236]]
        .forEach(([col, x1, y1, x2, y2]) => { g.strokeStyle = col; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); });
    const font = (w, s, fam = "Instrument Sans Variable") => `${w} ${s}px "${fam}", system-ui, sans-serif`;
    g.fillStyle = "#A7ADBA"; g.font = font(600, 26, "JetBrains Mono");
    g.fillText("GDG ON CAMPUS · DYPCOE", 330, 180); g.fillText(`MEMBER ID · ${cycle}`, 330, 218);
    // name (wrap)
    g.fillStyle = "#F2F3F5";
    let size = name.length > 22 ? 78 : 96;
    g.font = font(600, size);
    const words = name.split(" "); let line = "", y = 560;
    for (const w of words) {
        const test = line ? line + " " + w : w;
        if (g.measureText(test).width > W - 220 && line) { g.fillText(line, 110, y); line = w; y += size * 1.02; } else line = test;
    }
    g.fillText(line, 110, y);
    g.fillStyle = color; g.fillRect(110, y + 60, 12, 54);
    g.fillStyle = "#F2F3F5"; g.font = font(500, 40); g.fillText(team, 140, y + 100);
    g.fillStyle = "#A7ADBA"; g.font = font(400, 30, "JetBrains Mono"); g.fillText("member-to-be", 140, y + 148);
    // barcode + code
    let x = 110; barcode(code, 24).forEach((b, i) => { if (i % 2 === 0) { g.fillStyle = "#F2F3F5"; g.fillRect(x, H - 290, b * 4, 90); } x += b * 4 + 3; });
    g.fillStyle = "#F2F3F5"; g.font = font(600, 34, "JetBrains Mono"); g.fillText(code, 110, H - 160);
    // QR: scan to check the card on the site (and make your own)
    if (link) {
        const m = qrMatrix(qrcode, link), size = 210, cell = size / m.length, qx = W - 110 - size, qy = H - 390;
        g.fillStyle = "#F2F3F5"; g.beginPath(); g.roundRect(qx - 14, qy - 14, size + 28, size + 28, 16); g.fill();
        g.fillStyle = "#0b0d12";
        m.forEach((row, ry) => row.forEach((on, rx) => { if (on) g.fillRect(qx + rx * cell, qy + ry * cell, Math.ceil(cell), Math.ceil(cell)); }));
        g.fillStyle = "#A7ADBA"; g.font = font(500, 20, "JetBrains Mono"); g.textAlign = "center"; g.fillText("scan to check", qx + size / 2, qy + size + 46); g.textAlign = "start";
    }
    g.fillStyle = "#EA4335"; g.font = font(600, 22, "JetBrains Mono"); g.fillText(UNOFFICIAL, 110, H - 78);
    g.restore();
    return new Promise((res) => c.toBlob(res, "image/jpeg", 0.92));
}
