import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { FREELANCERS_PAGE_PROPS } from "@/lib/data/projectManagementBestForFreelancers";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestProjectManagementForFreelancersPage() {
  return <BestForPageWithStructuredData {...FREELANCERS_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/project-management/best-for/freelancers"),
    title: buildBestForMetaTitle("Best Project Management Software for Freelancers (2026)"),
    description:
      "Compare the best project management software for freelancers: Trello, Notion, ClickUp. Simple boards, tasks, and free tiers for solo and client work.",
  };
}
