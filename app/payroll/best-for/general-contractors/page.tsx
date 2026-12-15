import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { GENERAL_CONTRACTORS_PAGE_PROPS } from "@/lib/data/payrollBestForGeneralContractors";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/general-contractors");

export default function BestPayrollForGeneralContractorsPage() {
  return <BestForPageWithStructuredData {...GENERAL_CONTRACTORS_PAGE_PROPS} />;
}
