import { createContext, useContext } from "react";

/**
 * Four Fragments hunt. Four bracket arms are hidden around the site; collecting all
 * four unlocks the holographic badge finish. Purely cosmetic, never gates content.
 *  red    – DevTools console: gdgc.fragment()  (mobile: tap the © line five times)
 *  blue   – the 404 page
 *  green  – finish the “Find your team” quiz
 *  yellow – triple-click (or long-press) the nav logo
 */
export const FRAGMENTS = [
    { id: "red", color: "#EA4335", hint: "Developers read the console. On a phone, tap the © line a few times." },
    { id: "blue", color: "#4285F4", hint: "Get a little lost." },
    { id: "green", color: "#34A853", hint: "Find out which team suits you." },
    { id: "yellow", color: "#FBBC04", hint: "The logo likes being clicked. A lot." },
];

export const FragmentsContext = createContext({ found: [], find: () => {}, complete: false });
export const useFragments = () => useContext(FragmentsContext);
