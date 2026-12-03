import { OFFICIAL_LEADS } from "@/data/team";
import { isRealName } from "@/data/site";
import { cld } from "@/lib/img";

/** First + last name, lower-cased, ignoring titles and middle names ("Meghasham Shirish Nemade" = "Meghasham Nemade"). */
export function personKey(name) {
    const parts = String(name).toLowerCase().replace(/\b(dr|mr|ms|mrs|prof)\.?\s*/g, "").replace(/[^a-z\s]/g, " ").split(/\s+/).filter(Boolean);
    return parts.length ? `${parts[0]} ${parts[parts.length - 1]}` : "";
}

const uniqueBy = (people) => {
    const seen = new Set();
    return people.filter((p) => { const k = personKey(p.name); if (!k || seen.has(k)) return false; seen.add(k); return true; });
};

/**
 * Repository team data merged with the official chapter-page lead list.
 * The repository entry wins (it has the photo); nobody appears twice, and a lead is never
 * repeated in the members list.
 */
export function mergedTeam(domain) {
    const team = domain.team || {};
    const leads = (team.leads || []).filter((l) => isRealName(l.name));
    const have = new Set(leads.map((l) => personKey(l.name)));
    for (const name of OFFICIAL_LEADS[domain.id] || []) {
        if (!have.has(personKey(name))) { leads.push({ name, role: "Team Lead", source: "official" }); have.add(personKey(name)); }
    }
    const members = uniqueBy((team.members || []).filter((m) => isRealName(m.name))).filter((m) => !have.has(personKey(m.name)));
    // Profile cards render at most 320 CSS px wide; 640 covers 2x screens.
    const sized = (p) => (p.avatar ? { ...p, avatar: cld(p.avatar, 640), thumb: cld(p.avatar, 112, { square: true }) } : p);
    return { ...team, leads: uniqueBy(leads).map(sized), members: members.map(sized) };
}
