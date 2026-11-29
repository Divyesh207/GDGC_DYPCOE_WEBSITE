import designDomain from "./design";
import mediaDomain from "./media";
import documentationDomain from "./documentation";
import managementDomain from "./management";
import prDomain from "./pr";

export const nonTechDomains = {
    designTeam: designDomain,
    mediaTeam: mediaDomain,
    documentationTeam: documentationDomain,
    managementTeam: managementDomain,
    prTeam: prDomain,

    // Aliases for backwards compatibility with previous URLs
    eventManagementTeam: managementDomain,
    socialMediaMarketingTeam: prDomain,
    designContentTeam: designDomain,
    videoPhotographyTeam: mediaDomain,
};

export const getNonTechDomainsList = () => [
    designDomain,
    mediaDomain,
    documentationDomain,
    managementDomain,
    prDomain,
];

export const getNonTechDomainById = (id) => nonTechDomains[id];
export const getDefaultNonTechDomain = () => nonTechDomains.designTeam;

export {
    designDomain,
    mediaDomain,
    documentationDomain,
    managementDomain,
    prDomain,
};
