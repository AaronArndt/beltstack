import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { RESTAURANTS_PAGE_PROPS } from "@/lib/data/payrollBestForRestaurants";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/restaurants");

export default function BestPayrollForRestaurantsPage() {
  return <BestForPageWithStructuredData {...RESTAURANTS_PAGE_PROPS} />;
}
