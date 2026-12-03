/**
 * Events. Only entries with `verified: true` are shown anywhere on the site.
 * Verified events come from the chapter's official page on gdg.community.dev
 * (checked 2 Dec 2026). Each keeps its source URL.
 *
 * The three older entries at the bottom were on the previous homepage, but the same
 * titles, dates and photos appear on another chapter's website, so they stay hidden.
 *
 * Shape:
 * { id, title, date: "YYYY-MM-DD", time?, venue?, type, summary?, themes?, rsvps?, url?, rsvpUrl?, domainIds: [], verified,
 *   recap?: ["paragraph", …],            // written after the event, by the chapter
 *   speakers?: [{ name, role? }],         // only people the event page names
 *   photos?: [{ src, alt, width, height }] } // real photos from the Media team (e.g. Cloudinary URLs)
 * Event pages show recap, speakers and gallery sections only when they have content.
 */
const COMMUNITY_EVENTS = "https://gdg.community.dev/events/details/";

export const EVENTS = [
    {
        id: "info-session-placement-talks-2026",
        title: "GDGC Info Session & Placement Talks",
        date: "2026-10-28", time: "3:00 – 6:00 PM IST",
        venue: "Shantai Auditorium, DYPCOE",
        type: "Info session",
        summary: "Placement talks from industry speakers, domain roadmaps, Google’s Learn with Communities initiative and a preview of the year ahead.",
        themes: ["Community building", "Tech talk"],
        rsvps: 653,
        url: COMMUNITY_EVENTS + "google-gdg-on-campus-dy-patil-college-of-engineering-pune-india-presents-gdgc-info-session-amp-placement-talks/",
        domainIds: [], verified: true,
    },
    {
        id: "wow-pune-2026",
        title: "WOW Pune: Biggest Student Developer Fest",
        date: "2026-04-25",
        venue: "Shantai Auditorium, DYPCOE",
        type: "Conference",
        summary: "Pune’s student developer conference, run by GDG on Campus chapters across the city. Our chapter co-hosted and our campus was the venue.",
        themes: ["Co-hosted"],
        url: "https://www.wowpune.in/",
        domainIds: [], verified: true,
    },
    {
        id: "techsprint-kickoff-2026",
        title: "TechSprint Hackathon Kickoff",
        date: "2026-01-03", time: "6:00 – 7:00 PM IST",
        type: "Hackathon",
        summary: "Kickoff for GDGC TechSprint: what makes the hackathon different, how to form teams and tips from mentors.",
        themes: ["Build with AI", "Hackathon"],
        rsvps: 29,
        url: COMMUNITY_EVENTS + "google-gdg-on-campus-dy-patil-college-of-engineering-pune-india-presents-techsprint-hackathon-kickoff/",
        domainIds: ["aimlTeam"], verified: true,
    },
    {
        id: "info-session-2025",
        title: "GDGC Info Session",
        date: "2025-10-11", time: "10:00 AM – 12:00 PM IST",
        venue: "Shantai Auditorium, DYPCOE",
        type: "Info session",
        summary: "An introduction to the chapter: what we do, the teams, and how to get the most out of our workshops and events.",
        themes: ["AI", "Android", "Google Cloud"],
        rsvps: 247,
        url: COMMUNITY_EVENTS + "google-gdg-on-campus-dy-patil-college-of-engineering-pune-india-presents-gdgc-info-session/",
        domainIds: [], verified: true,
    },
    // Held back (see note above).
    { id: "tech-winter-break-2024", title: "Tech Winter Break 2024", date: "2024-12-14", type: "Workshop", domainIds: [], verified: false },
    { id: "build-with-ai-2025", title: "Build With AI", date: "2025-04-06", type: "Workshop", domainIds: ["aimlTeam"], verified: false },
    { id: "speaker-session-2025", title: "Speaker Session", date: "2025-12-28", type: "Talk", domainIds: [], verified: false },
];

export const verifiedEvents = () =>
    EVENTS.filter((e) => e.verified).sort((a, b) => a.date.localeCompare(b.date));

const today = () => new Date().toISOString().slice(0, 10);
export const upcomingEvents = () => verifiedEvents().filter((e) => e.date >= today());
export const pastEvents = () => verifiedEvents().filter((e) => e.date < today()).reverse();
export const nextEvent = () => upcomingEvents()[0] || null;

export const formatDate = (iso, opts = { day: "numeric", month: "short", year: "numeric" }) =>
    new Date(iso + "T00:00:00").toLocaleDateString("en-IN", opts);
