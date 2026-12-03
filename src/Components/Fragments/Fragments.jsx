import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { FRAGMENTS, FragmentsContext, useFragments } from "./context";

const KEY = "gdgc-fragments";
const NONE = [];

/* Found fragments live in localStorage. Read through an external store so the prerendered HTML
   (nothing found) hydrates cleanly and the saved progress appears right after. */
const listeners = new Set();
let cache = null;
const read = () => {
    if (cache) return cache;
    try { cache = JSON.parse(localStorage.getItem(KEY) || "[]").filter((f) => FRAGMENTS.some((x) => x.id === f)); }
    catch { cache = NONE; }
    return cache;
};
const store = {
    subscribe: (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    get: read,
    add: (id) => {
        const prev = read();
        if (prev.includes(id)) return null;
        cache = [...prev, id];
        try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* storage unavailable */ }
        listeners.forEach((cb) => cb());
        return cache;
    },
};

export function FragmentsProvider({ children }) {
    const found = useSyncExternalStore(store.subscribe, store.get, () => NONE);
    const [toast, setToast] = useState(null);

    const find = useCallback((id) => {
        const next = store.add(id);
        if (next) setToast({ id, n: next.length });
    }, []);

    useEffect(() => {
        if (!toast) return;
        const t = setTimeout(() => setToast(null), 3600);
        return () => clearTimeout(t);
    }, [toast]);

    const value = useMemo(() => ({ found, find, complete: found.length === FRAGMENTS.length }), [found, find]);
    const frag = toast && FRAGMENTS.find((f) => f.id === toast.id);
    return (
        <FragmentsContext.Provider value={value}>
            {children}
            <div className="frag-toast" role="status" aria-live="polite" data-show={!!toast}>
                {frag && (
                    <>
                        <i style={{ background: frag.color }} />
                        <span>
                            <b>{frag.id} fragment found</b> · {toast.n}/4
                            {toast.n === 4 ? " · holographic badge finish unlocked" : ""}
                        </span>
                    </>
                )}
            </div>
        </FragmentsContext.Provider>
    );
}

export function FragmentTray() {
    const { found } = useFragments();
    return (
        <span className="frag-tray">
            <span className="sr-only">{found.length} of 4 fragments found</span>
            {FRAGMENTS.map((f) => (
                <i key={f.id} aria-hidden="true" style={{ background: f.color, opacity: found.includes(f.id) ? 1 : 0.2 }} />
            ))}
        </span>
    );
}
