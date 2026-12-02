/**
 * Story / commit graph entries. Each entry carries a `source` so anyone can check it.
 * branch: "main" | "tech" | "design" | "ops"
 */
export const TIMELINE = [
    {
        id: "info-session-2025",
        date: "Oct 2025",
        branch: "main",
        title: "The 2025–26 chapter opens with an Info Session",
        detail: "247 students RSVP’d to meet the teams and learn how the chapter works, at Shantai Auditorium.",
        tag: "cycle start",
        stat: { value: 247, label: "RSVPs" },
        source: "GDG community page",
        url: "https://gdg.community.dev/events/details/google-gdg-on-campus-dy-patil-college-of-engineering-pune-india-presents-gdgc-info-session/",
    },
    {
        id: "techsprint-2026",
        date: "Jan 2026",
        branch: "tech",
        title: "TechSprint Hackathon kicks off",
        detail: "Mentors explain what makes TechSprint different and how to build with AI as a team.",
        tag: "hackathon",
        stat: { value: 29, label: "RSVPs" },
        source: "GDG community page",
        url: "https://gdg.community.dev/events/details/google-gdg-on-campus-dy-patil-college-of-engineering-pune-india-presents-techsprint-hackathon-kickoff/",
    },
    {
        id: "wow-pune-2026",
        date: "Apr 2026",
        branch: "ops",
        title: "We co-host WOW Pune 2026, on our own campus",
        detail: "Pune’s student developer fest, run by GDG on Campus chapters across the city, comes to DYPCOE’s Shantai Auditorium.",
        tag: "merge: ops → main",
        source: "wowpune.in",
        url: "https://www.wowpune.in/",
    },
    {
        id: "placement-talks-2026",
        date: "Oct 2026",
        branch: "main",
        title: "653 RSVPs for the Info Session & Placement Talks",
        detail: "Industry speakers, domain roadmaps and Google’s Learn with Communities initiative.",
        tag: "biggest session",
        stat: { value: 653, label: "RSVPs" },
        source: "GDG community page",
        url: "https://gdg.community.dev/events/details/google-gdg-on-campus-dy-patil-college-of-engineering-pune-india-presents-gdgc-info-session-amp-placement-talks/",
    },
    {
        id: "site-v2",
        date: "Dec 2026",
        branch: "tech",
        title: "Website v2: Between the Brackets",
        detail: "The Web Development team rebuilds the chapter site around the GDG bracket identity.",
        tag: "merge: tech → main",
        source: "This repository",
    },
];

export const BRANCHES = [
    { id: "main", label: "main · chapter", color: "var(--ink)" },
    { id: "tech", label: "tech", color: "var(--blue)" },
    { id: "design", label: "design + media", color: "var(--red)" },
    { id: "ops", label: "ops + PR", color: "var(--green)" },
];
