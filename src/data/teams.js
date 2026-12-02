/**
 * What each team does, written for someone who has never heard of it.
 * "learn" and "build" describe what the domain covers and the kind of work
 * members can take on; they are not claims about past projects.
 * `try` is the one-line instruction shown above the team's interactive experience.
 */
export const TEAM_CONTENT = {
    webDevelopmentTeam: {
        tagline: "We build the websites and web apps people actually use.",
        intro: "The Web Development team designs and codes websites, from the layout you see to the code that runs it. This website is one of the team’s projects.",
        try: "Edit the code on the left. The preview updates as you type. Finish the three challenges.",
        learn: ["HTML, CSS and responsive layouts", "JavaScript and React", "Git and GitHub teamwork", "Deploying and maintaining live sites"],
        build: ["The chapter website", "Event and registration pages", "Personal portfolios and side projects"],
        tools: ["HTML", "CSS", "JavaScript", "React", "Git", "Firebase"],
        experience: "web",
    },
    aimlTeam: {
        tagline: "We teach computers to learn from examples.",
        intro: "The AI/ML team explores how machines learn patterns from data, and how to build useful things with models like Gemini.",
        try: "Pick a colour, then click the board to drop a few examples of each. The model shades every spot with its best guess.",
        learn: ["How machine learning models learn from data", "Python, NumPy and notebooks", "Prompting and building with Gemini", "Evaluating whether a model is any good"],
        build: ["Classifiers and recommendation demos", "AI-powered hackathon projects", "Small tools that use the Gemini API"],
        tools: ["Python", "Colab", "TensorFlow", "Gemini API"],
        experience: "aiml",
    },
    dsaCpTeam: {
        tagline: "We solve problems faster by thinking smarter.",
        intro: "The DSA & Competitive Programming team practises the algorithms and data structures behind fast software and coding interviews.",
        try: "I’m thinking of a number from 1 to 100. Guess it. After each try you’ll hear “higher” or “lower”.",
        learn: ["Arrays, trees, graphs and hash maps", "Searching, sorting and complexity", "Problem-solving patterns for contests", "Interview preparation"],
        build: ["Contest solutions and editorials", "Practice sets for juniors", "Algorithm visualisers"],
        tools: ["C++", "Java", "Python", "LeetCode", "Codeforces"],
        experience: "dsa",
    },
    androidTeam: {
        tagline: "We build apps that live in your pocket.",
        intro: "The Android team designs and builds mobile apps, from the first screen sketch to an app on a real phone.",
        try: "Change the layout, colour and components. The phone preview updates like a real app screen.",
        learn: ["Kotlin and Jetpack Compose", "Material Design for mobile", "Working with APIs and local data", "Publishing and testing on devices"],
        build: ["Campus and event apps", "Utility apps for students", "Hackathon prototypes"],
        tools: ["Kotlin", "Jetpack Compose", "Android Studio", "Firebase"],
        experience: "android",
    },
    cybersecurityTeam: {
        tagline: "We help people spot attacks before they work.",
        intro: "The Cybersecurity team learns how attacks work so it can defend against them, and teaches everyone else to stay safe online.",
        try: "Read each message and decide: is it safe, or is it a phishing scam? You’ll see the warning signs after every answer.",
        learn: ["How phishing and social engineering work", "Password and account security", "Network and web security basics", "Capture-the-flag challenges"],
        build: ["Security awareness sessions", "CTF practice challenges", "Secure-by-default project checklists"],
        tools: ["Linux", "Wireshark", "Burp Suite", "CTF platforms"],
        experience: "cyber",
    },
    cloudTeam: {
        tagline: "We keep apps fast for everyone, everywhere.",
        intro: "The Cloud team learns how to run software on Google Cloud so it stays online and fast however many people use it.",
        try: "Drag the traffic slider up. Add servers or switch on autoscaling to keep the site fast without overspending.",
        learn: ["How servers, load balancers and scaling work", "Google Cloud fundamentals", "Containers and deployment", "Monitoring and cost control"],
        build: ["Deployed backends for chapter projects", "Study jams on Google Cloud", "Hands-on labs for beginners"],
        tools: ["Google Cloud", "Docker", "Cloud Run", "Firebase"],
        experience: "cloud",
    },
    designTeam: {
        tagline: "We make things clear, usable and good-looking.",
        intro: "The Design team creates the chapter’s visual identity, posters and interfaces, and makes sure what we build is easy to use.",
        try: "Fix a messy event poster one principle at a time, then build a colour palette and try type pairings.",
        learn: ["Visual hierarchy, spacing and alignment", "Colour, contrast and accessibility", "Typography", "UI/UX design in Figma"],
        build: ["Event posters and social graphics", "Website and app interfaces", "The chapter’s visual identity"],
        tools: ["Figma", "Canva", "Illustrator", "Material Design"],
        experience: "design",
    },
    mediaTeam: {
        tagline: "We tell the chapter’s story through photos and video.",
        intro: "The Media team photographs and films events, then edits them into stories people want to watch and share.",
        try: "Drag the frame to compose the shot, choose a format, then adjust the light and colour.",
        learn: ["Composition and framing", "Photo and video editing", "Storytelling for social media", "Event coverage on the day"],
        build: ["Event photo albums", "Recap videos and reels", "Speaker and team portraits"],
        tools: ["Camera basics", "Lightroom", "Premiere Pro", "CapCut"],
        experience: "media",
    },
    documentationTeam: {
        tagline: "We make complicated things easy to read.",
        intro: "The Documentation team writes the guides, reports and recaps that help people understand what the chapter does and how to take part.",
        try: "For each pair, pick the sentence that’s easier to read. Watch the readability score climb.",
        learn: ["Plain-language writing", "Structuring guides and reports", "Technical documentation basics", "Editing and proofreading"],
        build: ["Event reports and recaps", "Beginner guides and roadmaps", "The chapter knowledge base"],
        tools: ["Google Docs", "Markdown", "Notion"],
        experience: "docs",
    },
    managementTeam: {
        tagline: "Great events don’t happen by accident.",
        intro: "The Management team plans and runs the chapter’s events: venues, schedules, volunteers and everything that has to happen on the day.",
        try: "Put the event-planning steps in the right order, then check your plan.",
        learn: ["Event planning and timelines", "Coordinating teams and volunteers", "Budgeting and logistics", "Running the day itself"],
        build: ["Info sessions and workshops", "Hackathons", "Co-hosted events like WOW Pune"],
        tools: ["Google Sheets", "Google Calendar", "Notion"],
        experience: "management",
    },
    prTeam: {
        tagline: "We tell people what we’re building, and why it matters.",
        intro: "The Public Relations team handles announcements, social media, outreach and partnerships, so the right people hear about every event.",
        try: "Write an event announcement. The checklist and the post preview update as you type.",
        learn: ["Writing posts that people read", "Planning social media campaigns", "Outreach and sponsorship emails", "Speaking for the chapter"],
        build: ["Event announcements and campaigns", "Partnership and sponsor outreach", "The chapter’s social presence"],
        tools: ["Instagram", "LinkedIn", "Canva", "Google Workspace"],
        experience: "pr",
    },
};

/** Name of each team's interactive activity (keyed by `experience`). */
export const ACTIVITY = {
    web: "Live code playground", design: "Mini design studio", cyber: "Spot the phish", aiml: "Teach a classifier",
    dsa: "Binary search game", android: "App screen builder", cloud: "Scaling simulator", media: "Frame the shot",
    docs: "Clear-writing challenge", management: "Event planner", pr: "Announcement composer",
};

