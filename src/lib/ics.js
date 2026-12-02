import { CHAPTER } from "@/data/site";

/** Builds an .ics file for an event and starts a download (user-initiated). */
export function buildIcs(e) {
    const d = e.date.replace(/-/g, "");
    const esc = (s) => String(s || "").replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
    return [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//GDGC DYPCOE//Site//EN", "BEGIN:VEVENT",
        `UID:${e.id}@gdgc-dypcoe`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
        `DTSTART;VALUE=DATE:${d}`, `SUMMARY:${esc(e.title)}`, `LOCATION:${esc(e.venue || CHAPTER.collegeFull)}`,
        `DESCRIPTION:${esc(e.rsvpUrl || CHAPTER.communityUrl)}`, "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
}

export function downloadIcs(e) {
    const url = URL.createObjectURL(new Blob([buildIcs(e)], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url; a.download = `${e.id}.ics`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
