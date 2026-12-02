import React, { createContext, useContext, useRef } from "react";

const ScrollContext = createContext();

/** Scrolls with Lenis when it is running (desktop), otherwise natively. */
function scrollToEl(el) {
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72 });
    else el.scrollIntoView({ behavior: "smooth" });
}

export function ScrollProvider({ children }) {
    const eventsRef = useRef(null);
    const footerRef = useRef(null);

    const scrollToTop = () => {
        if (window.__lenis) window.__lenis.scrollTo(0);
        else window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    };
    const scrollToEvents = () => scrollToEl(eventsRef.current || document.getElementById("events"));
    const scrollToFooter = () => scrollToEl(footerRef.current);
    const scrollToId = (id) => scrollToEl(document.getElementById(id));

    return (
        <ScrollContext.Provider value={{ eventsRef, footerRef, scrollToTop, scrollToEvents, scrollToFooter, scrollToId }}>
            {children}
        </ScrollContext.Provider>
    );
}

export function useScrollContext() {
    const context = useContext(ScrollContext);
    if (!context) throw new Error("useScrollContext must be used within ScrollProvider");
    return context;
}
