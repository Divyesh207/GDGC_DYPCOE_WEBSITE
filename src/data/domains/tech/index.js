import webDevDomain from "./webDev";
import aimlDomain from "./aiml";
import dsaCpDomain from "./dsaCp";
import androidDomain from "./android";
import cybersecurityDomain from "./cybersecurity";
import cloudDomain from "./cloud";

export const techDomains = {
    webDevelopmentTeam: webDevDomain,
    aimlTeam: aimlDomain,
    dsaCpTeam: dsaCpDomain,
    androidTeam: androidDomain,
    cybersecurityTeam: cybersecurityDomain,
    cloudTeam: cloudDomain,

    // Aliases for backwards compatibility with previous URLs
    webDTeam: webDevDomain,
    mlTeam: aimlDomain,
};

export const getTechDomainsList = () => [
    webDevDomain,
    aimlDomain,
    dsaCpDomain,
    androidDomain,
    cybersecurityDomain,
    cloudDomain,
];

export const getTechDomainById = (id) => techDomains[id];
export const getDefaultTechDomain = () => techDomains.webDevelopmentTeam;

export {
    webDevDomain,
    aimlDomain,
    dsaCpDomain,
    androidDomain,
    cybersecurityDomain,
    cloudDomain,
};
