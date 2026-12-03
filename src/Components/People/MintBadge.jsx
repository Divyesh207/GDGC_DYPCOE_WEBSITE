import { memo, useEffect, useMemo, useRef, useState } from "react";
import { Btn, Mark } from "@/Components/brand/Brand";
import { useFragments } from "@/Components/Fragments/context";
import { ALL_DOMAINS, CHAPTER } from "@/data/site";
import { FINISHES, MAX_NAME, cleanName, decodeBadge, encodeBadge } from "@/lib/badge";
import { UNOFFICIAL, barcode, checkCode, memberCode, qrMatrix, qrPath, renderIdPng } from "@/lib/idcard";
import { canHover, prefersReducedMotion } from "@/lib/tier";
import { useReveal } from "@/lib/hooks";
import { SITE_URL } from "@/lib/seo";
import { scrollToEl } from "@/context/ScrollContext";
import "./id.css";

const IDS = ALL_DOMAINS.map((d) => d.id);
// Always the public site, so a QR printed from a preview build still opens the real checker.
const badgeLink = (name, domainId, finish) => `${SITE_URL}/#badge=${encodeBadge({ name: name || "Your name", domainId, finish })}`;

/** QR matrix for a link; the QR code library is only fetched when this section renders. */
function useQr(text) {
    const [m, setM] = useState(null);
    useEffect(() => {
        let alive = true;
        import("qrcode-generator").then(({ default: qrcode }) => { if (alive) setM(qrMatrix(qrcode, text)); }, () => {});
        return () => { alive = false; };
    }, [text]);
    return m;
}

/** The ID card itself: plain DOM + CSS, so typing and switching teams update instantly. */
const IdCard = memo(function IdCard({ name, domain, finish, code, link }) {
    const ref = useRef(null);
    const bars = useMemo(() => barcode(code, 24), [code]);
    const qr = useQr(link);
    const qrD = useMemo(() => (qr ? qrPath(qr) : ""), [qr]);
    useEffect(() => {
        const el = ref.current;
        if (!el || !canHover() || prefersReducedMotion()) return;
        let raf = 0, nx = 0, ny = 0;
        const paint = () => { raf = 0; el.style.setProperty("--rx", `${(-ny * 8).toFixed(2)}deg`); el.style.setProperty("--ry", `${(nx * 10).toFixed(2)}deg`); el.style.setProperty("--gx", `${(nx + 1) * 50}%`); };
        const move = (e) => { const r = el.getBoundingClientRect(); nx = ((e.clientX - r.left) / r.width) * 2 - 1; ny = ((e.clientY - r.top) / r.height) * 2 - 1; if (!raf) raf = requestAnimationFrame(paint); };
        const leave = () => { nx = 0; ny = 0; if (!raf) raf = requestAnimationFrame(paint); };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
    }, []);
    return (
        <div className="idcard-wrap">
            <span className="idcard__strap" style={{ background: domain.color }} aria-hidden="true" />
            <div ref={ref} className={`idcard idcard--${finish}`} style={{ "--c": domain.color }} role="img"
                aria-label={`Self-made member ID for ${name || "you"}, ${domain.name}, code ${code}. Not an official membership card.`}>
                <span className="idcard__micro" aria-hidden="true" />
                <span className="idcard__clip" aria-hidden="true" />
                <span className="idcard__stamp t-mono" aria-hidden="true">self-made</span>
                <div className="idcard__top"><Mark size={22} /><span className="t-mono">GDG ON CAMPUS · DYPCOE<br />MEMBER ID · {CHAPTER.cycle}</span></div>
                <p className="idcard__name">{name || "Your name"}</p>
                <p className="idcard__team"><i />{domain.name}</p>
                <p className="t-mono idcard__role">member-to-be</p>
                <div className="idcard__bottom">
                    <div className="idcard__code">
                        <span className="idcard__bars" aria-hidden="true">{bars.map((b, i) => <i key={i} style={{ width: b * 2, opacity: i % 2 ? 0 : 1 }} />)}</span>
                        <span className="t-mono">{code}</span>
                    </div>
                    <span className="idcard__qr" aria-hidden="true">
                        {qr && <svg viewBox={`0 0 ${qr.length} ${qr.length}`} shapeRendering="crispEdges"><path d={qrD} /></svg>}
                        <small className="t-mono">scan to check</small>
                    </span>
                </div>
                <p className="t-mono idcard__unofficial">{UNOFFICIAL}</p>
                <span className="idcard__foil" aria-hidden="true" />
            </div>
        </div>
    );
});

/** Anyone holding a card (or a screenshot of one) can check that its code matches its name and team. */
function CheckCard() {
    const [name, setName] = useState("");
    const [team, setTeam] = useState(ALL_DOMAINS[0].id);
    const [code, setCode] = useState("");
    const [result, setResult] = useState(null);
    const d = ALL_DOMAINS.find((x) => x.id === team);
    // Not a <form>: this sits inside the ID maker's form, and forms can't be nested.
    const check = (e) => {
        e?.preventDefault();
        if (!name.trim() || !code.trim()) { setResult("empty"); return; }
        setResult(checkCode(code, name, d.shortName || d.name) ? "match" : "nomatch");
    };
    return (
        <details className="idcheck">
            <summary className="t-mono">Check a card someone showed you</summary>
            <div className="idcheck__form" role="group" aria-label="Check a card" onKeyDown={(e) => { if (e.key === "Enter" && e.target.tagName === "INPUT") check(e); }}>
                <p className="t-small">Every card made here prints a code worked out from the name and team. If someone edits the name or team, the code stops matching. You can also scan the QR code on the card.</p>
                <label className="field"><span className="t-small">Name on the card</span><input value={name} maxLength={MAX_NAME} onChange={(e) => { setName(cleanName(e.target.value)); setResult(null); }} /></label>
                <label className="field"><span className="t-small">Team on the card</span>
                    <select value={team} onChange={(e) => { setTeam(e.target.value); setResult(null); }}>
                        {ALL_DOMAINS.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                    </select>
                </label>
                <label className="field"><span className="t-small">Code on the card</span><input value={code} placeholder="GDGC-WEBD-1A2B" onChange={(e) => { setCode(e.target.value.toUpperCase().slice(0, 20)); setResult(null); }} /></label>
                <button type="button" className="btn btn--secondary" onClick={check}><span className="br">&lt;</span>Check<span className="br">&gt;</span></button>
                <p className="t-small idcheck__result" role="status" data-result={result || undefined}>
                    {result === "match" && "The code matches: this card was made on this site. It's a self-made fun card, not an official membership. Official members are listed on the GDG community page."}
                    {result === "nomatch" && "The code doesn't match that name and team, so this card was edited or wasn't made on this site."}
                    {result === "empty" && "Enter the name and the code printed on the card."}
                </p>
            </div>
        </details>
    );
}

export default function MintBadge() {
    const ref = useReveal();
    const inputRef = useRef(null);
    const { complete } = useFragments();
    const [shared, setShared] = useState(null);
    const [fromFriend, setFromFriend] = useState(false);
    const [name, setName] = useState("");
    const [domainId, setDomainId] = useState("webDevelopmentTeam");
    const [finish, setFinish] = useState("glossy");
    // A friend's shared badge arrives in the URL hash, which only exists in the browser,
    // so it is read after hydration.
    useEffect(() => {
        if (!window.location.hash.startsWith("#badge=")) return;
        const b = decodeBadge(window.location.hash.slice(7), IDS);
        if (!b) return;
        setShared(b); setFromFriend(true);
        if (b.name) setName(b.name);
        if (b.domainId) setDomainId(b.domainId);
        if (b.finish) setFinish(b.finish);
    }, []);
    const [status, setStatus] = useState("");
    const [busy, setBusy] = useState(false);
    const timer = useRef(0);
    const domain = ALL_DOMAINS.find((d) => d.id === domainId) || ALL_DOMAINS[0];
    const display = name.trim();
    const code = useMemo(() => memberCode(display || "member", domain.shortName || domain.name), [display, domain]);
    const link = useMemo(() => badgeLink(display, domainId, finish), [display, domainId, finish]);
    const shareText = `I made my ${CHAPTER.name} ${CHAPTER.college} member ID. Make yours in 10 seconds:`;

    useEffect(() => {
        if (!shared) return;
        const t = setTimeout(() => scrollToEl(document.getElementById("join")), 300);
        return () => clearTimeout(t);
    }, [shared]);
    useEffect(() => () => clearTimeout(timer.current), []);

    const say = (m) => { setStatus(m); clearTimeout(timer.current); timer.current = setTimeout(() => setStatus(""), 3600); };
    const image = () => renderIdPng({ name: display || "Your name", team: domain.name, color: domain.color, code, cycle: CHAPTER.cycle, finish, link });

    const makeMine = () => {
        setFromFriend(false); setName(""); setFinish("glossy");
        history.replaceState(null, "", window.location.pathname);
        requestAnimationFrame(() => inputRef.current?.focus());
    };
    const download = async () => {
        setBusy(true);
        try {
            const blob = await image();
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url; a.download = `${code}.jpg`; document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1500);
            say("Saved as an image.");
        } finally { setBusy(false); }
    };
    const shareNative = async () => {
        try {
            if (navigator.canShare) {
                const file = new File([await image()], `${code}.jpg`, { type: "image/jpeg" });
                if (navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "My member ID", text: `${shareText} ${link}` }); return; }
            }
            if (navigator.share) { await navigator.share({ title: "My member ID", text: shareText, url: link }); return; }
            await copy();
        } catch (e) {
            if (e?.name !== "AbortError") say("Couldn’t share from this browser. Use the buttons below instead.");
        }
    };
    const copy = async () => {
        try { await navigator.clipboard.writeText(`${shareText} ${link}`); say("Link copied. Friends who open it see your ID and can make their own."); }
        catch { say("Couldn’t copy. Select the link in the address bar instead."); }
    };
    const enc = encodeURIComponent;
    const targets = [
        ["WhatsApp", `https://wa.me/?text=${enc(`${shareText} ${link}`)}`],
        ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${enc(link)}`],
        ["X", `https://twitter.com/intent/tweet?text=${enc(shareText)}&url=${enc(link)}`],
    ];

    return (
        <section id="join" className="band night mint" ref={ref} data-key={domain.color} aria-labelledby="join-title" data-c="MemberID">
            <div className="wrap mint__grid" style={{ "--key": domain.color }}>
                <form className="mint__form" onSubmit={(e) => { e.preventDefault(); shareNative(); }}>
                    <span className="eyebrow t-mono">Join</span>
                    <h2 className="t-h1 split" id="join-title">Make your member ID</h2>

                    {fromFriend ? (
                        <div className="mint__friend" role="note">
                            <p><b>{shared.name}</b> made this ID and shared it with you.</p>
                            <p className="t-small">Checked: code {code} matches this name and team, so it was made on this site. It’s a self-made fun card, not an official membership card.</p>
                            <button type="button" className="btn" onClick={makeMine}><span className="br">&lt;</span>Make my own<span className="br">&gt;</span></button>
                        </div>
                    ) : (
                        <p className="t-body-l">Type your name, pick a team and a finish. The card updates as you type. Download it or share it with friends; nothing is stored anywhere.</p>
                    )}

                    <label className="field">
                        <span className="t-small">Your name</span>
                        <input ref={inputRef} value={name} maxLength={MAX_NAME} onChange={(e) => { setName(cleanName(e.target.value)); setFromFriend(false); }} placeholder="Your name" autoComplete="name" />
                    </label>

                    <fieldset className="field">
                        <legend className="t-small">Team</legend>
                        <div className="mint__chips">
                            {ALL_DOMAINS.map((d) => (
                                <button key={d.id} type="button" className="chip" aria-pressed={d.id === domainId} style={{ "--c": d.color }} onClick={() => setDomainId(d.id)}>
                                    <i />{d.shortName || d.name}
                                </button>
                            ))}
                        </div>
                    </fieldset>

                    <fieldset className="field">
                        <legend className="t-small">Finish</legend>
                        <div className="mint__chips">
                            {FINISHES.map((f) => {
                                const locked = f === "holographic" && !complete && shared?.finish !== "holographic";
                                return (
                                    <button key={f} type="button" className="chip" aria-pressed={finish === f} disabled={locked}
                                        title={locked ? "Find the four hidden fragments to unlock" : undefined} onClick={() => setFinish(f)}>
                                        {f}{locked ? " · find 4 hidden fragments" : ""}
                                    </button>
                                );
                            })}
                        </div>
                    </fieldset>

                    <div className="mint__actions">
                        <button type="button" className="btn" onClick={download} disabled={busy}><span className="br">&lt;</span>{busy ? "Preparing…" : "Download image"}<span className="br">&gt;</span></button>
                        <button type="submit" className="btn btn--secondary"><span className="br">&lt;</span>Share<span className="br">&gt;</span></button>
                    </div>
                    <div className="mint__share" aria-label="Send to friends">
                        <span className="t-small">Send to friends so they can make theirs:</span>
                        {targets.map(([label, href]) => <a key={label} className="chip" href={href} target="_blank" rel="noreferrer">{label}</a>)}
                        <button type="button" className="chip" onClick={copy}>Copy link</button>
                    </div>
                    <p className="t-small mint__status" role="status" aria-live="polite">{status}</p>
                    <Btn href={CHAPTER.communityUrl} variant="ghost" brackets={false}>Become a real member on the GDG community page →</Btn>
                    <CheckCard />
                </form>

                <div className="mint__preview">
                    <IdCard name={display} domain={domain} finish={finish} code={code} link={link} />
                </div>
            </div>
        </section>
    );
}
