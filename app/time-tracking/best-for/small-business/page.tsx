import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { SMALL_BUSINESS_PAGE_PROPS } from "@/lib/data/timeTrackingBestForSmallBusiness";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestTimeTrackingForSmallBusinessPage() {
  return <BestForPageWithStructuredData {...SMALL_BUSINESS_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/time-tracking/best-for/small-business"),
    title: buildBestForMetaTitle("Best Time Tracking Software for Small Businesses (2026)"),
    description:
      "Compare the best time tracking software for small businesses: Clockify, Toggl Track, Harvest. Simple setup, clear pricing, and useful reporting.",
  };
}

