import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { FREELANCERS_PAGE_PROPS } from "@/lib/data/timeTrackingBestForFreelancers";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestTimeTrackingForFreelancersPage() {
  return <BestForPageWithStructuredData {...FREELANCERS_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/time-tracking/best-for/freelancers"),
    title: buildBestForMetaTitle("Best Time Tracking Software for Freelancers (2026)"),
    description:
      "Compare the best time tracking software for freelancers: Toggl Track, Harvest, Clockify, Everhour. Billable hours, reports, and exports for invoicing.",
  };
}

