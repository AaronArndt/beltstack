import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { MOVING_PROJECT_MANAGEMENT_BEST_FOR_PAGE_PROPS } from "@/lib/data/projectManagementBestForTrades";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestProjectManagementForMovingPage() {
  return <BestForPageWithStructuredData {...MOVING_PROJECT_MANAGEMENT_BEST_FOR_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/project-management/best-for/moving"),
    title: buildBestForMetaTitle("Best Project Management Software for Moving Companies (2026)"),
    description:
      "Compare PM software for movers: survey-to-delivery projects, crews, long-distance handoffs. Asana, ClickUp, Monday.",
  };
}
