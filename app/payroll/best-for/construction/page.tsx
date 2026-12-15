import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { CONSTRUCTION_PAGE_PROPS } from "@/lib/data/payrollBestForConstruction";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/construction");

export default function BestPayrollForConstructionPage() {
  return <BestForPageWithStructuredData {...CONSTRUCTION_PAGE_PROPS} />;
}
