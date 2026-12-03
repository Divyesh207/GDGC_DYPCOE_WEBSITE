import { Navigate, useParams } from "react-router-dom";
import DomainPageLayout from "@/Components/Domains/DomainPageLayout";
import { getNonTechDomainsList, getNonTechDomainById } from "@/data/domains";
import NotFound from "./NotFound";

/** /teams/nonTech/:teamParam. The bare /teams/nonTech goes to the team index; an unknown team is a 404. */
export default function NonTech() {
    const { teamParam } = useParams();
    if (!teamParam) return <Navigate to="/teams" replace />;
    const activeDomain = getNonTechDomainById(teamParam);
    if (!activeDomain) return <NotFound />;
    return <DomainPageLayout domains={getNonTechDomainsList()} activeDomain={activeDomain} basePath="/teams/nonTech" categoryName="Non-tech teams" />;
}
