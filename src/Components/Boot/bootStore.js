import { useSyncExternalStore } from "react";

/**
 * Whether the home page's loading screen is showing. It starts true on the server and in the
 * browser, so the prerendered home page paints the loading screen first (never the flat
 * brackets). BracketPortal turns it off once the 3D brackets have drawn a frame.
 */
let booting = true;
const listeners = new Set();

export function setBooting(v) {
    if (booting === v) return;
    booting = v;
    listeners.forEach((l) => l());
}

const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
export const useBooting = () => useSyncExternalStore(subscribe, () => booting, () => true);
