import { useCallback, useEffect, useMemo, useState } from "react";
import { FRAGMENTS, FragmentsContext, useFragments } from "./context";

const KEY = "gdgc-fragments";

export function FragmentsProvider({ children }) {
    const [found, setFound] = useState(() => {
        try { return JSON.parse(localStorage.getItem(KEY) || "[]").filter((f) => FRAGMENTS.some((x) => x.id === f)); }
        catch { return []; }
    });
    const [toast, setToast] = useState(null);

    const find = useCallback((id) => {
        setFound((prev) => {
            if (prev.includes(id)) return prev;
            const next = [...prev, id];
            try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
            setToast({ id, n: next.length });
            return next;
        });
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
        <span className="frag-tray" aria-label={`${found.length} of 4 fragments found`}>
            {FRAGMENTS.map((f) => (
                <i key={f.id} style={{ background: f.color, opacity: found.includes(f.id) ? 1 : 0.2 }} />
            ))}
        </span>
    );
}
