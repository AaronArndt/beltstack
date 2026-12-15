import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { TREE_SERVICE_PAGE_PROPS } from "@/lib/data/payrollBestForTreeService";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/tree-service");

export default function BestPayrollForTreeServicePage() {
  return <BestForPageWithStructuredData {...TREE_SERVICE_PAGE_PROPS} />;
}
