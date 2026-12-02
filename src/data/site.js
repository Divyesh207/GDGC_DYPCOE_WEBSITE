/**
 * Chapter facts used across the site.
 * Rule: nothing here is invented. Every value either exists in the
 * repository already or is linked to a public source. Missing values
 * stay `null` and components render a clean empty state instead.
 */
import { getTechDomainsList, getNonTechDomainsList } from "./domains";

export const CHAPTER = {
    name: "GDG on Campus",
    short: "GDGC",
    college: "DYPCOE",
    collegeFull: "D. Y. Patil College of Engineering, Akurdi",
    city: "Pune",
    cycle: "2025–26",
    coords: { lat: 18.6448, lng: 73.757, label: "18.6448°N  73.7570°E" },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=18.6448,73.7570",
    communityUrl:
        "https://gdg.community.dev/gdg-on-campus-dy-patil-college-of-engineering-pune-india/",
    // From the existing footer. Marked unverified until the chapter confirms it is official.
    email: "gdgcdypcoe@gmail.com",
    emailVerified: false,
};

/** Official social links, as listed on the chapter's GDG community page (checked 2 Dec 2026).
 *  The handles still use the programme's former name, Google Developer Student Clubs (GDSC). */
export const SOCIALS = [
    { label: "Instagram", handle: "@gdsc_dypcoe", url: "https://www.instagram.com/gdsc_dypcoe" },
    { label: "LinkedIn", handle: "dsc-dypcoe", url: "https://www.linkedin.com/company/dsc-dypcoe/" },
    { label: "X (Twitter)", handle: "@GDSC_DYPCOE", url: "https://www.twitter.com/GDSC_DYPCOE" },
    { label: "Facebook", handle: "dsc.dypcoe", url: "https://www.facebook.com/dsc.dypcoe" },
];

/** Live chapter numbers, from the official community page. */
export const PULSE = {
    memberCount: 4289,
    memberCountAsOf: "2 Dec 2026",
    source: "gdg.community.dev",
};

/** Official description from the chapter page, lightly edited for the site. */
export const ABOUT_TEXT =
    "GDGC DYPCOE is a community of learners, coders and tech enthusiasts at Dr. D. Y. Patil College of Engineering, Akurdi. " +
    "We explore new technology together through hands-on workshops, tech talks and projects, from AI and machine learning to app development and cloud computing.";

export const FORCES = [
    { id: "build", word: "BUILD", color: "var(--blue)", hex: "#4285F4",
      line: "Workshops, study jams and projects that end in something that works.",
      link: { label: "See what we build", to: "#playground" } },
    { id: "explore", word: "EXPLORE", color: "var(--green)", hex: "#34A853",
      line: "Eleven teams, from AI/ML to media. Try one, then try another.",
      link: { label: "Explore the teams", to: "#playground" } },
    { id: "innovate", word: "INNOVATE", color: "var(--yellow)", hex: "#FBBC04",
      line: "Ideas get a stage: hackathons, demos and solution challenges.",
      link: { label: "See the story", to: "#story" } },
    { id: "connect", word: "CONNECT", color: "var(--red)", hex: "#EA4335",
      line: "Peers, seniors, speakers and the wider Pune developer community.",
      link: { label: "Make your badge", to: "#join" } },
];

export const TECH_DOMAINS = getTechDomainsList();
export const NONTECH_DOMAINS = getNonTechDomainsList();
export const ALL_DOMAINS = [
    ...TECH_DOMAINS.map((d) => ({ ...d, category: "tech", path: `/teams/tech/${d.id}` })),
    ...NONTECH_DOMAINS.map((d) => ({ ...d, category: "nonTech", path: `/teams/nonTech/${d.id}` })),
];

/** Short descriptions used in menus (from the original navigation). */
export const DOMAIN_BLURBS = {
    webDevelopmentTeam: "Building web experiences",
    aimlTeam: "Artificial Intelligence and Machine Learning",
    dsaCpTeam: "Data Structures & Competitive Programming",
    androidTeam: "Native and cross-platform mobile apps",
    cybersecurityTeam: "Defending systems and network security",
    cloudTeam: "Cloud computing and infrastructure",
    designTeam: "UI/UX and visual identities",
    mediaTeam: "Videography, photography and storytelling",
    documentationTeam: "Knowledge base, writing and editorial",
    managementTeam: "Operations, planning and event execution",
    prTeam: "Outreach, sponsorships and community engagement",
};

/** A person/link is real only if it is not a template placeholder. */
export const isRealName = (n) => !!n && !/(lead|member)\s*\d+$/i.test(n.trim());
export const isRealLink = (u) =>
    !!u && !/^https?:\/\/(www\.)?(linkedin|github)\.com\/?$/i.test(u.trim());
