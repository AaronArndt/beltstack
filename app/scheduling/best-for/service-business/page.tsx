import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { SERVICE_BUSINESS_PAGE_PROPS } from "@/lib/data/schedulingBestFor";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestSchedulingForServiceBusinessPage() {
  return <BestForPageWithStructuredData {...SERVICE_BUSINESS_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/scheduling/best-for/service-business"),
    title: buildBestForMetaTitle("Best Scheduling Software for Service Businesses (2026)"),
    description:
      "Compare the best scheduling software for service businesses: Square Appointments, Acuity Scheduling, Setmore. Staff scheduling, recurring appointments, and payments.",
  };
}
