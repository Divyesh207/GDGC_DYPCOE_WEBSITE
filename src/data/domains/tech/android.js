// Android Development Domain Data
import { Smartphone } from "lucide-react";

const androidDomain = {
    id: "androidTeam",
    name: "Android Team",
    shortName: "Android",
    icon: Smartphone,
    color: "#34A853",
    description:
        "Designing and developing native and modern mobile applications for Android using Kotlin, Jetpack Compose, and modern Android architecture.",
    team: {
        leads: [
            {
                name: "Divyanshu Patil",
                role: "Android Lead",
                avatar: "https://res.cloudinary.com/meghashamnemade/image/upload/v1795900914/divyanshu_hqc5p7.jpg", // Paste Cloudinary URL here
                linkedin: "https://linkedin.com",
                github: "https://github.com",
            },
        ],
        members: [
            {
                name: "Mohit Mahajan",
                role: "Android Member",
                avatar: "https://res.cloudinary.com/meghashamnemade/image/upload/v1795900740/mohit_xrdgca.jpg", // Paste Cloudinary URL here
                linkedin: "https://linkedin.com",
                github: "https://github.com",
            },
        ],
    },
};

export default androidDomain;
