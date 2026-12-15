import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { PLUMBING_PAGE_PROPS } from "@/lib/data/payrollBestForPlumbing";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/plumbing");

export default function BestPayrollForPlumbingPage() {
  return <BestForPageWithStructuredData {...PLUMBING_PAGE_PROPS} />;
}
