import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ALL_DOMAINS, DOMAIN_BLURBS } from "@/data/site";
import { verifiedEvents, formatDate } from "@/data/events";
import { scrollToEl } from "@/context/ScrollContext";

const SECTIONS = [
    ["forces", "Four Forces", "Build, Explore, Innovate, Connect"],
    ["about", "Who we are", "The chapter in numbers and what members get"],
    ["playground", "Our teams", "Try what each of the eleven teams does"],
    ["faq", "FAQ", "How to join, cost, eligibility"],
    ["contact", "Contact", "Email and official social accounts"],
    ["people", "People", "Chapter lead, co-leads and team leads"],
    ["join", "Make your badge", "A shareable member badge"],
];

export default function CommandPalette({ onClose }) {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [q, setQ] = useState("");
    const [sel, setSel] = useState(0);
    const input = useRef(null);
    const prevFocus = useRef(document.activeElement);

    const items = useMemo(() => {
        const go = (path) => () => navigate(path);
        const section = (id) => () => {
            if (pathname === "/") {
                const el = document.getElementById(id);
                scrollToEl(el);
            } else navigate(`/#${id}`);
        };
        return [
            ...SECTIONS.map(([id, t, d]) => ({ group: "Sections", title: t, desc: d, run: section(id), c: "#4285F4" })),
            ...ALL_DOMAINS.map((d) => ({ group: "Teams", title: d.name, desc: DOMAIN_BLURBS[d.id], run: go(d.path), c: d.color })),
            ...verifiedEvents().map((e) => ({ group: "Events", title: e.title, desc: formatDate(e.date), run: go(`/events/${e.id}`), c: "#34A853" })),
            { group: "Pages", title: "About the chapter", desc: "GDG on Campus programme", run: go("/about"), c: "#9AA0AC" },
            { group: "Pages", title: "All teams", desc: "The eleven teams and the team finder", run: go("/teams"), c: "#9AA0AC" },
            { group: "Pages", title: "Find your team", desc: "Three questions to find where you fit", run: go("/teams#find-your-team"), c: "#9AA0AC" },
            { group: "Pages", title: "Events", desc: "Upcoming and past events", run: go("/events"), c: "#9AA0AC" },
            { group: "Pages", title: "Register for an event", desc: "How RSVPs work", run: go("/event-registration"), c: "#9AA0AC" },
            { group: "Pages", title: "Chapter story", desc: "The chapter commit graph", run: go("/about#story"), c: "#9AA0AC" },
            { group: "Actions", title: "Toggle X-ray mode", desc: "See component outlines (or press X)", run: () => document.documentElement.classList.toggle("xray"), c: "#FBBC04" },
        ];
    }, [navigate, pathname]);

    const results = useMemo(() => {
        const t = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
        if (!t.length) return items;
        return items.filter((i) => t.every((w) => `${i.title} ${i.desc} ${i.group}`.toLowerCase().includes(w)));
    }, [q, items]);

    useEffect(() => { input.current?.focus(); const pf = prevFocus.current; return () => pf?.focus?.(); }, []);

    const run = (i) => { onClose(); setTimeout(() => i?.run(), 0); };
    const onKey = (e) => {
        if (e.key === "Escape") { e.preventDefault(); onClose(); }
        else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)); }
        else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
        else if (e.key === "Enter") { e.preventDefault(); run(results[sel]); }
        else if (e.key === "Tab") e.preventDefault();
    };

    let lastGroup = null;
    return (
        <div className="palette-veil" onMouseDown={onClose}>
            <div className="palette card" role="dialog" aria-modal="true" aria-label="Search the site" onMouseDown={(e) => e.stopPropagation()} onKeyDown={onKey}>
                <label className="palette__input">
                    <span className="t-mono" aria-hidden="true">/</span>
                    <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} placeholder="Search teams, sections, pages…"
                        aria-label="Search" aria-controls="palette-list" aria-activedescendant={results[sel] ? `pi-${sel}` : undefined} role="combobox" aria-expanded="true" />
                </label>
                <ul id="palette-list" role="listbox" className="palette__list">
                    {results.length === 0 && <li className="t-small palette__empty">No matches for “{q}”.</li>}
                    {results.map((i, k) => {
                        const head = i.group !== lastGroup ? (lastGroup = i.group) : null;
                        return (
                            <li key={i.group + i.title} role="presentation">
                                {head && <p className="t-mono palette__group">{head}</p>}
                                <button type="button" id={`pi-${k}`} role="option" aria-selected={k === sel}
                                    className="palette__item" onMouseEnter={() => setSel(k)} onClick={() => run(i)}>
                                    <i style={{ background: i.c }} />
                                    <span><b>{i.title}</b><small>{i.desc}</small></span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
                <p className="t-mono palette__foot">↑↓ navigate · ↵ open · esc close</p>
            </div>
        </div>
    );
}
