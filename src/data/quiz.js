/** "Find your team" quiz. Each option adds points to the teams it suits. */
export const QUIZ = [
    {
        q: "What sounds most fun on a free afternoon?",
        options: [
            { label: "Building something that actually works", teams: { webDevelopmentTeam: 2, androidTeam: 2, cloudTeam: 1 } },
            { label: "Cracking a tricky puzzle", teams: { dsaCpTeam: 2, cybersecurityTeam: 2, aimlTeam: 1 } },
            { label: "Making something look or read beautifully", teams: { designTeam: 2, mediaTeam: 1, documentationTeam: 2 } },
            { label: "Bringing people together", teams: { managementTeam: 2, prTeam: 2 } },
        ],
    },
    {
        q: "Which tool would you like to get really good at?",
        options: [
            { label: "A code editor", teams: { webDevelopmentTeam: 2, androidTeam: 2, dsaCpTeam: 1 } },
            { label: "Data and AI models", teams: { aimlTeam: 3 } },
            { label: "Servers and the terminal", teams: { cloudTeam: 2, cybersecurityTeam: 2 } },
            { label: "A camera or Figma", teams: { mediaTeam: 2, designTeam: 2 } },
            { label: "Docs, sheets and social media", teams: { documentationTeam: 2, managementTeam: 1, prTeam: 2 } },
        ],
    },
    {
        q: "What would you be proud to show your friends?",
        options: [
            { label: "A live website or app", teams: { webDevelopmentTeam: 2, androidTeam: 2 } },
            { label: "A model that predicts something", teams: { aimlTeam: 2, dsaCpTeam: 1 } },
            { label: "A system nobody could break into", teams: { cybersecurityTeam: 2, cloudTeam: 1 } },
            { label: "A poster, video or guide people loved", teams: { designTeam: 1, mediaTeam: 2, documentationTeam: 1, prTeam: 1 } },
            { label: "An event that ran perfectly", teams: { managementTeam: 3, prTeam: 1 } },
        ],
    },
];

/** Returns team ids ordered by score for the chosen option indexes. */
export function recommendTeams(answers) {
    const score = {};
    answers.forEach((a, i) => {
        const opt = QUIZ[i]?.options[a];
        if (opt) Object.entries(opt.teams).forEach(([t, v]) => { score[t] = (score[t] || 0) + v; });
    });
    return Object.entries(score).sort((a, b) => b[1] - a[1]).map(([t]) => t);
}
