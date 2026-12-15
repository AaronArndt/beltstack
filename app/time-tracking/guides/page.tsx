import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GuideLastUpdated } from "@/components/guides/GuideLastUpdated";
import { TIME_TRACKING_GUIDES } from "@/lib/data/timeTrackingGuides";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";
import { BreadcrumbListJsonLd } from "@/components/BreadcrumbListJsonLd";

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-4 sm:mb-5">
      <h2 className="text-brand text-2xl font-bold sm:text-3xl">{children}</h2>
      <div className="mt-2 h-[2px] w-14 bg-terracotta" aria-hidden />
      {sub && <p className="mt-1 text-muted-foreground text-sm sm:text-base">{sub}</p>}
    </div>
  );
}

type GuideCardProps = { title: string; href: string; description: string };

function GuideCard({ title, href, description }: GuideCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-sm hover:border-stone-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
    >
      <h3 className="text-brand text-xl font-bold group-hover:text-indigo">{title}</h3>
      <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{description}</p>
      <span className="mt-4 inline-block text-sm font-semibold text-indigo group-hover:underline">
        Read guide →
      </span>
    </Link>
  );
}

export default function TimeTrackingGuidesPage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* Hero */}
        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <BreadcrumbListJsonLd items={[
              { label: "Home", href: "/" },
              { label: "Time Tracking", href: "/time-tracking" },
              { label: "Guides" },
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
                  Guides
                </li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Time Tracking Software Guides
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              Learn how time tracking software works, how to track billable hours, and how to choose the right tool for
              freelancers, agencies, and remote teams.
            </p>
            <GuideLastUpdated date="March 8, 2026" />
            <p className="mt-5 text-muted-foreground text-base leading-relaxed max-w-3xl">
              These guides help business owners and teams understand time tracking, from simple timers to tools with reporting
              and monitoring. Explore our{" "}
              <Link
                href="/time-tracking"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                time tracking hub
              </Link>
              ,{" "}
              <Link
                href="/time-tracking/best-time-tracking-software"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                best time tracking software
              </Link>
              , and{" "}
              <Link
                href="/time-tracking/compare"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                time tracking comparisons
              </Link>{" "}
              to evaluate specific tools side by side.
            </p>
          </div>
        </section>

        {/* Guides grid */}
        <section
          id="time-tracking-guides"
          className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Educational guides on how time tracking software works, how to track billable hours, and how to compare tools.">
              Time Tracking Guides
            </SectionTitle>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TIME_TRACKING_GUIDES.map((guide) => (
                <GuideCard key={guide.href} title={guide.title} href={guide.href} description={guide.description} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/time-tracking/guides"),
    title: "Time Tracking Software Guides | BeltStack",
    description:
      "Learn how time tracking software works, how to track billable hours, and how to choose the right time tracking tool for your business.",
  };
}

