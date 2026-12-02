/**
 * Badge codec. A minted badge lives entirely in its link: nothing is stored.
 * Format: base64url(JSON {n,d,f}) with strict validation on decode.
 */
export const FINISHES = ["glossy", "matte", "metallic", "holographic"];
export const MAX_NAME = 40;

export function cleanName(s) {
    return String(s ?? "")
        .replace(/[\p{Cc}<>]/gu, "")
        .replace(/\s+/g, " ")
        .trimStart()
        .slice(0, MAX_NAME);
}

const b64url = {
    enc: (str) => btoa(unescape(encodeURIComponent(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
    dec: (s) => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)))),
};

export function encodeBadge({ name, domainId, finish }) {
    return b64url.enc(JSON.stringify({ n: cleanName(name).trim(), d: domainId, f: finish }));
}

export function decodeBadge(token, validDomainIds = []) {
    try {
        if (!token || token.length > 400) return null;
        const o = JSON.parse(b64url.dec(token));
        const name = cleanName(o.n).trim();
        if (!name) return null;
        const domainId = validDomainIds.includes(o.d) ? o.d : validDomainIds[0] ?? null;
        const finish = FINISHES.includes(o.f) ? o.f : "glossy";
        return { name, domainId, finish };
    } catch {
        return null;
    }
}
