"use client";
import { BreadcrumbListJsonLd } from "@/components/BreadcrumbListJsonLd";

import Link from "next/link";
import { useState } from "react";
import { Footer } from "@/components/Footer";
import { BestOfUseCaseEditorialSection } from "@/components/best-of/BestOfUseCaseEditorialSection";
import { RoundupTopPicksSummary } from "@/components/best-of/RoundupTopPicksSummary";
import { RoundupSoftwarePicksSection } from "@/components/best-of/RoundupSoftwarePicksSection";
import { SoftwareMoreOptionCard } from "@/components/software-picks/SoftwareMoreOptionCard";
import { FaqAccordionItem } from "@/components/faq/FaqAccordionItem";
import {
  BEST_FOR_BY_TRADE,
  COMPARISON_TABLE_ROWS,
  FAQ_ITEMS,
  MORE_WEBSITE_BUILDER_OPTIONS,
  RELATED_COMPARISONS,
  TOP_PICKS,
  USE_CASE_LINKS,
} from "@/lib/data/websiteBuildersBestWebsiteBuilders";
import { resolveBestOfUseCaseEditorials } from "@/lib/bestOf/resolveBestOfUseCaseEditorials";
import { getSoftwarePickCategoryRoutes } from "@/lib/data/softwarePickCards";
import { TrustIndicatorMark } from "@/components/trust/TrustIndicatorMark";
import { trustIndicatorAffiliateButtonClass, trustIndicatorListClass } from "@/lib/design-tokens";

const websiteBuilderRoutes = getSoftwarePickCategoryRoutes("website-builders");

const btnPrimary =
  "rounded-md bg-emerald px-5 py-2.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-emerald-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2";

const linkGreen =
  "font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2 rounded";

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-4 sm:mb-5">
      <h2 className="text-brand text-2xl font-bold sm:text-3xl">{children}</h2>
      <div className="mt-2 h-[2px] w-14 bg-terracotta" aria-hidden />
      {sub && <p className="mt-1 text-muted-foreground text-sm sm:text-base">{sub}</p>}
    </div>
  );
}

export function BestWebsiteBuildersPageClient() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [affiliateOpen, setAffiliateOpen] = useState(false);
  const useCaseEditorialItems = resolveBestOfUseCaseEditorials("website builders", USE_CASE_LINKS);

  return (
    <div className="min-h-screen bg-background">
      <main>
        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <BreadcrumbListJsonLd items={[
              { label: "Home", href: "/" },
              { label: "Website Builders", href: "/website-builders" },
              { label: "Best Website Builders" },
            ]} />
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
                <li><Link href="/" className="text-gray-500 hover:text-gray-900">Home</Link></li>
                <li aria-hidden>/</li>
                <li><Link href="/website-builders" className="text-gray-500 hover:text-gray-900">Website Builders</Link></li>
                <li aria-hidden>/</li>
                <li className="text-brand font-medium" aria-current="page">Best Website Builders</li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Best Website Builders (2026)
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              The best website builder for a small business, contractor, or home services company is the one your team
              will actually update after launch—without sacrificing local SEO, fast mobile pages, or obvious quote-and-call
              paths. This guide ranks top drag-and-drop and hosted platforms for real-world service workflows, not generic
              brochure or portfolio sites.
            </p>
            <p className="mt-2 text-muted-foreground text-base leading-relaxed max-w-3xl">
              We evaluate templates, editor friction, forms and booking, reviews and trust blocks, service-area structure,
              and recurring cost (plans plus essential apps). Whether you need a simple lead-generation site or a storefront
              alongside services, the picks below pair with our in-depth reviews and{" "}
              <Link href="/website-builders/compare" className={linkGreen}>
                website builder comparisons
              </Link>{" "}
              so you can choose confidently for 2026.
            </p>
            <p className="mt-2 text-muted-foreground text-base leading-relaxed max-w-3xl">
              New to evaluation criteria? Start with the{" "}
              <Link href="/website-builders" className={linkGreen}>
                website builders hub
              </Link>{" "}
              for trade-specific entry points, or read{" "}
              <Link href="/website-builders/guides/how-to-choose-a-website-builder" className={linkGreen}>
                how to choose a website builder
              </Link>{" "}
              before you shortlist vendors.
            </p>
            <div className={`mt-4 ${trustIndicatorListClass}`}>
              <span className="flex items-center gap-2">
                <TrustIndicatorMark />
                Updated for 2026
              </span>
              <button
                type="button"
                onClick={() => setAffiliateOpen(true)}
                className={trustIndicatorAffiliateButtonClass}
              >
                <TrustIndicatorMark />
                Affiliate disclosure
              </button>
            </div>
          </div>
        </section>

        <RoundupTopPicksSummary picks={TOP_PICKS} routes={websiteBuilderRoutes} />

        <section id="best-picks" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Why each platform made the list.">Best Website Builder Picks</SectionTitle>
            <RoundupSoftwarePicksSection picks={TOP_PICKS} routes={websiteBuilderRoutes} />
          </div>
        </section>

        <section id="comparison-table" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Side-by-side at a glance.">Compare website builders</SectionTitle>
            <div className="mt-4 overflow-x-auto rounded-md border border-slate-200 bg-white shadow-sm">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead><tr className="border-b border-slate-200 bg-slate-50"><th className="px-4 py-3 font-bold text-brand">Tool</th><th className="px-4 py-3 font-bold text-brand">Best for</th><th className="px-4 py-3 font-bold text-brand">Starting price</th><th className="px-4 py-3 font-bold text-brand">Rating</th><th className="px-4 py-3 font-bold text-brand">Review</th></tr></thead>
                <tbody>
                  {COMPARISON_TABLE_ROWS.map((row) => (
                    <tr key={row.slug} className="border-b border-slate-100 last:border-0 transition-colors hover:bg-slate-50/80">
                      <td className="px-4 py-4 font-semibold text-brand">
                        <div className="flex items-center gap-2">
                          <img src={row.logoSrc} alt="" className="h-8 w-auto max-w-[80px] object-contain" />
                          {row.name}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-muted-foreground">{row.bestFor}</td>
                      <td className="px-4 py-4 text-muted-foreground">{row.startingPrice}</td>
                      <td className="px-4 py-4 font-semibold text-brand">{row.rating}</td>
                      <td className="px-4 py-4">
                        <Link href={row.reviewHref} className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                          Read review
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="more-options" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Additional website builder tools worth considering.">More website builder options</SectionTitle>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MORE_WEBSITE_BUILDER_OPTIONS.map((opt) => (
                <SoftwareMoreOptionCard
                  key={opt.slug}
                  logoSrc={opt.logoSrc}
                  name={opt.name}
                  description={opt.description}
                  reviewHref={opt.reviewHref}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="how-to-choose" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="What to look for when you compare options.">How to choose website builder software</SectionTitle>
            <div className="mt-4 space-y-4 text-muted-foreground text-sm leading-relaxed">
              <div>
                <h3 className="font-bold text-brand text-base">Lead capture and mobile conversion</h3>
                <p className="mt-1">
                  Service businesses live on calls, short forms, and booked jobs. Prioritize click-to-call, quote requests, and
                  above-the-fold trust (reviews, licenses) on small screens. If mobile edits are painful, your site will go stale.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Local SEO and service-area structure</h3>
                <p className="mt-1">
                  You need editable titles and descriptions, clean URLs, fast images, and room to grow service-area or location
                  pages. Evaluate how easily non-technical owners can add services and areas as the business expands.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Templates, editor, and maintenance ownership</h3>
                <p className="mt-1">
                  Pick a builder your team will actually update after launch. Balance template quality with editor learning curve:
                  design-forward brands may prefer polished defaults; operators may prefer speed and app breadth over pixel control.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Total cost (plan + apps + renewal)</h3>
                <p className="mt-1">
                  Model bookings, forms, marketing, and ecommerce add-ons at year two—not just promo entry pricing. Watch renewal
                  rates on budget hosts and confirm what is included before you migrate content.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Integrations and handoff to CRM</h3>
                <p className="mt-1">
                  Most service businesses pair the site with CRM and quoting. Check native integrations or Zapier-style paths so
                  leads do not die in inbox forward chains.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Ecommerce vs content-first fit</h3>
                <p className="mt-1">
                  If you sell products, memberships, or plans online, a commerce-first builder may win. If the site is mostly
                  lead-gen and trust content, avoid paying for storefront depth you will not use.
                </p>
              </div>
            </div>
          </div>
        </section>

        <BestOfUseCaseEditorialSection
          headingCategoryLabel="website builder software"
          sectionSub="Find website builders that fit your situation."
          items={useCaseEditorialItems}
        />

        <section id="by-trade" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Website builder guides by industry and trade.">Best website builders by trade</SectionTitle>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {BEST_FOR_BY_TRADE.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand transition-all hover:border-brand hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="related-comparisons" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Head-to-head comparisons to narrow your choice.">Related comparisons</SectionTitle>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-3xl">
              <Link href="/website-builders/compare" className={linkGreen}>
                View website builder comparisons
              </Link>{" "}
              to compare platforms side-by-side, or jump to a specific comparison below. For evaluation and SEO how-tos, see
              our{" "}
              <Link href="/website-builders/guides" className={linkGreen}>
                website builder guides
              </Link>.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {RELATED_COMPARISONS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand transition-all hover:border-brand hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="faqs" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Quick answers to common questions.">Best website builder FAQs</SectionTitle>
            <div className="mt-4 rounded-lg border border-stone-200 bg-white shadow-sm overflow-hidden">
              {FAQ_ITEMS.map((item, i) => (
                <FaqAccordionItem
                  key={i}
                  question={item.q}
                  answer={item.a}
                  isOpen={openFaqIndex === i}
                  onToggle={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                  isFirst={i === 0}
                  isLast={i === FAQ_ITEMS.length - 1}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {affiliateOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-brand/60"
            aria-hidden
            onClick={() => setAffiliateOpen(false)}
          />
          <div
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-stone-200 bg-white p-6 shadow-lg"
            role="dialog"
            aria-labelledby="best-website-builders-affiliate-title"
            aria-modal="true"
          >
            <h3 id="best-website-builders-affiliate-title" className="text-brand text-lg font-bold">
              Affiliate disclosure
            </h3>
            <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
              BeltStack may earn a commission when you purchase through links on our site. Affiliate relationships do not determine our ratings, rankings, or recommendations.
            </p>
            <button type="button" onClick={() => setAffiliateOpen(false)} className={`mt-4 ${btnPrimary}`}>
              Got it
            </button>
          </div>
        </>
      )}
    </div>
  );
}
