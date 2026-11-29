// Documentation Domain Data
import { FileText } from "lucide-react";

const documentationDomain = {
    id: "documentationTeam",
    name: "Documentation Team",
    shortName: "Documentation",
    icon: FileText,
    color: "#FBBC04",
    description:
        "Creating comprehensive documentation, event summaries, newsletters, blog articles, and resource archives to ensure transparent knowledge sharing.",
    team: {
        leads: [
            {
                name: "Documentation Lead 1",
                role: "Domain Lead",
                avatar: "", // Paste Cloudinary URL here
                linkedin: "https://linkedin.com",
                github: "https://github.com",
            },
        ],
        members: [
            {
                name: "Documentation Member 1",
                role: "Core Member",
                avatar: "", // Paste Cloudinary URL here
                linkedin: "https://linkedin.com",
                github: "https://github.com",
            },
        ],
    },
};

export default documentationDomain;
