import Link from "next/link";
import {
  getHrCompareUrlFromSlug,
  getHrComparisonBySlug,
  getHrComparisonSlugs,
} from "@/lib/data/hrComparisons";
import { getLogoFromProductMap, productLogoMapFromComparisons } from "@/lib/data/productLogoMapFromComparisons";
import { Footer } from "@/components/Footer";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";
import { BreadcrumbListJsonLd } from "@/components/BreadcrumbListJsonLd";

const PRODUCT_LOGO_BY_SLUG = productLogoMapFromComparisons(getHrComparisonSlugs, getHrComparisonBySlug);

const POPULAR_SLUGS = [
  "gusto-vs-bamboohr",
  "bamboohr-vs-deel",
  "bamboohr-vs-adp",
  "bamboohr-vs-rippling",
  "zenefits-vs-bamboohr",
  "zenefits-vs-gusto",
  "rippling-vs-gusto",
  "gusto-vs-justworks",
  "trinet-vs-gusto",
  "deel-vs-gusto",
  "adp-vs-gusto",
  "deel-vs-rippling",
  "adp-vs-paychex",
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

function groupComparisonsByProduct(slugs: string[]) {
  const byProduct: Record<string, { label: string; slugs: { slug: string; label: string }[] }> = {};

  for (const slug of slugs) {
    const data = getHrComparisonBySlug(slug);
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

  const order = [
    "gusto",
    "bamboohr",
    "rippling",
    "deel",
    "adp-workforce-now",
    "paychex",
    "trinet",
    "justworks",
    "zenefits",
  ];
  return order.filter((key) => byProduct[key]).map((key) => ({ key, ...byProduct[key] }));
}

export default function HrCompareHubPage() {
  const allSlugs = getHrComparisonSlugs();
  const popularData = POPULAR_SLUGS.flatMap((slug) => {
    const data = getHrComparisonBySlug(slug);
    return data ? [{ slug, data }] : [];
  });
  const bySoftware = groupComparisonsByProduct(allSlugs);

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* Hero */}
        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <BreadcrumbListJsonLd items={[
              { label: "Home", href: "/" },
              { label: "HR", href: "/hr" },
              { label: "Comparisons" },
            ]} />
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
                <li>
                  <Link
                    href="/"
                    className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link
                    href="/hr"
                    className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
                  >
                    HR
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-gray-700 font-medium" aria-current="page">
                  Comparisons
                </li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Compare HR Software
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              Side-by-side comparisons of popular HR software—including Gusto, BambooHR, Rippling, Deel, ADP, Paychex, TriNet,
              Justworks, and Zenefits—for small businesses, startups, PEO shoppers, and global teams.
            </p>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-3xl">
              For rankings across the whole category, see our{" "}
              <Link
                href="/hr/best-hr-software"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                best HR software
              </Link>{" "}
              roundup. For guides on how HR tools work and how to choose, visit our{" "}
              <Link
                href="/hr/guides"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                HR guides
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Popular comparisons */}
        <section
          id="popular-comparisons"
          className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Side-by-side features, pricing, and recommendations.">
              Popular Comparisons
            </SectionTitle>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {popularData.map(({ slug, data }) => {
                const title = `${data.productA.name} vs ${data.productB.name}`;
                const compareHref = getHrCompareUrlFromSlug(slug);
                const summary =
                  data.summaryParagraph.length > 140
                    ? data.summaryParagraph.slice(0, 140).trim() + "…"
                    : data.summaryParagraph;
                return (
                  <Link
                    key={slug}
                    href={compareHref}
                    className="group flex flex-col rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-sm hover:border-stone-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={data.productA.logoSrc ?? ""}
                        alt=""
                        className="h-10 w-auto max-w-[80px] object-contain object-left"
                      />
                      <span className="text-muted-foreground text-lg font-medium" aria-hidden>
                        vs
                      </span>
                      <img
                        src={data.productB.logoSrc ?? ""}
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

        {/* Compare by software */}
        <section
          id="compare-by-software"
          className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11"
        >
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
                          href={getHrCompareUrlFromSlug(slug)}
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

        {/* How we compare section */}
        <section
          id="how-we-compare"
          className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Consistent criteria so you can compare with confidence.">
              How We Compare HR Software
            </SectionTitle>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-3xl">
              Our HR comparisons use the same evaluation criteria across every head-to-head. We look at ease of use,
              payroll and benefits integration, hiring and onboarding, compliance support, automation and
              integrations, and pricing—so you see how each platform stacks up for small businesses, startups, and
              growing teams.
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground text-sm leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                <strong className="text-brand">Ease of use</strong> — How simple each platform is to set up and
                use for admins and employees.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                <strong className="text-brand">Payroll and benefits</strong> — Whether payroll and benefits are
                built-in or integrated, and how well they work together.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                <strong className="text-brand">Hiring and onboarding</strong> — Applicant tracking, offer
                management, and onboarding workflows.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                <strong className="text-brand">Compliance support</strong> — Tax, new-hire reporting, and staying
                current with labor laws.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                <strong className="text-brand">Pricing and value</strong> — Transparency, total cost at your
                headcount, and what’s included.
              </li>
            </ul>
            <p className="mt-5 text-muted-foreground text-sm leading-relaxed">
              For our full review process and affiliate disclosure, see our{" "}
              <Link
                href="/methodology"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                methodology page
              </Link>
              . For deeper guides on HR software, see our{" "}
              <Link
                href="/hr/guides"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                HR guides
              </Link>
              .
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export const metadata = {
  ...canonicalMetadata("/hr/compare"),
  title: "HR Software Comparisons (2026) | BeltStack",
  description:
    "Compare HR software: Gusto vs BambooHR, BambooHR vs Rippling, Deel, ADP, Paychex, TriNet, Justworks, Zenefits, PEO vs software, and global vs domestic payroll.",
};
