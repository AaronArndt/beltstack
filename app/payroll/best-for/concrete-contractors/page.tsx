import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { CONCRETE_CONTRACTORS_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/concrete-contractors");

export default function BestPayrollForConcreteContractorsPage() {
  return <BestForPageWithStructuredData {...CONCRETE_CONTRACTORS_PAGE_PROPS} />;
}
