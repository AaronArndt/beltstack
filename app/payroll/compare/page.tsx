import Link from "next/link";
import { getPayrollCompareUrl, getPayrollComparisonBySlug, getPayrollComparisonSlugs } from "@/lib/data/payrollComparisons";
import { getLogoFromProductMap, productLogoMapFromComparisons } from "@/lib/data/productLogoMapFromComparisons";
import { Footer } from "@/components/Footer";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";
import { BreadcrumbListJsonLd } from "@/components/BreadcrumbListJsonLd";

const PRODUCT_LOGO_BY_SLUG = productLogoMapFromComparisons(getPayrollComparisonSlugs, getPayrollComparisonBySlug);

// ——— Design (match HubPageTemplate / payroll hub) ———
const POPULAR_SLUGS = [
  "gusto-vs-quickbooks-payroll",
  "gusto-vs-onpay",
  "gusto-vs-adp",
  "surepayroll-vs-adp",
  "gusto-vs-paychex",
  "quickbooks-payroll-vs-onpay",
  "adp-vs-paychex",
  "paychex-vs-onpay",
  "rippling-vs-gusto",
  "rippling-vs-quickbooks-payroll",
  "square-payroll-vs-gusto",
  "square-payroll-vs-quickbooks-payroll",
  "patriot-payroll-vs-gusto",
  "patriot-payroll-vs-onpay",
  "justworks-vs-gusto",
  "deel-vs-gusto",
  "wave-vs-gusto",
  "wave-vs-quickbooks-payroll",
] as const;

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-4 sm:mb-5">
      <h2 className="text-brand text-2xl font-bold sm:text-3xl">{children}</h2>
      <div className="mt-2 h-[2px] w-14 bg-terracotta" aria-hidden />
      {sub && <p className="mt-1 text-muted-foreground text-sm sm:text-base">{sub}</p>}
    </div>
  );
}

/** Group comparison slugs by product name (slug) for "Compare by Software" */
function groupComparisonsByProduct(slugs: string[]) {
  const byProduct: Record<string, { label: string; slugs: { slug: string; label: string }[] }> = {};
  for (const slug of slugs) {
    const data = getPayrollComparisonBySlug(slug);
    if (!data) continue;
    const a = data.productA.slug;
    const b = data.productB.slug;
    const labelA = `${data.productA.name} vs ${data.productB.name}`;
    const labelB = `${data.productB.name} vs ${data.productA.name}`;
    if (!byProduct[a]) byProduct[a] = { label: data.productA.name, slugs: [] };
    if (!byProduct[b]) byProduct[b] = { label: data.productB.name, slugs: [] };
    if (!byProduct[a].slugs.some((s) => s.slug === slug)) byProduct[a].slugs.push({ slug, label: labelA });
    if (!byProduct[b].slugs.some((s) => s.slug === slug)) byProduct[b].slugs.push({ slug, label: labelB });
  }
  const order = ["gusto", "quickbooks-payroll", "rippling", "square-payroll", "patriot-payroll", "onpay", "adp", "paychex", "justworks", "deel", "surepayroll", "wave"];
  return order.filter((key) => byProduct[key]).map((key) => ({ key, ...byProduct[key] }));
}

export default function PayrollCompareHubPage() {
  const allSlugs = getPayrollComparisonSlugs();
  const popularData = POPULAR_SLUGS.flatMap((slug) => {
    const data = getPayrollComparisonBySlug(slug);
    return data ? [{ slug, data }] : [];
  });
  const bySoftware = groupComparisonsByProduct(allSlugs);

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* ——— Hero ——— */}
        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <BreadcrumbListJsonLd items={[
              { label: "Home", href: "/" },
              { label: "Payroll", href: "/payroll" },
              { label: "Comparisons" },
            ]} />
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/payroll" className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                    Payroll
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-gray-700 font-medium" aria-current="page">
                  Comparisons
                </li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Payroll Software Comparisons
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              Compare the top payroll software platforms side-by-side—including Gusto, QuickBooks Payroll, ADP, Paychex, and OnPay. Our head-to-head comparisons break down features, pricing, pros and cons, and automation so you can choose the best payroll tool for your business.
            </p>
            <p className="mt-2 text-muted-foreground text-base leading-relaxed max-w-3xl">
              Whether you need payroll for contractors and W-2 employees, tax filing, or HR and benefits, these side-by-side reviews help you see which platform fits your size, budget, and workflow.
            </p>
          </div>
        </section>

        {/* ——— Section 1: Popular Comparisons ——— */}
        <section id="popular-comparisons" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Side-by-side features, pricing, and recommendations.">
              Popular Comparisons
            </SectionTitle>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {popularData.map(({ slug, data }) => {
                const title = `${data.productA.name} vs ${data.productB.name}`;
                const compareHref = getPayrollCompareUrl(slug);
                const summary = data.summaryParagraph.slice(0, 140).trim() + (data.summaryParagraph.length > 140 ? "…" : "");
                return (
                  <Link
                    key={slug}
                    href={compareHref}
                    className="group flex flex-col rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-sm hover:border-stone-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={data.productA.logoSrc}
                        alt=""
                        className="h-10 w-auto max-w-[80px] object-contain object-left"
                      />
                      <span className="text-muted-foreground text-lg font-medium" aria-hidden>vs</span>
                      <img
                        src={data.productB.logoSrc}
                        alt=""
                        className="h-10 w-auto max-w-[80px] object-contain object-left"
                      />
                    </div>
                    <h3 className="mt-3 text-brand text-xl font-bold group-hover:text-indigo">
                      {title}
                    </h3>
                    <p className="mt-1 text-muted-foreground text-sm leading-relaxed line-clamp-3">
                      {summary}
                    </p>
                    <span className="mt-4 inline-block text-sm font-semibold text-indigo group-hover:underline">
                      Compare →
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ——— Section 2: Compare by Software ——— */}
        <section id="compare-by-software" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Find every comparison that includes a given platform.">
              Compare by Software
            </SectionTitle>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {bySoftware.map(({ key, label, slugs }) => (
                <div
                  key={key}
                  className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={getLogoFromProductMap(PRODUCT_LOGO_BY_SLUG, key)}
                      alt=""
                      className="h-10 w-auto max-w-[80px] object-contain object-left"
                    />
                    <h3 className="text-brand text-lg font-bold">Compare {label}</h3>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {slugs.map(({ slug, label: linkLabel }) => (
                      <li key={slug}>
                        <Link
                          href={getPayrollCompareUrl(slug)}
                          className="text-sm font-medium text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
                        >
                          {linkLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ——— Section 3: How We Compare Payroll Software ——— */}
        <section id="how-we-compare" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Consistent criteria so you can compare with confidence.">
              How We Compare Payroll Software
            </SectionTitle>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-3xl">
              Our payroll comparisons use the same evaluation criteria across every head-to-head. We look at ease of use, pricing transparency, automation and tax handling, integrations with accounting and time tools, and HR and benefits depth—so you see how each platform really stacks up.
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground text-sm leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                <strong className="text-brand">Ease of use</strong> — Setup, day-to-day payroll runs, and clarity of the interface.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                <strong className="text-brand">Pricing</strong> — Published vs custom pricing, base and per-person costs, and add-ons.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                <strong className="text-brand">Automation</strong> — Tax filing, direct deposit, and recurring payroll automation.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                <strong className="text-brand">Integrations</strong> — Accounting (QuickBooks, Xero), time tracking, and other tools.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                <strong className="text-brand">HR tools</strong> — Onboarding, compliance, benefits administration, and support.
              </li>
            </ul>
            <p className="mt-5 text-muted-foreground text-sm leading-relaxed">
              For our full review process and affiliate disclosure, see our{" "}
              <Link href="/methodology" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                methodology page
              </Link>
              . For in-depth guides on pricing, 1099 contractors, and industry-specific payroll, see our{" "}
              <Link href="/payroll/guides" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                payroll guides
              </Link>.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export const metadata = {
  ...canonicalMetadata("/payroll/compare"),
  title: "Payroll Software Comparisons (2026)",
  description:
    "Compare payroll software platforms side-by-side including Gusto, QuickBooks Payroll, ADP, Paychex, and OnPay.",
};
