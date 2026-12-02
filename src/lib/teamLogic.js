/** Pure logic behind the team experiences (kept separate so it can be unit-tested). */

/* ---------- colour (Design) ---------- */
export function hexToRgb(hex) {
    const h = hex.replace("#", "");
    const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
    return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16));
}
export function luminance(hex) {
    const [r, g, b] = hexToRgb(hex).map((c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrastRatio(a, b) {
    const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (l1 + 0.05) / (l2 + 0.05);
}
export function hexToHsl(hex) {
    let [r, g, b] = hexToRgb(hex).map((c) => c / 255);
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    let h = 0, s = 0;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
        h *= 60;
    }
    return [h, s * 100, l * 100];
}
export function hslToHex(h, s, l) {
    s /= 100; l /= 100;
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return "#" + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
}
export const HARMONIES = ["analogous", "complementary", "triadic", "monochrome"];
export function makePalette(base, harmony) {
    const [h, s, l] = hexToHsl(base);
    const at = (dh, ds = 0, dl = 0) => hslToHex((h + dh + 360) % 360, Math.max(8, Math.min(95, s + ds)), Math.max(8, Math.min(94, l + dl)));
    switch (harmony) {
        case "complementary": return [at(0, 0, -28), at(0), at(0, -20, 30), at(180), at(180, -10, 32)];
        case "triadic": return [at(0, 0, -25), at(0), at(120), at(240), at(0, -30, 36)];
        case "monochrome": return [at(0, 0, -36), at(0, 0, -18), at(0), at(0, -10, 20), at(0, -20, 38)];
        default: return [at(-30, 0, -20), at(-15), at(0), at(15), at(30, -10, 30)];
    }
}
/** Best readable text colour on a background, with its contrast ratio and WCAG grade. */
export function textOn(bg) {
    const white = contrastRatio(bg, "#ffffff"), black = contrastRatio(bg, "#0e1014");
    const ratio = Math.max(white, black);
    return { color: white >= black ? "#ffffff" : "#0e1014", ratio, grade: ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "AA large" : "Fail" };
}

/* ---------- passwords (Cybersecurity) ---------- */
const COMMON = ["password", "123456", "qwerty", "letmein", "admin", "welcome", "iloveyou", "dypcoe", "gdgc", "google"];
export function passwordStrength(pw) {
    const tips = [];
    if (!pw) return { score: 0, label: "Empty", bits: 0, tips: ["Type a password to test it. Nothing leaves your browser."] };
    let pool = 0;
    if (/[a-z]/.test(pw)) pool += 26;
    if (/[A-Z]/.test(pw)) pool += 26;
    if (/\d/.test(pw)) pool += 10;
    if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
    let bits = pw.length * Math.log2(pool || 1);
    const lower = pw.toLowerCase();
    if (COMMON.some((c) => lower.includes(c))) { bits = Math.min(bits, 20); tips.push("Avoid common words like “password”, names or the college name."); }
    if (/(.)\1{2,}/.test(pw)) { bits -= 10; tips.push("Avoid repeating the same character."); }
    if (/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer)/i.test(pw)) { bits -= 12; tips.push("Avoid sequences like 1234 or abcd."); }
    if (pw.length < 12) tips.push("Use at least 12 characters. Length matters more than symbols.");
    if (!/\s/.test(pw) && pw.length < 16) tips.push("Try a passphrase: three or four random words.");
    bits = Math.max(0, Math.round(bits));
    const score = bits < 28 ? 0 : bits < 40 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4;
    return { score, label: ["Very weak", "Weak", "Okay", "Strong", "Very strong"][score], bits, tips };
}

/* ---------- readability (Documentation) ---------- */
const syllables = (w) => {
    const s = w.toLowerCase().replace(/[^a-z]/g, "");
    if (s.length <= 3) return 1;
    const m = s.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "").match(/[aeiouy]{1,2}/g);
    return Math.max(1, m ? m.length : 1);
};
/** Flesch reading ease (0–100, higher = easier). */
export function readability(text) {
    const sentences = Math.max(1, (text.match(/[.!?]+/g) || []).length);
    const words = text.split(/\s+/).filter((w) => /[a-z]/i.test(w));
    if (!words.length) return 0;
    const syl = words.reduce((a, w) => a + syllables(w), 0);
    const score = 206.835 - 1.015 * (words.length / sentences) - 84.6 * (syl / words.length);
    return Math.round(Math.max(0, Math.min(100, score)));
}
export function writingTips(text) {
    const tips = [];
    const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
    if (sentences.some((s) => s.split(/\s+/).length > 25)) tips.push("One sentence is over 25 words. Try splitting it.");
    if (/\b(is|are|was|were|be|been|being)\s+\w+ed\b/i.test(text)) tips.push("Possible passive voice. Say who does what.");
    if (/\b(utili[sz]e|commence|facilitate|in order to|prior to)\b/i.test(text)) tips.push("Swap formal words for plain ones (use, start, help, to, before).");
    return tips;
}

/* ---------- k-nearest neighbours (AI/ML) ---------- */
export function knnPredict(points, x, y, k = 3) {
    if (!points.length) return null;
    const near = points.map((p) => ({ c: p.c, d: (p.x - x) ** 2 + (p.y - y) ** 2 }))
        .sort((a, b) => a.d - b.d).slice(0, Math.min(k, points.length));
    const votes = {};
    near.forEach((n) => { votes[n.c] = (votes[n.c] || 0) + 1 / (n.d + 1e-4); });
    return Object.entries(votes).sort((a, b) => b[1] - a[1])[0][0];
}

/* ---------- binary search (DSA) ---------- */
export function binarySearchPath(target, lo = 1, hi = 100) {
    const path = [];
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        path.push(mid);
        if (mid === target) break;
        if (mid < target) lo = mid + 1; else hi = mid - 1;
    }
    return path;
}

/* ---------- event planning (Management) ---------- */
export const PLAN_STEPS = [
    { id: "goal", label: "Decide the goal and who it’s for" },
    { id: "venue", label: "Book the venue and date", after: ["goal"] },
    { id: "speakers", label: "Confirm speakers", after: ["goal", "venue"] },
    { id: "registration", label: "Open registrations", after: ["venue", "speakers"] },
    { id: "promote", label: "Announce and promote the event", after: ["registration"] },
    { id: "brief", label: "Brief volunteers on the run of show", after: ["speakers", "venue"] },
    { id: "recap", label: "Collect feedback and share a recap", after: ["promote", "brief"] },
];
export function checkPlan(order) {
    const pos = Object.fromEntries(order.map((id, i) => [id, i]));
    const issues = [];
    for (const step of PLAN_STEPS) {
        for (const dep of step.after || []) {
            if (pos[dep] > pos[step.id]) {
                const d = PLAN_STEPS.find((s) => s.id === dep);
                issues.push({ step: step.id, msg: `“${step.label}” needs “${d.label}” to happen first.` });
            }
        }
    }
    return issues;
}

/* ---------- announcements (PR) ---------- */
export const PLATFORMS = { instagram: { label: "Instagram", limit: 2200 }, linkedin: { label: "LinkedIn", limit: 3000 }, x: { label: "X", limit: 280 } };
export function prChecklist(text, platform = "instagram") {
    const first = text.split("\n")[0].trim();
    const limit = PLATFORMS[platform]?.limit ?? 2200;
    return [
        { id: "hook", label: "A short first line that grabs attention", ok: first.length > 0 && first.length <= 80 },
        { id: "when", label: "Says when (date or time)", ok: /\b(\d{1,2}(:\d{2})?\s?(am|pm)|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|monday|tuesday|wednesday|thursday|friday|saturday|sunday|today|tomorrow)\b/i.test(text) },
        { id: "where", label: "Says where (venue or online)", ok: /\b(auditorium|hall|lab|room|online|campus|dypcoe|venue)\b/i.test(text) },
        { id: "cta", label: "Tells people what to do (register, RSVP, join)", ok: /\b(register|rsvp|sign up|join|link in bio|apply)\b/i.test(text) },
        { id: "tag", label: "Uses at least one hashtag", ok: /#\w+/.test(text) },
        { id: "length", label: `Fits ${PLATFORMS[platform]?.label ?? "the platform"}’s limit (${limit} characters)`, ok: text.length > 0 && text.length <= limit },
    ];
}

/* ---------- live code (Web) ---------- */
const btnBg = (css) => (css.match(/\.btn\s*\{[^}]*background(?:-color)?\s*:\s*([^;}]+)/i) || [])[1]?.trim().toLowerCase();
export const WEB_START_BG = "#1a73e8";
export function webChecks(html, css) {
    const radius = Number((css.match(/\.card\s*\{[^}]*border-radius\s*:\s*(\d+)px/i) || [])[1] || 0);
    const bg = btnBg(css);
    return [
        { id: "colour", label: "Change the button’s background colour", ok: !!bg && bg !== WEB_START_BG },
        { id: "radius", label: "Round the card corners to 16px or more", ok: radius >= 16 },
        { id: "button", label: "Add a second button in the HTML", ok: (html.match(/<button\b/gi) || []).length >= 2 },
    ];
}

/* ---------- scaling (Cloud) ---------- */
export const SERVER_CAPACITY = 1500; // requests per minute one server handles comfortably
export function cloudSim(traffic, servers) {
    const capacity = servers * SERVER_CAPACITY;
    const load = traffic / capacity;
    const latency = Math.round(load <= 0.7 ? 80 + load * 40 : load <= 1 ? 108 + (load - 0.7) * 400 : 228 + (load - 1) * 900);
    const status = load > 1.25 ? "down" : load > 1 ? "slow" : load > 0.8 ? "busy" : "healthy";
    return { capacity, load, latency: Math.min(latency, 3000), status, cost: servers * 12 };
}
export const autoServers = (traffic) => Math.max(1, Math.ceil(traffic / (SERVER_CAPACITY * 0.75)));
