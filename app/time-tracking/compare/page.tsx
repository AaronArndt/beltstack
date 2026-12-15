import Link from "next/link";
import {
  getTimeTrackingCompareUrlFromSlug,
  getTimeTrackingComparison,
  getTimeTrackingComparisonSlugs,
} from "@/lib/data/timeTrackingComparisons";
import { getLogoFromProductMap, productLogoMapFromComparisons } from "@/lib/data/productLogoMapFromComparisons";
import { Footer } from "@/components/Footer";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";
import { BreadcrumbListJsonLd } from "@/components/BreadcrumbListJsonLd";

const PRODUCT_LOGO_BY_SLUG = productLogoMapFromComparisons(getTimeTrackingComparisonSlugs, getTimeTrackingComparison);

const POPULAR_SLUGS = [
  "toggl-vs-harvest",
  "clockify-vs-toggl",
  "hubstaff-vs-time-doctor",
  "harvest-vs-clockify",
  "everhour-vs-harvest",
  "timely-vs-toggl",
  "toggl-vs-hubstaff",
  "everhour-vs-toggl",
  "timely-vs-harvest",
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
    const data = getTimeTrackingComparison(slug);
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
  const order = ["toggl", "harvest", "clockify", "hubstaff", "time-doctor", "everhour", "timely"];
  return order.filter((key) => byProduct[key]).map((key) => ({ key, ...byProduct[key] }));
}

export default function TimeTrackingCompareHubPage() {
  const allSlugs = getTimeTrackingComparisonSlugs();
  const popularData = POPULAR_SLUGS.flatMap((slug) => {
    const data = getTimeTrackingComparison(slug);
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
              { label: "Time Tracking", href: "/time-tracking" },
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
                    href="/time-tracking"
                    className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
                  >
                    Time Tracking
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-gray-700 font-medium" aria-current="page">
                  Comparisons
                </li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Time Tracking Software Comparisons
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              Compare the top time tracking tools side-by-side—including Toggl Track, Harvest, Clockify, Hubstaff, Time Doctor,
              Everhour, and Timely. Our head-to-head comparisons break down features, pricing, monitoring, and integrations so
              you can choose the best fit for your team.
            </p>
            <p className="mt-2 text-muted-foreground text-base leading-relaxed max-w-3xl">
              Whether you&apos;re tracking billable client work, payroll hours, or productivity, these matchups help you see how
              each platform handles rates, reporting, monitoring, and exports to your invoicing and accounting stack.
            </p>
            <p className="mt-2 text-muted-foreground text-base leading-relaxed max-w-3xl">
              We evaluate tools the same way we do in our{" "}
              <Link
                href="/time-tracking/best-time-tracking-software"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                best time tracking software roundup
              </Link>{" "}
              and individual reviews: real-world workflows, pricing at your headcount, and how data flows into billing and
              payroll—so you can match software to your team&apos;s culture and compliance needs, not just feature lists.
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
                const compareHref = getTimeTrackingCompareUrlFromSlug(slug);
                const summary = data.summaryParagraph.slice(0, 140).trim() + (data.summaryParagraph.length > 140 ? "…" : "");
                return (
                  <Link
                    key={slug}
                    href={compareHref}
                    className="group flex flex-col rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-sm hover:border-stone-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
                  >
                    <div className="flex items-center gap-3">
                      {data.productA.logoSrc && (
                        <img
                          src={data.productA.logoSrc}
                          alt=""
                          className="h-10 w-auto max-w-[80px] object-contain object-left"
                        />
                      )}
                      <span className="text-muted-foreground text-lg font-medium" aria-hidden>
                        vs
                      </span>
                      {data.productB.logoSrc && (
                        <img
                          src={data.productB.logoSrc}
                          alt=""
                          className="h-10 w-auto max-w-[80px] object-contain object-left"
                        />
                      )}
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
                          href={getTimeTrackingCompareUrlFromSlug(slug)}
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

        {/* ——— Section 3: How We Compare Time Tracking Software ——— */}
        <section id="how-we-compare" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Consistent criteria so you can compare with confidence.">
              How We Compare Time Tracking Software
            </SectionTitle>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-3xl">
              Our time tracking comparisons use the same evaluation criteria across every head-to-head. We look at ease of use,
              billable and non-billable tracking, integrations with invoicing, accounting, and payroll, monitoring and
              reporting depth, pricing, and team limits—so you see how each platform really stacks up.
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground text-sm leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>
                  •
                </span>
                <strong className="text-brand">Ease of use</strong> — How easy it is for individuals and teams to start
                timers, edit entries, and adopt the tool.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>
                  •
                </span>
                <strong className="text-brand">Billable vs non-billable tracking</strong> — Support for billable tags,
                rates, and reporting on billable vs internal time.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>
                  •
                </span>
                <strong className="text-brand">Integrations</strong> — Exports and connections to invoicing, accounting,
                and payroll so hours flow into invoices and pay runs.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>
                  •
                </span>
                <strong className="text-brand">Monitoring and reporting depth</strong> — From simple timesheets and
                reports to screenshots, GPS, and activity scores for remote teams.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>
                  •
                </span>
                <strong className="text-brand">Pricing and team limits</strong> — Free tiers, per-user pricing, feature
                tiers, and how costs scale with your headcount.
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
              . For in-depth guides on how time tracking software works and how to track billable hours, see our{" "}
              <Link
                href="/time-tracking/guides"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                time tracking guides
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

export function generateMetadata() {
  return {
    ...canonicalMetadata("/time-tracking/compare"),
    title: "Time Tracking Software Comparisons | BeltStack",
    description:
      "Compare time tracking tools side by side: Toggl vs Harvest, Clockify vs Toggl, Hubstaff vs Time Doctor, monitoring vs lightweight trackers, and AI timesheets vs invoicing-first apps.",
  };
}

