"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { RatingInfoTooltip } from "@/components/RatingInfoTooltip";
import { Footer } from "@/components/Footer";
import { ReviewSectionNav } from "@/components/ReviewSectionNav";
import { FaqAccordionItem } from "@/components/faq/FaqAccordionItem";
import { sectionRuleAccent, vendorCtaButtonClass } from "@/lib/design-tokens";
import { AFFILIATE_DISCLOSURE, formatEditorialDate, isFullIsoDate, vendorCtaRel } from "@/lib/editorial";
import { softwareApplicationJsonLd } from "@/lib/editorial/softwareApplicationSchema";
import { structuredOfferFromStartingPrice } from "@/lib/editorial/structuredOffer";
import { absoluteCanonicalUrl, SEO_YEAR } from "@/lib/seo/siteMetadata";
import { SITE_URL } from "@/lib/site";

const btnPrimary =
  `rounded-md px-5 py-2.5 shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2 ${vendorCtaButtonClass}`;
const btnSecondary =
  "rounded-md border border-emerald bg-white px-5 py-2.5 text-base font-bold text-emerald transition-colors hover:bg-sage-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2";

function shouldRenderMethodology(
  methodology: ReviewTemplateProps["methodology"]
): methodology is NonNullable<ReviewTemplateProps["methodology"]> {
  return methodology != null;
}

type ReviewNavLink = { label: string; href: string };

const editorialLinkClass =
  "font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2 rounded";
const secondaryNavLinkClass =
  "text-brand hover:text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded";

const SCENARIO_PREVIEW_LIMIT = 6;
const GLANCE_HIGHLIGHT_CAP = 5;
/** Room for the Read more control before it is mounted, so the list does not jump. */
const GLANCE_TOGGLE_RESERVE = 32;
const GLANCE_VIEWPORT_GAP = 24;

function stackedHighlightHeight(items: HTMLElement[], count: number): number {
  if (count <= 0 || items.length === 0) return 0;
  const last = items[Math.min(count, items.length) - 1];
  return last.getBoundingClientRect().bottom - items[0].getBoundingClientRect().top;
}

function highlightsThatFit(items: HTMLElement[], room: number): number {
  let count = 0;
  for (let i = 1; i <= items.length; i++) {
    if (stackedHighlightHeight(items, i) > room + 1) break;
    count = i;
  }
  return count;
}

type GlanceLayout = {
  maxHeight: number | null;
  needsToggle: boolean;
  scrollable: boolean;
  collapsedCount: number;
};

function ReviewAtAGlance({
  toolName,
  logoSrc,
  rating,
  bestFor,
  startingPrice,
  pros,
  visitUrl,
  stickyTop,
}: {
  toolName: string;
  logoSrc?: string;
  rating: string;
  bestFor: string;
  startingPrice: string;
  pros: string[];
  visitUrl?: string;
  stickyTop: number;
}) {
  const highlights = pros.slice(0, GLANCE_HIGHLIGHT_CAP);
  const listId = useId();
  const asideRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [scrolledToEnd, setScrolledToEnd] = useState(true);
  const [layout, setLayout] = useState<GlanceLayout>({
    maxHeight: null,
    needsToggle: false,
    scrollable: false,
    collapsedCount: GLANCE_HIGHLIGHT_CAP,
  });

  useLayoutEffect(() => {
    const aside = asideRef.current;
    const card = cardRef.current;
    const list = listRef.current;
    if (!aside || !card || !list) return;

    const measure = () => {
      if (aside.getBoundingClientRect().width === 0) return;

      const listTopWithin = list.getBoundingClientRect().top - aside.getBoundingClientRect().top;
      const footerHeight = footerRef.current?.getBoundingClientRect().height ?? 0;
      const cardStyle = window.getComputedStyle(card);
      const cardPadBottom = parseFloat(cardStyle.paddingBottom) || 0;
      const cardBorderBottom = parseFloat(cardStyle.borderBottomWidth) || 0;
      let room =
        window.innerHeight -
        stickyTop -
        GLANCE_VIEWPORT_GAP -
        listTopWithin -
        footerHeight -
        cardPadBottom -
        cardBorderBottom;

      const items = Array.from(list.children) as HTMLElement[];
      const fullHeight = stackedHighlightHeight(items, items.length);
      const toggleShown = toggleRef.current != null;
      const fits = fullHeight <= room + 1;

      if (!fits && !toggleShown && items.length > 1) room -= GLANCE_TOGGLE_RESERVE;
      if (fits && toggleShown && toggleRef.current) {
        room += toggleRef.current.offsetHeight + 12;
      }

      const roomForList = Math.max(0, Math.floor(room));
      const fitCount = highlightsThatFit(items, roomForList);
      const overflows = fitCount < items.length;
      const nextNeedsToggle = overflows && items.length > 1;
      const collapsedCount = overflows ? Math.max(1, fitCount) : items.length;
      const collapsedHeight = stackedHighlightHeight(items, collapsedCount);
      const maxHeight = !overflows
        ? null
        : !expanded
          ? Math.ceil(Math.min(collapsedHeight, roomForList))
          : roomForList;
      const scrollable =
        maxHeight != null &&
        (expanded || collapsedHeight > roomForList + 1) &&
        fullHeight > maxHeight + 1;

      setLayout((prev) =>
        prev.maxHeight === maxHeight &&
        prev.needsToggle === nextNeedsToggle &&
        prev.scrollable === scrollable &&
        prev.collapsedCount === collapsedCount
          ? prev
          : { maxHeight, needsToggle: nextNeedsToggle, scrollable, collapsedCount }
      );
      if (!nextNeedsToggle && expanded) setExpanded(false);

      const el = listRef.current;
      if (el) {
        setScrolledToEnd(!scrollable || el.scrollTop + el.clientHeight >= el.scrollHeight - 2);
      }
    };

    let cancelled = false;
    const safeMeasure = () => {
      if (!cancelled) measure();
    };

    safeMeasure();
    const observer = new ResizeObserver(safeMeasure);
    observer.observe(card);
    if (footerRef.current) observer.observe(footerRef.current);
    window.addEventListener("resize", safeMeasure);
    void document.fonts?.ready.then(safeMeasure);

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("resize", safeMeasure);
    };
  }, [bestFor, expanded, highlights.length, rating, startingPrice, stickyTop, toolName]);

  const showToggle = layout.needsToggle;
  const collapsed = showToggle && !expanded;

  return (
    <aside
      ref={asideRef}
      className="hidden lg:block lg:sticky lg:col-span-4 lg:w-full lg:self-start lg:pt-8"
      aria-label="At a glance"
      style={{ top: stickyTop }}
    >
      <div
        ref={cardRef}
        className="rounded-lg border border-neutral-200/60 bg-white p-5 shadow-[0_1px_3px_0_rgba(0,0,0,0.06)]"
      >
        <p className="mb-4 text-xs uppercase tracking-wide text-neutral-500">At a glance</p>
        <div className="space-y-4">
          <div className="flex flex-col gap-2">
            {logoSrc != null && logoSrc !== "" && (
              <img src={logoSrc} alt="" className="h-12 w-auto max-w-[140px] object-contain object-left" />
            )}
            <h2 className="text-lg font-semibold leading-tight text-brand">{toolName}</h2>
          </div>
          <div className="flex items-baseline gap-1">
            <div>
              <p className="text-2xl font-semibold leading-none text-brand">{rating}</p>
              <p className="mt-0.5 text-xs text-neutral-500">BeltStack rating</p>
            </div>
            <RatingInfoTooltip align="right" />
          </div>
          <p className="text-sm leading-relaxed text-neutral-700">{bestFor}</p>
          <div>
            <p className="text-xs text-neutral-500">Starting price</p>
            <p className="text-sm font-semibold text-brand">{startingPrice}</p>
          </div>
        </div>

        {highlights.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-xs text-neutral-500" id={`${listId}-label`}>
              Key highlights
            </p>
            <div className="relative">
              <ul
                ref={listRef}
                id={listId}
                aria-labelledby={`${listId}-label`}
                className={`space-y-1.5 text-sm leading-relaxed text-neutral-700 ${
                  layout.scrollable
                    ? "overflow-y-auto overscroll-y-contain pr-1"
                    : layout.maxHeight != null
                      ? "overflow-hidden"
                      : ""
                }`}
                style={layout.maxHeight != null ? { maxHeight: layout.maxHeight } : undefined}
                tabIndex={layout.scrollable ? 0 : undefined}
                onScroll={(event) => {
                  const el = event.currentTarget;
                  setScrolledToEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 2);
                }}
              >
                {highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2"
                    aria-hidden={collapsed && i >= layout.collapsedCount ? true : undefined}
                  >
                    <span className="mt-0.5 shrink-0 text-indigo" aria-hidden>
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              {layout.scrollable && !scrolledToEnd && (
                <span
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-white to-transparent"
                  aria-hidden
                />
              )}
            </div>
          </div>
        )}

        {(showToggle || (visitUrl != null && visitUrl !== "")) && (
          <div ref={footerRef} className="space-y-3 pt-4">
            {showToggle && (
              <button
                ref={toggleRef}
                type="button"
                className="inline-flex items-center gap-1 rounded text-sm font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
                aria-expanded={expanded}
                aria-controls={listId}
                onClick={() => {
                  setExpanded((open) => {
                    if (open && listRef.current) listRef.current.scrollTop = 0;
                    return !open;
                  });
                  setScrolledToEnd(false);
                }}
              >
                {expanded ? "Show less" : "Read more"}
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden
                  className={`h-3.5 w-3.5 shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                >
                  <path d="M5 7.5 10 12.5 15 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            )}
            {visitUrl != null && visitUrl !== "" && (
              <a
                href={visitUrl}
                target="_blank"
                rel={vendorCtaRel(visitUrl)}
                className={`block w-full py-2 text-center text-sm ${btnPrimary}`}
              >
                Visit {toolName}
              </a>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}

function uniqueNavLinks(links: ReviewNavLink[]): ReviewNavLink[] {
  const seen = new Set<string>();
  const out: ReviewNavLink[] = [];
  for (const link of links) {
    if (link.href === "" || seen.has(link.href)) continue;
    seen.add(link.href);
    out.push(link);
  }
  return out;
}

function isCategoryLocalHref(href: string, categoryHref: string): boolean {
  return href === categoryHref || href.startsWith(`${categoryHref}/`);
}

function categoryBestForHubHref(categoryHref: string): string {
  return `${categoryHref}/best-for`;
}

function isBestForHubHref(href: string, categoryHref: string): boolean {
  return href === categoryBestForHubHref(categoryHref) || href === `${categoryHref}/best-for/`;
}

export type ReviewFaqItem = { q: string; a: string };
export type ReviewAlternative = { name: string; href: string; description?: string; logoSrc?: string };

export type RatingBreakdownItem = {
  category: string;
  score: string;
  explanation: string;
};

export type KeyFeatureItem = {
  name: string;
  description: string;
};

export type ReviewTemplateProps = {
  toolName: string;
  category: string;
  categoryHref: string;
  rating: string;
  startingPrice: string;
  bestFor: string;
  visitUrl?: string;
  logoSrc?: string;
  /** Optional: e.g. "W-2, 1099, Multi-state" for key stats row */
  payrollTypes?: string;
  /** Optional disclosure line below hero CTA */
  disclosureLine?: string;
  /** ISO date of last editorial review. Omit unless a human actually reviewed the page. */
  lastReviewed?: string;
  /** Single paragraph (legacy) or use quickVerdictParagraphs for editorial */
  quickVerdict: string;
  /** Multi-paragraph quick verdict for editorial layout; overrides quickVerdict when set */
  quickVerdictParagraphs?: Array<
    | string
    | { before: string; href: string; label: string; after: string }
  >;
  /** Category scores with explanations (Features, Pricing, Ease of Use, Support, Integrations) */
  ratingBreakdown?: RatingBreakdownItem[];
  pros: string[];
  cons: string[];
  /** Editorial: who this software is best for */
  bestForEditorial?: string;
  /** Editorial: who should avoid it */
  whoShouldAvoid?: string;
  pricingSummary: string;
  /** Optional: pricing tiers / structure description */
  pricingTiers?: string;
  /** Optional: cost vs competitors context */
  costVsCompetitors?: string;
  /** Legacy: list of feature names. Use keyFeatures for name + description. */
  features: string[];
  /** Editorial: feature name + short explanation */
  keyFeatures?: KeyFeatureItem[];
  integrations: string[];
  /** Optional: why integrations matter for contractors */
  integrationsIntro?: string;
  /** Optional: how contractors use this software (workflows) */
  contractorUse?: string[];
  alternatives: ReviewAlternative[];
  faqs: ReviewFaqItem[];
  methodology?: {
    title: string;
    sub: string;
    introParagraph?: string;
    bullets: string[];
  };
  /** Optional: "Compare with other payroll software" — links to comparison pages */
  compareLinks?: { label: string; href: string }[];
  /** Optional: section title override (e.g. "Compare with other accounting software") */
  compareSectionTitle?: string;
  /** Optional: link to main best payroll roundup */
  bestPayrollSoftwareHref?: string;
  /** Optional: link to compare hub (e.g. /payroll/compare) */
  compareHubHref?: string;
  /** Optional: link label for compare hub (e.g. "Compare accounting software") */
  compareHubLabel?: string;
  /** Optional: link label for best roundup (e.g. "Best accounting software (2026) — full roundup") */
  bestRoundupLabel?: string;
  /** Optional: "Best payroll software for different use cases" — links to best-for pages */
  useCaseLinks?: { label: string; href: string }[];
  /** Optional: section title override (e.g. "Best accounting software for different use cases") */
  bestForSectionTitle?: string;
  /** Optional: section sub override (e.g. "Find accounting software by scenario.") */
  bestForSectionSub?: string;
  /** Optional: "Popular industries" — 6 trade links (construction, electricians, etc.) */
  popularIndustryLinks?: { label: string; href: string }[];
  /** Optional: section title override for industry links */
  industrySectionTitle?: string;
  /** Optional: section sub override for industry links */
  industrySectionSub?: string;
  scenarioLinks?: { label: string; href: string }[];
  /** Optional: link to guides hub (e.g. /accounting/guides) for "Best for use cases" section */
  guideHubHref?: string;
  /** Optional: label for guide hub link (e.g. "Accounting guides") */
  guideHubLabel?: string;
  /** Optional: cross-cluster or related reading links (e.g. payroll from accounting review) */
  relatedReading?: { label: string; href: string }[];
  /** Optional: link to alternatives page (e.g. /payroll/alternatives/gusto) */
  alternativesPageHref?: string;
  /** Optional: label for alternatives link (e.g. "Best Gusto alternatives") */
  alternativesPageLabel?: string;
  tradeLinks?: { label: string; href: string }[];
};

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <header className="mb-5 mt-0">
      <h2 className="text-brand text-2xl font-bold leading-tight sm:text-3xl">{children}</h2>
      <div className={sectionRuleAccent} aria-hidden />
      {sub && <p className="mt-1.5 text-neutral-500 text-sm sm:text-base leading-relaxed">{sub}</p>}
    </header>
  );
}

const SECTION_NAV_ITEMS = [
  { label: "Quick verdict", href: "#quick-verdict" },
  { label: "Rating breakdown", href: "#rating-breakdown" },
  { label: "Pros & cons", href: "#pros-cons" },
  { label: "Best for", href: "#best-for" },
  { label: "Pricing", href: "#pricing" },
  { label: "Key features", href: "#key-features" },
  { label: "Integrations", href: "#integrations" },
  { label: "Contractor use", href: "#contractor-use" },
  { label: "Alternatives", href: "#alternatives" },
  { label: "FAQs", href: "#faqs" },
];

function getSectionNavItems(
  showRatingBreakdown: boolean,
  showContractorUse: boolean,
  showComparisons: boolean,
  showNextSteps: boolean,
  showMethodology: boolean
) {
  const items = SECTION_NAV_ITEMS.filter((item) => {
    if (item.href === "#rating-breakdown") return showRatingBreakdown;
    if (item.href === "#contractor-use") return showContractorUse;
    return true;
  });
  const extras: { label: string; href: string }[] = [];
  if (showComparisons) extras.push({ label: "Comparisons", href: "#compare-with-others" });
  if (showNextSteps) extras.push({ label: "Next steps", href: "#next-steps" });
  const faqsIdx = items.findIndex((item) => item.href === "#faqs");
  if (faqsIdx >= 0) items.splice(faqsIdx, 0, ...extras);
  else items.push(...extras);
  if (showMethodology) {
    items.push({ label: "Methodology", href: "#methodology" });
  }
  return items;
}

/** Visible BeltStack score only. No fallback when the label is not a 1–5 rating. */
function editorialRatingValue(rating: string): number | null {
  const trimmed = rating.trim();
  if (!/^\d+(?:\.\d+)?$/.test(trimmed)) return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < 1 || value > 5) return null;
  return value;
}

function ReviewJsonLd({
  toolName,
  category,
  categoryHref,
  rating,
  startingPrice,
  bestFor,
  lastReviewed,
}: {
  toolName: string;
  category: string;
  categoryHref: string;
  rating: string;
  startingPrice: string;
  bestFor: string;
  lastReviewed?: string;
}) {
  const pathname = usePathname() || categoryHref;
  const pageUrl = absoluteCanonicalUrl(pathname);
  const softwareId = `${pageUrl}#software`;
  const offer = structuredOfferFromStartingPrice(startingPrice);
  const software = softwareApplicationJsonLd({
    id: softwareId,
    name: toolName,
    url: pageUrl,
    description: bestFor.trim() || undefined,
    offers: offer ?? undefined,
  });
  delete software["@context"];
  const reviewId = `${pageUrl}#review`;
  software.review = { "@id": reviewId };
  const ratingValue = editorialRatingValue(rating);
  const review: Record<string, unknown> = {
    "@type": "Review",
    "@id": reviewId,
    url: pageUrl,
    author: { "@type": "Organization", name: "BeltStack", url: SITE_URL },
    reviewBody: `${toolName} ${category} software review.`,
  };
  if (ratingValue != null) {
    review.reviewRating = {
      "@type": "Rating",
      ratingValue,
      bestRating: 5,
      worstRating: 1,
    };
  }
  if (lastReviewed && isFullIsoDate(lastReviewed)) review.dateModified = lastReviewed;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [software, review],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}

export function ReviewTemplate({
  toolName,
  category,
  categoryHref,
  rating,
  startingPrice,
  bestFor,
  visitUrl,
  logoSrc,
  payrollTypes,
  disclosureLine,
  quickVerdict,
  quickVerdictParagraphs,
  ratingBreakdown,
  pros,
  cons,
  bestForEditorial,
  whoShouldAvoid,
  pricingSummary,
  pricingTiers,
  costVsCompetitors,
  features,
  keyFeatures,
  integrations,
  integrationsIntro,
  contractorUse,
  alternatives,
  faqs,
  methodology,
  compareLinks,
  compareSectionTitle,
  bestPayrollSoftwareHref,
  compareHubHref,
  compareHubLabel,
  bestRoundupLabel,
  popularIndustryLinks,
  scenarioLinks,
  guideHubHref,
  guideHubLabel,
  relatedReading,
  alternativesPageHref,
  alternativesPageLabel,
  lastReviewed,
}: ReviewTemplateProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const verdictParagraphs = quickVerdictParagraphs ?? [quickVerdict];
  const featureList = keyFeatures ?? features.map((name) => ({ name, description: "" }));
  const showContractorUse = contractorUse && contractorUse.length > 0;
  const showRatingBreakdown = ratingBreakdown && ratingBreakdown.length > 0;
  const showMethodology = shouldRenderMethodology(methodology);
  const extraDisclosure =
    disclosureLine != null &&
    disclosureLine !== "" &&
    disclosureLine.trim() !== AFFILIATE_DISCLOSURE
      ? disclosureLine
      : null;

  const compareTitle = compareSectionTitle ?? `Compare with other ${category} software`;
  const hubCompareLabel = compareHubLabel ?? `Compare ${category} software`;
  const roundupLabel = bestRoundupLabel ?? `Best ${category} software — full roundup`;

  const showComparisons = compareLinks != null && compareLinks.length > 0;
  const hasAlternativesPage = alternativesPageHref != null && alternativesPageLabel != null;
  const hasRoundup = bestPayrollSoftwareHref != null && bestPayrollSoftwareHref !== "";
  const hasCompareHub = compareHubHref != null && compareHubHref !== "";
  const showNextSteps = hasCompareHub || hasAlternativesPage || hasRoundup;

  const categoryScenarioPool = uniqueNavLinks([
    ...(scenarioLinks ?? []),
    ...(popularIndustryLinks ?? []).filter((link) => isCategoryLocalHref(link.href, categoryHref)),
  ]);
  const bestForHubHref = categoryBestForHubHref(categoryHref);
  const scenarioPreview = categoryScenarioPool.filter((link) => !isBestForHubHref(link.href, categoryHref));
  const visibleScenarios = scenarioPreview.slice(0, SCENARIO_PREVIEW_LIMIT);
  const showUseCaseBrowse = visibleScenarios.length > 0;
  const existingHubInData = categoryScenarioPool.find((link) => isBestForHubHref(link.href, categoryHref));
  const useCaseViewAllHref = existingHubInData?.href ?? bestForHubHref;
  const useCaseViewAllLabel = existingHubInData?.label ?? `View all ${category} scenarios`;

  const surfacedHrefs = new Set(
    [
      bestPayrollSoftwareHref,
      compareHubHref,
      guideHubHref,
      alternativesPageHref,
      categoryHref,
      bestForHubHref,
      ...categoryScenarioPool.map((l) => l.href),
    ].filter((href): href is string => href != null && href !== "")
  );
  const leftoverRelated = uniqueNavLinks([
    ...(relatedReading ?? []),
    ...(popularIndustryLinks ?? []).filter((link) => !isCategoryLocalHref(link.href, categoryHref)),
  ]).filter((link) => !surfacedHrefs.has(link.href));
  const showGuides = guideHubHref != null && guideHubLabel != null;
  const showRelatedReading = leftoverRelated.length > 0 || showGuides;

  const sectionNavItems = getSectionNavItems(
    !!showRatingBreakdown,
    !!showContractorUse,
    showComparisons,
    showNextSteps,
    showMethodology
  );

  // Sticky offsets: align with site navbar and add gap below "On this page" bar
  const STICKY_NAV_OFFSET = 72;
  const ON_THIS_PAGE_BAR_HEIGHT = 48;
  const SIDEBAR_GAP = 20;
  const SIDEBAR_STICKY_TOP = STICKY_NAV_OFFSET + ON_THIS_PAGE_BAR_HEIGHT + SIDEBAR_GAP;

  return (
    <div className="min-h-screen bg-white">
      <ReviewJsonLd
        toolName={toolName}
        category={category}
        categoryHref={categoryHref}
        rating={rating}
        startingPrice={startingPrice}
        bestFor={bestFor}
        lastReviewed={lastReviewed}
      />
      <main>
        {/* ——— Hero (centered in max-w-6xl) ——— */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <section id="overview" className="scroll-mt-section border-b border-neutral-200/60">
          <div className="pt-8 pb-6 sm:pt-10 sm:pb-8 lg:pt-12 lg:pb-8">
            <div className="max-w-[720px]">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: category, href: categoryHref },
                { label: toolName },
              ]}
              className="mb-4"
            />
            {logoSrc != null && (
              <img
                src={logoSrc}
                alt=""
                className="h-16 w-auto max-w-[160px] object-contain object-left mb-4"
              />
            )}
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {toolName} Review ({SEO_YEAR})
            </h1>
            {/* Key stats row */}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5 align-baseline">
                <span className="text-brand font-bold">{rating}</span>
                <span>BeltStack rating</span>
                <RatingInfoTooltip />
              </span>
              <span>
                <span className="font-semibold text-brand">Best for:</span> {bestFor}
              </span>
              <span>
                <span className="font-semibold text-brand">Starting price:</span> {startingPrice}
              </span>
              {payrollTypes != null && payrollTypes !== "" && (
                <span>
                  <span className="font-semibold text-brand">Payroll types:</span> {payrollTypes}
                </span>
              )}
            </div>
            {visitUrl != null && visitUrl !== "" && (
              <div className="mt-6">
                <a
                  href={visitUrl}
                  target="_blank"
                  rel={vendorCtaRel(visitUrl)}
                  className={btnPrimary}
                >
                  Visit {toolName}
                </a>
              </div>
            )}
            <p className="mt-3 max-w-[720px] text-xs leading-relaxed text-muted-foreground">
              {AFFILIATE_DISCLOSURE}
            </p>
            {extraDisclosure != null && (
              <p className="mt-1.5 max-w-[720px] text-xs leading-relaxed text-muted-foreground">{extraDisclosure}</p>
            )}
            {lastReviewed != null && lastReviewed !== "" && (
              <p className="mt-1.5 max-w-[720px] text-xs leading-relaxed text-muted-foreground">
                Last reviewed {formatEditorialDate(lastReviewed)}
              </p>
            )}
            </div>
          </div>
        </section>
        </div>

        {/* ——— Sticky “On this page” bar: full-bleed border-y, links centered in max-w-6xl ——— */}
        <ReviewSectionNav items={sectionNavItems} stickyTop={STICKY_NAV_OFFSET} />

        {/* ——— Body (centered in max-w-6xl) ——— */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-8 lg:pb-16">
            {/* ——— Main content: col-span-8 ——— */}
            <article className="min-w-0 lg:col-span-8">
              <div className="max-w-[720px]">
              {/* 1. Quick Verdict — no divider above (first section) */}
              <section id="quick-verdict" className="scroll-mt-section pt-12 pb-12">
                <SectionTitle sub="Our take in a nutshell.">Quick verdict</SectionTitle>
                <div className="rounded-lg border border-stone-200/80 bg-white p-6 sm:p-8">
                  <div className="space-y-5 text-[15px] leading-relaxed text-neutral-700">
                    {verdictParagraphs.map((p, i) => (
                      <p key={i}>
                        {typeof p === "string" ? (
                          p
                        ) : (
                          <>
                            {p.before}{" "}
                            <a
                              href={p.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2 rounded"
                            >
                              {p.label}
                            </a>
                            {p.after}
                          </>
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              </section>

              {/* 2. Rating Breakdown */}
              {showRatingBreakdown && (
                <section id="rating-breakdown" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                  <SectionTitle sub="How we scored this product.">Rating breakdown</SectionTitle>
                  <ul className="space-y-5">
                    {ratingBreakdown!.map((item, i) => (
                      <li key={i} className="flex flex-col gap-1.5">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="text-brand font-semibold">{item.category}</h3>
                          <span className="text-indigo font-bold shrink-0">{item.score}</span>
                        </div>
                        <p className="text-neutral-700 text-sm leading-relaxed">{item.explanation}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 3. Pros and Cons */}
              <section id="pros-cons" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                <SectionTitle sub="What we liked and what to watch for.">Pros and cons</SectionTitle>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-lg border border-stone-200/80 bg-white p-6">
                    <h3 className="text-brand text-lg font-semibold">Pros</h3>
                    <ul className="mt-3 space-y-2 text-sm text-neutral-700 leading-relaxed">
                      {pros.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-indigo shrink-0 mt-0.5" aria-hidden>✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-stone-200/80 bg-white p-6">
                    <h3 className="text-brand text-lg font-semibold">Cons</h3>
                    <ul className="mt-3 space-y-2 text-sm text-neutral-700 leading-relaxed">
                      {cons.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-brand shrink-0 mt-0.5" aria-hidden>•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* 4. Who This Software Is Best For */}
              <section id="best-for" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                <SectionTitle sub="Ideal users and use cases.">Who this software is best for</SectionTitle>
                <div className="space-y-5 text-[15px] leading-relaxed text-neutral-700">
                  <p>{bestForEditorial ?? bestFor}</p>
                  {whoShouldAvoid != null && whoShouldAvoid !== "" && (
                    <div className="pt-5 mt-5 border-t border-neutral-200/60">
                      <h3 className="text-brand font-semibold mb-2">Who should avoid it</h3>
                      <p className="leading-relaxed">{whoShouldAvoid}</p>
                    </div>
                  )}
                </div>
              </section>

              {/* 5. Pricing Overview */}
              <section id="pricing" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                <SectionTitle sub="What to expect to pay.">Pricing overview</SectionTitle>
                <div className="space-y-5 text-[15px] leading-relaxed text-neutral-700">
                  <p>{pricingSummary}</p>
                  {pricingTiers != null && pricingTiers !== "" && <p>{pricingTiers}</p>}
                  {costVsCompetitors != null && costVsCompetitors !== "" && <p>{costVsCompetitors}</p>}
                  <p className="text-brand font-semibold">Starting price: {startingPrice}</p>
                </div>
              </section>

              {/* 6. Key Features */}
              <section id="key-features" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                <SectionTitle sub="What stands out.">Key features</SectionTitle>
                <ul className="space-y-4">
                  {featureList.map((item, i) => (
                    <li key={i} className="flex flex-col gap-1">
                      <span className="text-brand font-medium">{item.name}</span>
                      {item.description !== "" && (
                        <p className="text-neutral-700 text-sm leading-relaxed">{item.description}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 7. Integrations */}
              <section id="integrations" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                <SectionTitle sub="Plays well with your stack.">Integrations</SectionTitle>
                {integrationsIntro != null && integrationsIntro !== "" && (
                  <p className="mb-5 text-[15px] leading-relaxed text-neutral-700">{integrationsIntro}</p>
                )}
                <ul className="flex flex-wrap gap-2">
                  {integrations.map((name, i) => (
                    <li key={i}>
                      <span className="inline-flex rounded-md border border-neutral-200/60 bg-white px-3 py-1.5 text-sm font-medium text-brand">
                        {name}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 8. How Contractors Use This Software */}
              {showContractorUse && (
                <section id="contractor-use" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                  <SectionTitle sub="Real-world workflows for trade businesses.">How contractors use this software</SectionTitle>
                  <ul className="space-y-2 text-[15px] leading-relaxed text-neutral-700">
                    {contractorUse!.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-indigo shrink-0 mt-1" aria-hidden>•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 9. Alternatives — simple list, link hover only; logo slot fixed width so rows align with or without logo */}
              <section id="alternatives" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                <SectionTitle sub="Other options we review.">Alternatives</SectionTitle>
                {alternativesPageHref != null && alternativesPageLabel != null && (
                  <p className="mb-4 text-sm text-neutral-700 leading-relaxed">
                    <Link href={alternativesPageHref} className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2 rounded">
                      {alternativesPageLabel}
                    </Link>
                    {" — full comparison, pricing, and who each option suits."}
                  </p>
                )}
                <ul className="space-y-4">
                  {alternatives.map((alt) => (
                    <li key={alt.href} className="flex items-start gap-3">
                      <div className="h-8 w-8 shrink-0 flex items-center justify-center">
                        {alt.logoSrc != null && alt.logoSrc !== "" && (
                          <img
                            src={alt.logoSrc}
                            alt=""
                            className="h-8 w-8 object-contain"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={alt.href}
                          className="text-brand font-semibold hover:text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2 rounded"
                        >
                          {alt.name}
                        </Link>
                        {alt.description != null && alt.description !== "" && (
                          <p className="mt-1 text-sm text-neutral-700 leading-relaxed">{alt.description}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Compare with other [category] software — product-specific, compact */}
              {showComparisons && (
                <section id="compare-with-others" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                  <SectionTitle sub={`Head-to-head pages that include ${toolName}.`}>{compareTitle}</SectionTitle>
                  <ul className="space-y-2 text-sm">
                    {compareLinks!.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={editorialLinkClass}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {hasCompareHub && (
                    <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                      <Link href={compareHubHref!} className={editorialLinkClass}>
                        {hubCompareLabel}
                      </Link>
                    </p>
                  )}
                </section>
              )}

              {showNextSteps && (
                <section id="next-steps" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                  <SectionTitle sub={`Product-level next steps for evaluating ${toolName}.`}>
                    Still deciding?
                  </SectionTitle>
                  <ul className="space-y-3 text-[15px] leading-relaxed text-neutral-700">
                    {hasCompareHub && (
                      <li>
                        <Link href={compareHubHref!} className={editorialLinkClass}>
                          Compare {toolName}
                        </Link>
                      </li>
                    )}
                    {hasAlternativesPage && (
                      <li>
                        <Link href={alternativesPageHref!} className={editorialLinkClass}>
                          See alternatives to {toolName}
                        </Link>
                      </li>
                    )}
                    {hasRoundup && (
                      <li>
                        <Link href={bestPayrollSoftwareHref!} className={editorialLinkClass}>
                          See how {toolName} ranks overall
                        </Link>
                        <span className="text-neutral-500"> — {roundupLabel}</span>
                      </li>
                    )}
                  </ul>
                </section>
              )}

              {showUseCaseBrowse && (
                <section id="best-for-use-cases" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                  <SectionTitle
                    sub={`These pages rank ${category} software by situation. They are not a list of ${toolName} endorsements.`}
                  >
                    Browse by use case
                  </SectionTitle>
                  <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                    {visibleScenarios.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className={secondaryNavLinkClass}>
                          {s.label}
                        </Link>
                      </li>
                    ))}
                    <li className="pt-1">
                      <Link href={useCaseViewAllHref} className={editorialLinkClass}>
                        {useCaseViewAllLabel}
                      </Link>
                    </li>
                  </ul>
                </section>
              )}

              {showRelatedReading && (
                <section id="related-reading" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                  <SectionTitle sub="Guides and related software categories.">Related reading</SectionTitle>
                  <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                    {showGuides && (
                      <li>
                        <Link href={guideHubHref!} className={editorialLinkClass}>
                          {guideHubLabel}
                        </Link>
                      </li>
                    )}
                    {leftoverRelated.map((r) => (
                      <li key={r.href}>
                        <Link href={r.href} className={secondaryNavLinkClass}>
                          {r.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 10. FAQs */}
              <section id="faqs" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                <SectionTitle sub="Quick answers.">{toolName} FAQs</SectionTitle>
                <div className="rounded-lg border border-neutral-200/60 overflow-hidden">
                  {faqs.map((item, i) => (
                    <FaqAccordionItem
                      key={i}
                      question={item.q}
                      answer={item.a}
                      isOpen={openFaqIndex === i}
                      onToggle={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                      isFirst={i === 0}
                      isLast={i === faqs.length - 1}
                      itemClassName="border-b border-neutral-200/60 last:border-b-0"
                      answerClassName="text-neutral-700 text-sm leading-relaxed"
                    />
                  ))}
                </div>
              </section>

              {showMethodology && methodology && (
                <section id="methodology" className="scroll-mt-section border-t border-neutral-200/60 pt-12 pb-12">
                  <SectionTitle sub={methodology.sub}>How BeltStack evaluates {toolName}</SectionTitle>
                  {methodology.introParagraph != null && methodology.introParagraph !== "" && (
                    <p className="mb-5 break-words text-[15px] leading-relaxed text-neutral-700">
                      {methodology.introParagraph}
                    </p>
                  )}
                  <ul className="space-y-2 text-[15px] leading-relaxed text-neutral-700">
                    {methodology.bullets.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-indigo shrink-0 mt-1" aria-hidden>
                          •
                        </span>
                        <span className="min-w-0 break-words">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5">
                    <Link
                      href="/methodology"
                      className="inline-block rounded text-sm font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
                    >
                      Read our full review methodology →
                    </Link>
                  </p>
                </section>
              )}

              </div>
            </article>

            <ReviewAtAGlance
              toolName={toolName}
              logoSrc={logoSrc}
              rating={rating}
              bestFor={bestFor}
              startingPrice={startingPrice}
              pros={pros}
              visitUrl={visitUrl}
              stickyTop={SIDEBAR_STICKY_TOP}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
