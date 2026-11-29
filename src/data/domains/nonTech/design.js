// Design Domain Data
import { Palette } from "lucide-react";

const designDomain = {
    id: "designTeam",
    name: "Design Team",
    shortName: "Design",
    icon: Palette,
    color: "#EA4335",
    description:
        "Crafting intuitive user experiences, brand identities, posters, banners, and digital design systems for GDGC community events and products.",
    team: {
        leads: [
            {
                name: "Design Lead 1",
                role: "Domain Lead",
                avatar: "", // Paste Cloudinary URL here
                linkedin: "https://linkedin.com",
                github: "https://github.com",
            },
            {
                name: "Design Lead 2",
                role: "Domain Lead",
                avatar: "", // Paste Cloudinary URL here
                linkedin: "https://linkedin.com",
                github: "https://github.com",
            },
        ],
        members: [
            {
                name: "Design Member 1",
                role: "Core Member",
                avatar: "", // Paste Cloudinary URL here
                linkedin: "https://linkedin.com",
                github: "https://github.com",
            },
            {
                name: "Design Member 2",
                role: "Core Member",
                avatar: "", // Paste Cloudinary URL here
                linkedin: "https://linkedin.com",
                github: "https://github.com",
            },
        ],
    },
};

export default designDomain;
