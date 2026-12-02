import { describe, expect, it } from "vitest";
import { cleanName, decodeBadge, encodeBadge, MAX_NAME } from "./badge";
import {
    autoServers, binarySearchPath, checkPlan, cloudSim, contrastRatio, knnPredict, makePalette,
    passwordStrength, PLAN_STEPS, prChecklist, readability, textOn, webChecks,
} from "./teamLogic";
import { PHISHING_CASES } from "../data/phishing";
import { verifiedEvents } from "../data/events";
import { isRealLink, isRealName } from "../data/site";
import { TEAM_CONTENT } from "../data/teams";
import { ALL_DOMAINS } from "../data/site";
import { recommendTeams, QUIZ } from "../data/quiz";

describe("badge codec", () => {
    const ids = ["webDevelopmentTeam", "aimlTeam"];
    it("round-trips unicode names", () => {
        const t = encodeBadge({ name: "Ananya प्रिया", domainId: "aimlTeam", finish: "matte" });
        expect(decodeBadge(t, ids)).toEqual({ name: "Ananya प्रिया", domainId: "aimlTeam", finish: "matte" });
    });
    it("rejects junk and sanitises markup", () => {
        expect(decodeBadge("not-base64!!", ids)).toBeNull();
        const b = decodeBadge(encodeBadge({ name: "<img src=x>", domainId: "evil", finish: "gold" }), ids);
        expect(b.name).not.toMatch(/[<>]/);
        expect(b.domainId).toBe("webDevelopmentTeam");
        expect(b.finish).toBe("glossy");
    });
    it("caps name length", () => expect(cleanName("x".repeat(100)).length).toBe(MAX_NAME));
});

describe("design: colour", () => {
    it("computes WCAG contrast", () => {
        expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 0);
        expect(textOn("#4285F4").color).toBe("#0e1014");
        expect(textOn("#0E1014").grade).toBe("AAA");
    });
    it("builds five valid hex swatches for every harmony", () => {
        for (const h of ["analogous", "complementary", "triadic", "monochrome"]) {
            const p = makePalette("#4285F4", h);
            expect(p).toHaveLength(5);
            p.forEach((c) => expect(c).toMatch(/^#[0-9a-f]{6}$/));
        }
    });
});

describe("cyber", () => {
    it("rates passwords sensibly", () => {
        expect(passwordStrength("password123").score).toBeLessThanOrEqual(1);
        expect(passwordStrength("river lamp orbit cactus").score).toBeGreaterThanOrEqual(3);
    });
    it("every phishing case has an answer and an explanation", () => {
        expect(PHISHING_CASES.length).toBeGreaterThanOrEqual(6);
        PHISHING_CASES.forEach((c) => { expect(typeof c.phishing).toBe("boolean"); expect(c.why.length).toBeGreaterThan(0); });
        expect(PHISHING_CASES.some((c) => !c.phishing)).toBe(true);
    });
});

describe("other team logic", () => {
    it("readability rewards plain sentences", () => {
        expect(readability("We meet on Friday. Bring a laptop.")).toBeGreaterThan(readability("Attendees are requested to facilitate the utilisation of personal computational devices."));
    });
    it("k-NN predicts the nearest class", () => {
        const pts = [{ x: 0.1, y: 0.1, c: "red" }, { x: 0.2, y: 0.1, c: "red" }, { x: 0.9, y: 0.9, c: "blue" }];
        expect(knnPredict(pts, 0.15, 0.12, 1)).toBe("red");
        expect(knnPredict(pts, 0.85, 0.95, 1)).toBe("blue");
        expect(knnPredict([], 0, 0)).toBeNull();
    });
    it("binary search needs at most 7 guesses for 1–100", () => {
        for (let t = 1; t <= 100; t++) expect(binarySearchPath(t).length).toBeLessThanOrEqual(7);
    });
    it("plan check accepts the correct order and flags a wrong one", () => {
        expect(checkPlan(PLAN_STEPS.map((s) => s.id))).toHaveLength(0);
        expect(checkPlan(["promote", ...PLAN_STEPS.map((s) => s.id).filter((i) => i !== "promote")]).length).toBeGreaterThan(0);
    });
    it("PR checklist detects the essentials", () => {
        const all = prChecklist("Build with AI is here!\nSat 3 PM at Shantai Auditorium. RSVP now #GDGC", "x");
        expect(all.every((c) => c.ok)).toBe(true);
    });
    it("web challenges detect edits", () => {
        const start = webChecks("<button>a</button>", ".btn{background:#1a73e8} .card{border-radius:8px}");
        expect(start.every((c) => !c.ok)).toBe(true);
        const done = webChecks("<button>a</button><button>b</button>", ".btn{background:#34A853} .card{border-radius:20px}");
        expect(done.every((c) => c.ok)).toBe(true);
    });
    it("cloud sim degrades under load and autoscaling fixes it", () => {
        expect(cloudSim(9000, 2).status).toBe("down");
        expect(cloudSim(9000, autoServers(9000)).status).toBe("healthy");
    });
});

describe("content rules", () => {
    it("never publishes unverified events, and verified ones cite a source", () => {
        const v = verifiedEvents();
        expect(v.length).toBeGreaterThan(0);
        v.forEach((e) => { expect(e.verified).toBe(true); expect(e.url).toMatch(/^https:\/\//); });
    });
    it("detects template placeholders", () => {
        expect(isRealName("Management Lead 1")).toBe(false);
        expect(isRealName("Meghasham Nemade")).toBe(true);
        expect(isRealLink("https://linkedin.com")).toBe(false);
    });
    it("every team has content and a quiz path", () => {
        ALL_DOMAINS.forEach((d) => expect(TEAM_CONTENT[d.id]?.experience).toBeTruthy());
        const answers = QUIZ.map(() => 0);
        expect(recommendTeams(answers)[0]).toBeTruthy();
    });
});

import { mergedTeam, personKey } from "./teamData";
import { memberCode, barcode, checkCode, qrMatrix, qrPath } from "./idcard";
import qrcode from "qrcode-generator";
import { webDevDomain } from "../data/domains";

describe("people are never duplicated", () => {
    it("matches names that differ only by a middle name or title", () => {
        expect(personKey("Meghasham Shirish Nemade")).toBe(personKey("Meghasham Nemade"));
        expect(personKey("Dr. Karunya Mendhe")).toBe(personKey("Karunya Mendhe"));
    });
    it("web team lists Meghasham once", () => {
        const t = mergedTeam({ ...webDevDomain, id: "webDevelopmentTeam" });
        const all = [...t.leads, ...t.members].map((p) => personKey(p.name));
        expect(all.filter((k) => k === "meghasham nemade")).toHaveLength(1);
        expect(new Set(all).size).toBe(all.length);
    });
});

describe("member ID", () => {
    it("is stable and team-scoped", () => {
        expect(memberCode("Asha K", "Web Dev")).toBe(memberCode("asha k", "Web Dev"));
        expect(memberCode("Asha K", "Web Dev")).not.toBe(memberCode("Asha K", "Cloud"));
        expect(memberCode("Asha K", "Web Dev")).toMatch(/^GDGC-WEBD-[0-9A-Z]{4}$/);
        expect(barcode("GDGC-WEBD-ABCD")).toHaveLength(34);
    });
});

describe("member ID checks", () => {
    it("accepts the printed code and rejects edited cards", () => {
        const code = memberCode("Asha K", "Web Dev");
        expect(checkCode(code.toLowerCase(), "Asha K", "Web Dev")).toBe(true);
        expect(checkCode(code, "Asha Kumar", "Web Dev")).toBe(false);
        expect(checkCode(code, "Asha K", "Cloud")).toBe(false);
    });
    it("builds a square QR matrix for a share link", () => {
        const m = qrMatrix(qrcode, "https://example.org/#badge=eyJuIjoiQXNoYSJ9");
        expect(m.length).toBeGreaterThan(20);
        expect(m.every((r) => r.length === m.length)).toBe(true);
        expect(qrPath(m)).toMatch(/^M\d+ \d+h1v1h-1z/);
    });
});
