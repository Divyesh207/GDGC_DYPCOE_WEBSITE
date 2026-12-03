import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Mark } from "@/Components/brand/Brand";
import { useFragments } from "@/Components/Fragments/context";
import { ALL_DOMAINS, DOMAIN_BLURBS } from "@/data/site";
import { useTheme } from "@/lib/hooks";
import { useScrollContext } from "@/context/ScrollContext";
import "./nav.css";

const CommandPalette = lazy(() => import("./CommandPalette"));

const SECTIONS = [
    { id: "people", label: "People" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" },
];

function TeamList({ items }) {
    return (
        <ul>
            {items.map((d) => (
                <li key={d.id}>
                    <Link to={d.path} className="team-link" style={{ "--c": d.color }}>
                        <i />
                        <span><b>{d.name}</b><small>{DOMAIN_BLURBS[d.id]}</small></span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}

function ThemeToggle() {
    const { theme, setTheme, isDark } = useTheme();
    const dark = isDark();
    return (
        <button type="button" className="icon-btn" onClick={() => setTheme(dark ? "light" : "dark")}
            aria-label={dark ? "Switch to day theme" : "Switch to night theme"} title={`Theme: ${theme}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
            </svg>
        </button>
    );
}

/** Watches homepage sections with data-key and reports the current key colour. */
function useSectionKey(active) {
    const [key, setKey] = useState("#4285F4");
    useEffect(() => {
        if (!active) return;
        const els = [...document.querySelectorAll("[data-key]")];
        if (!els.length || !("IntersectionObserver" in window)) return;
        const io = new IntersectionObserver(
            (es) => es.forEach((e) => e.isIntersecting && setKey(e.target.dataset.key)),
            { rootMargin: "-45% 0px -50% 0px" }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [active]);
    return key;
}

export default function BracketNav() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const isHome = pathname === "/";
    const { scrollToId, scrollToTop } = useScrollContext();
    const { find } = useFragments();
    const [scrolled, setScrolled] = useState(false);
    const [teamsOpen, setTeamsOpen] = useState(false);
    const [sheet, setSheet] = useState(false);
    const [palette, setPalette] = useState(false);
    const key = useSectionKey(isHome);
    const teamsRef = useRef(null);
    const press = useRef(0);

    useEffect(() => {
        const on = () => setScrolled(window.scrollY > 24);
        on();
        window.addEventListener("scroll", on, { passive: true });
        return () => window.removeEventListener("scroll", on);
    }, []);

    useEffect(() => {
        const onKey = (e) => {
            const tag = e.target?.tagName;
            const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable;
            if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); setPalette(true); }
            if (e.key === "Escape") { setTeamsOpen(false); setSheet(false); }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    useEffect(() => {
        if (!teamsOpen) return;
        const onDoc = (e) => { if (!teamsRef.current?.contains(e.target)) setTeamsOpen(false); };
        document.addEventListener("pointerdown", onDoc);
        return () => document.removeEventListener("pointerdown", onDoc);
    }, [teamsOpen]);

    const goSection = (id) => (e) => {
        e.preventDefault();
        setSheet(false);
        if (isHome) scrollToId(id);
        else navigate(`/#${id}`);
    };

    const onLogo = (e) => {
        if (e.detail === 3) find("yellow");
        if (isHome) { e.preventDefault(); scrollToTop(); }
    };
    const onLogoDown = () => { press.current = window.setTimeout(() => find("yellow"), 750); };
    const onLogoUp = () => window.clearTimeout(press.current);

    const tech = ALL_DOMAINS.filter((d) => d.category === "tech");
    const non = ALL_DOMAINS.filter((d) => d.category === "nonTech");
    return (
        <>
            <header className={`nav ${scrolled || !isHome ? "nav--solid" : ""}`} style={{ "--seam": key }}>
                <div className="nav__inner">
                    <Link to="/" className="nav__logo" onClick={onLogo} onPointerDown={onLogoDown} onPointerUp={onLogoUp} onPointerLeave={onLogoUp}
                        aria-label="GDG on Campus DYPCOE, home" data-c="BracketNav">
                        <span className="nav__mark"><Mark size={20} /><i className="nav__seam" /></span>
                        <span className="nav__name">GDG on Campus <b>· DYPCOE</b></span>
                    </Link>

                    <nav className="nav__links" aria-label="Primary">
                        <div className="nav__teams" ref={teamsRef}>
                            <button type="button" aria-expanded={teamsOpen} aria-controls="teams-panel" onClick={() => setTeamsOpen((v) => !v)}>
                                Teams <span aria-hidden="true" className="caret">▾</span>
                            </button>
                            {teamsOpen && (
                                <div className="teams-panel card" id="teams-panel">
                                    <div><p className="t-mono">Tech domains</p><TeamList items={tech} /></div>
                                    <div><p className="t-mono">Non-tech domains</p><TeamList items={non} /></div>
                                    <Link to="/teams" className="teams-panel__all">All teams and the team finder →</Link>
                                </div>
                            )}
                        </div>
                        <NavLink to="/events">Events</NavLink>
                        {SECTIONS.map((s) => (
                            <a key={s.id} href={`/#${s.id}`} onClick={goSection(s.id)}>{s.label}</a>
                        ))}
                        <NavLink to="/about">About</NavLink>
                    </nav>

                    <div className="nav__actions">
                        <button type="button" className="search-btn" onClick={() => setPalette(true)} aria-label="Search (press /)">
                            <span className="t-mono">/</span><span>Search</span>
                        </button>
                        <ThemeToggle />
                        <a href="/#join" onClick={goSection("join")} className="btn btn--sm nav__join">
                            <span className="br" aria-hidden="true">&lt;</span>Join<span className="br" aria-hidden="true">&gt;</span>
                        </a>
                    </div>
                </div>
            </header>

            {/* Mobile dock */}
            <nav className="dock" aria-label="Quick navigation">
                <Link to="/" onClick={onLogo} aria-current={isHome ? "page" : undefined}><i />Home</Link>
                <button type="button" onClick={() => setSheet(true)} aria-expanded={sheet}><i />Teams</button>
                <button type="button" onClick={() => setPalette(true)}><i />Search</button>
                <Link to="/events" aria-current={pathname.startsWith("/events") ? "page" : undefined}><i />Events</Link>
                <a href="/#join" onClick={goSection("join")} className="dock__join"><i />Join</a>
            </nav>

            {sheet && (
                <div className="sheet-veil" onClick={() => setSheet(false)}>
                    <div className="sheet" role="dialog" aria-modal="true" aria-label="Teams" onClick={(e) => e.stopPropagation()}>
                        <div className="sheet__grab" />
                        <div className="sheet__head"><p className="t-h3">Teams</p><button className="icon-btn" onClick={() => setSheet(false)} aria-label="Close">✕</button></div>
                        <p className="t-mono">Tech domains</p><TeamList items={tech} />
                        <p className="t-mono">Non-tech domains</p><TeamList items={non} />
                        <div className="sheet__links">
                            <Link to="/teams" className="btn btn--secondary">All teams</Link>
                            <Link to="/about" className="btn btn--secondary">About the chapter</Link>
                        </div>
                    </div>
                </div>
            )}

            {palette && (
                <Suspense fallback={null}>
                    <CommandPalette onClose={() => setPalette(false)} />
                </Suspense>
            )}
        </>
    );
}
