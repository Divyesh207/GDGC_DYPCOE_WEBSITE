/**
 * Projects built by chapter members. Add an entry only for a real project the chapter can
 * point to (a repository or a live link). The showcase on /about and on each team page
 * stays hidden until this list has entries, so nothing on the site is a placeholder.
 *
 * Shape:
 * {
 *   id: "kebab-case-id",
 *   title: "Project name",
 *   summary: "One or two sentences: what it does and who it is for.",
 *   teamIds: ["webDevelopmentTeam"],          // ids from data/site.js ALL_DOMAINS
 *   builders: ["Full Name", …],               // people who agreed to be credited
 *   stack: ["React", "Firebase"],
 *   repo?: "https://github.com/…",
 *   live?: "https://…",
 *   image?: { src, alt, width, height },      // a real screenshot (Cloudinary URLs are resized automatically)
 *   year: 2026,
 * }
 */
export const PROJECTS = [];

export const projectsFor = (teamId) => (teamId ? PROJECTS.filter((p) => p.teamIds?.includes(teamId)) : PROJECTS);
