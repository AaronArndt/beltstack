import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GuideLastUpdated } from "@/components/guides/GuideLastUpdated";
import { RelatedCallTrackingResources } from "@/components/guides/RelatedCallTrackingResources";
import { CALL_TRACKING_GUIDES } from "@/lib/data/callTrackingGuides";
import { getCallTrackingBestForUrl, getCallTrackingReviewUrl } from "@/lib/routes";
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

function GuideCard({ title, href, description }: { title: string; href: string; description: string }) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-sm hover:border-stone-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
    >
      <h3 className="text-brand text-xl font-bold group-hover:text-indigo">{title}</h3>
      <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{description}</p>
      <span className="mt-4 inline-block text-sm font-semibold text-indigo group-hover:underline">Read guide →</span>
    </Link>
  );
}

export default function CallTrackingGuidesPage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <BreadcrumbListJsonLd items={[
              { label: "Home", href: "/" },
              { label: "Call Tracking", href: "/call-tracking" },
              { label: "Guides" },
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
                  <Link href="/call-tracking" className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                    Call Tracking
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-gray-700 font-medium" aria-current="page">
                  Guides
                </li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Call Tracking Guides
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              Educational articles on dynamic numbers, CRM handoffs, and honest marketing attribution—before you shortlist vendors.
            </p>
            <GuideLastUpdated date="March 24, 2026" />
            <p className="mt-5 text-muted-foreground text-base leading-relaxed max-w-3xl">
              Explore{" "}
              <Link href={getCallTrackingReviewUrl("callrail")} className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                CallRail
              </Link>
              ,{" "}
              <Link href={getCallTrackingReviewUrl("whatconverts")} className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                WhatConverts
              </Link>
              , and{" "}
              <Link href={getCallTrackingReviewUrl("calltrackingmetrics")} className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                CallTrackingMetrics
              </Link>{" "}
              reviews,{" "}
              <Link href="/call-tracking/compare" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                call tracking comparisons
              </Link>
              , and our{" "}
              <Link href="/call-tracking/best-call-tracking-software" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                best call tracking software
              </Link>{" "}
              roundup. Scenario picks:{" "}
              <Link href={getCallTrackingBestForUrl("contractors")} className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                best call tracking for contractors
              </Link>
              ,{" "}
              <Link href={getCallTrackingBestForUrl("small-business")} className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                small business
              </Link>
              .               Pair with{" "}
              <Link href="/lead-generation" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                lead generation tools for contractors
              </Link>
              ,{" "}
              <Link href="/website-builders/best-for/contractors" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                website builders for contractors
              </Link>
              , and your{" "}
              <Link href="/crm" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                CRM
              </Link>{" "}
              so calls from your site and campaigns roll into one pipeline story.
            </p>
          </div>
        </section>

        <section id="call-tracking-guides-grid" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Attribution and measurement for service businesses.">Guides</SectionTitle>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CALL_TRACKING_GUIDES.map((guide) => (
                <GuideCard key={guide.href} title={guide.title} href={guide.href} description={guide.description} />
              ))}
            </div>
          </div>
        </section>

        <RelatedCallTrackingResources />
      </main>

      <Footer />
    </div>
  );
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/call-tracking/guides"),
    title: "Call Tracking Guides | BeltStack",
    description: "Guides on call tracking, dynamic number insertion, CRM attribution, and phone lead measurement for local service businesses.",
  };
}
