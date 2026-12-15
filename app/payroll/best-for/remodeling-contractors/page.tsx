import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { REMODELING_CONTRACTORS_PAGE_PROPS } from "@/lib/data/payrollBestForRemodelingContractors";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/remodeling-contractors");

export default function BestPayrollForRemodelingContractorsPage() {
  return <BestForPageWithStructuredData {...REMODELING_CONTRACTORS_PAGE_PROPS} />;
}
