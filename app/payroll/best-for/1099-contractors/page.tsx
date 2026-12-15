import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { NINE_CONTRACTORS_PAGE_PROPS } from "@/lib/data/payrollBestFor1099Contractors";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/1099-contractors");

export default function BestPayrollFor1099ContractorsPage() {
  return <BestForPageWithStructuredData {...NINE_CONTRACTORS_PAGE_PROPS} />;
}
