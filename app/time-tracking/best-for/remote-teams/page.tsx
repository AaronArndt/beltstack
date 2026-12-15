import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { REMOTE_TEAMS_PAGE_PROPS } from "@/lib/data/timeTrackingBestForRemoteTeams";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestTimeTrackingForRemoteTeamsPage() {
  return <BestForPageWithStructuredData {...REMOTE_TEAMS_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/time-tracking/best-for/remote-teams"),
    title: buildBestForMetaTitle("Best Time Tracking Software for Remote Teams (2026)"),
    description:
      "Compare the best time tracking software for remote teams: Hubstaff, Time Doctor, Clockify. Monitoring options, GPS, and reporting for distributed teams.",
  };
}

