/**
 * Call tracking software reviews — cluster parity with lead-generation / SEO tools.
 */

import type { ReviewTemplateProps } from "@/components/reviews/ReviewTemplate";
import {
  getCallTrackingAlternativeUrl,
  getCallTrackingBestForUrl,
  getCallTrackingCompareUrl,
  getCallTrackingReviewUrl,
} from "@/lib/routes";

export type CallTrackingReviewData = Omit<ReviewTemplateProps, "categoryHref"> & { categoryHref: string };

const CATEGORY_HREF = "/call-tracking";
const ROUNDUP_HREF = "/call-tracking/best-call-tracking-software";
const COMPARE_HUB = "/call-tracking/compare";
const GUIDES_HREF = "/call-tracking/guides";

const SCENARIOS = [
  { label: "Contractors", href: getCallTrackingBestForUrl("contractors") },
  { label: "Small business", href: getCallTrackingBestForUrl("small-business") },
  { label: "HVAC", href: getCallTrackingBestForUrl("hvac") },
  { label: "Plumbing", href: getCallTrackingBestForUrl("plumbing") },
  { label: "Home services", href: getCallTrackingBestForUrl("home-services") },
];

const METHODOLOGY: CallTrackingReviewData["methodology"] = {
  title: "How we review call tracking software",
  sub: "Local service business lens.",
  introParagraph:
    "We evaluate call tracking for how it helps contractors and marketers prove which channels produce booked jobs—not vanity ring counts.",
  bullets: [
    "We evaluate attribution for Google Ads, LSA, SEO pages, and directories using vendor documentation and published product information.",
    "We compare pricing that scales with numbers, minutes, and seats.",
    "We map tools to realistic CRM follow-up and QA habits.",
  ],
};

const CT_SHELL: Pick<
  CallTrackingReviewData,
  | "category"
  | "categoryHref"
  | "methodology"
  | "compareSectionTitle"
  | "bestPayrollSoftwareHref"
  | "compareHubHref"
  | "compareHubLabel"
  | "bestRoundupLabel"
  | "bestForSectionTitle"
  | "bestForSectionSub"
  | "scenarioLinks"
  | "guideHubHref"
  | "guideHubLabel"
  | "popularIndustryLinks"
> = {
  category: "Call Tracking",
  categoryHref: CATEGORY_HREF,
  methodology: METHODOLOGY,
  compareSectionTitle: "Compare with other call tracking platforms",
  bestPayrollSoftwareHref: ROUNDUP_HREF,
  compareHubHref: COMPARE_HUB,
  compareHubLabel: "Compare call tracking software",
  bestRoundupLabel: "Best call tracking software (2026) — full roundup",
  bestForSectionTitle: "Best call tracking software for different use cases",
  bestForSectionSub: "Scenario picks for service businesses and agencies.",
  scenarioLinks: SCENARIOS,
  guideHubHref: GUIDES_HREF,
  guideHubLabel: "Call tracking guides",
  popularIndustryLinks: [
    { label: "Best for contractors", href: getCallTrackingBestForUrl("contractors") },
    { label: "Best for HVAC", href: getCallTrackingBestForUrl("hvac") },
    { label: "Best for plumbers", href: getCallTrackingBestForUrl("plumbing") },
    { label: "Best for roofers", href: getCallTrackingBestForUrl("roofing") },
    { label: "Best for home services", href: getCallTrackingBestForUrl("home-services") },
  ],
};

function alt(name: string, slug: string, description: string, logo: string) {
  return { name, href: getCallTrackingReviewUrl(slug), description, logoSrc: logo };
}

/** Per-product rating copy (replaces one-size-fits-all blurbs). */
const RATING: Record<string, NonNullable<CallTrackingReviewData["ratingBreakdown"]>> = {
  callrail: [
    { category: "Features", score: "4.7", explanation: "Strong DNI, form tracking, recordings, and a wide integration marketplace for ads + CRM." },
    { category: "Pricing", score: "4.3", explanation: "Entry pricing is approachable; busy accounts should model numbers, minutes, and seats before annual commits." },
    { category: "Ease of Use", score: "4.5", explanation: "Marketing-friendly UI—still expect swap-script QA when templates or GBP numbers change." },
    { category: "Support", score: "4.2", explanation: "Solid docs and chat; complex telco edge cases may need patience or partners." },
    { category: "Contractor fit", score: "4.7", explanation: "Built for Google Ads, LSA, and website calls—the mix most trades actually run." },
  ],
  calltrackingmetrics: [
    { category: "Features", score: "4.7", explanation: "Multi-touch models, automation, and routing depth for teams that defend budgets weekly." },
    { category: "Pricing", score: "4.0", explanation: "Premium positioning—validate usage before you standardize across every sub-account." },
    { category: "Ease of Use", score: "4.0", explanation: "Powerful but not casual; needs an internal owner who likes configuration." },
    { category: "Support", score: "4.2", explanation: "Agency-oriented resources exist; expect more self-serve than white-glove for tiny teams." },
    { category: "Contractor fit", score: "4.4", explanation: "Best when paid search and franchise-style programs—not solo trucks ignoring dashboards." },
  ],
  whatconverts: [
    { category: "Features", score: "4.6", explanation: "Unified view of calls, forms, and chats with export-friendly reporting for stakeholders." },
    { category: "Pricing", score: "4.3", explanation: "Lead-tier pricing is predictable; watch volume jumps as marketing scales capture points." },
    { category: "Ease of Use", score: "4.5", explanation: "Cleaner lead inbox than many telco-first tools—less maze for owners." },
    { category: "Support", score: "4.1", explanation: "Adequate for SMBs; advanced routing may send you to specialists or other tools." },
    { category: "Contractor fit", score: "4.5", explanation: "Fits home-services funnels where web + phone leads must roll up for sales." },
  ],
  ringba: [
    { category: "Features", score: "4.6", explanation: "Carrier-grade routing, buyers, and monetization logic—overbuilt for casual SMB marketing." },
    { category: "Pricing", score: "4.0", explanation: "Custom and usage-driven—negotiate with real call economics, not slide-deck guesses." },
    { category: "Ease of Use", score: "3.6", explanation: "Steep learning curve; expect ops and possibly engineering partners." },
    { category: "Support", score: "4.0", explanation: "Serious when you are a real buyer volume customer; not hand-holding for dabblers." },
    { category: "Contractor fit", score: "3.5", explanation: "Wrong default for single-location trades unless you monetize or buy calls professionally." },
  ],
  invoca: [
    { category: "Features", score: "4.7", explanation: "Conversation AI, signal extraction, and enterprise integrations for regulated or franchise scale." },
    { category: "Pricing", score: "3.8", explanation: "Enterprise quotes plus services—budget implementation, not just licenses." },
    { category: "Ease of Use", score: "3.9", explanation: "Powerful admin; not a Friday-afternoon self-serve rollout for solos." },
    { category: "Support", score: "4.3", explanation: "Professional services ecosystem—appropriate for the buyer profile." },
    { category: "Contractor fit", score: "3.9", explanation: "National brands and complex programs—not the median two-truck operator." },
  ],
  twilio: [
    { category: "Features", score: "4.8", explanation: "Maximum flexibility: voice, SMS, Studio, serverless—if you can code it, Twilio can route it." },
    { category: "Pricing", score: "4.0", explanation: "Metered—easy to run up bills without alerts; finance should own guardrails." },
    { category: "Ease of Use", score: "3.5", explanation: "Developer-first; marketers need another layer unless your team ships internal tools." },
    { category: "Support", score: "4.2", explanation: "Documentation is excellent; TAM-scale support varies by spend." },
    { category: "Contractor fit", score: "3.8", explanation: "Great for custom dispatch or white-label stacks—poor fit when you need dashboards tomorrow." },
  ],
  phonewagon: [
    { category: "Features", score: "4.0", explanation: "Core DNI, recording, and reporting without enterprise extras—enough for lean tests." },
    { category: "Pricing", score: "4.3", explanation: "Approachable tiers; confirm pools and minutes vs your ad footprint." },
    { category: "Ease of Use", score: "4.4", explanation: "Fast onboarding—one reason agencies use it for small accounts." },
    { category: "Support", score: "4.0", explanation: "Fine for SMBs; do not expect Invoca-class services." },
    { category: "Contractor fit", score: "4.0", explanation: "Single-location PPC proofs and pilot programs before you standardize on a flagship." },
  ],
  nimbata: [
    { category: "Features", score: "4.1", explanation: "Solid website and ads call analytics with a privacy-forward story for EU-conscious buyers." },
    { category: "Pricing", score: "4.2", explanation: "Competitive entry tiers; validate recording and retention rules for your region." },
    { category: "Ease of Use", score: "4.2", explanation: "Straightforward dashboards—smaller ecosystem than US incumbents." },
    { category: "Support", score: "4.0", explanation: "Adequate for SMB; enterprise procurement may still prefer larger brands." },
    { category: "Contractor fit", score: "4.0", explanation: "EU-heavy or compliance-led teams; US contractors often default to CallRail-class breadth first." },
  ],
  "800-com": [
    {
      category: "Features",
      score: "4.4",
      explanation:
        "One vendor covers a business number, forwarding, texting, source tracking, and optional AI answering. Dynamic number insertion and ad-platform sync sit on the call tracking plans and on the Complete phone plan, not on the $19 Startup phone plan.",
    },
    {
      category: "Pricing",
      score: "4.0",
      explanation:
        "Startup phone service is $19 per month on annual billing. Call tracking starts at $49 per month on annual billing with 250 minutes and 25 texts. Minutes, texts, transcription, 800 Intelligence, and caller ID can add charges, and taxes and telecom fees sit on top of the plan price.",
    },
    {
      category: "Ease of Use",
      score: "4.1",
      explanation:
        "Forwarding a number to a cell phone is a short setup. Website number swapping, 10DLC text registration, and an AI receptionist take more configuration than a single toll-free line.",
    },
    {
      category: "Support",
      score: "4.0",
      explanation:
        "Support is available Monday through Friday, 9 AM to 6 PM Eastern, by email and at 800-800-4321. Call Tracking Pro adds priority support. Startup does not include white-glove onboarding.",
    },
    {
      category: "Contractor fit",
      score: "4.3",
      explanation:
        "Fits shops that live on inbound calls and want the published number separate from a personal cell. It does not schedule technicians, write estimates, or replace a field service system.",
    },
  ],
};

/** Max three cross-cluster links per review (see internal linking guidelines). */
const RELATED_CROSS = [
  { label: "Lead generation tools hub", href: "/lead-generation" },
  { label: "CRM software hub", href: "/crm" },
  { label: "SEO tools hub", href: "/seo-tools" },
];

const reviews: Record<string, CallTrackingReviewData> = {
  callrail: {
    ...CT_SHELL,
    toolName: "CallRail",
    rating: "4.6",
    startingPrice: "$55/mo ($50 annual)",
    bestFor: "SMB and agency teams needing keyword-level call attribution",
    visitUrl: "https://www.callrail.com",
    logoSrc: "/Logos/callrail.jpeg",
    quickVerdict: "CallRail is the pragmatic default when local marketers need working DNI without enterprise procurement.",
    quickVerdictParagraphs: [
      "CallRail pairs dynamic numbers with Google Ads, Local Services Ads, and organic landing pages so you can see which sources produce calls—not just which ones burn budget.",
      "The product shines when someone owns weekly QA: swap scripts after site launches, reconcile GBP numbers with tracked pools, and spot direct traffic inflation from broken tags.",
      "Integrations to HubSpot, Salesforce, GA4, and Zapier mean call events can land where ops already works—if you define CRM stages for booked jobs, not just answered rings.",
      "When teams outgrow simple logs, compare CallRail vs CallTrackingMetrics for multi-touch depth—or CallRail vs WhatConverts when marketing wants forms and chats in the same lead inbox.",
      "See our ranked swap list on the best CallRail alternatives page when pricing, caps, or workflow gaps push you to evaluate substitutes.",
    ],
    ratingBreakdown: RATING.callrail,
    compareLinks: [
      { label: "Invoca vs CallRail", href: getCallTrackingCompareUrl("invoca-vs-callrail") },
      { label: "CallRail vs CallTrackingMetrics", href: getCallTrackingCompareUrl("callrail-vs-calltrackingmetrics") },
      { label: "CallRail vs WhatConverts", href: getCallTrackingCompareUrl("callrail-vs-whatconverts") },
      { label: "Ringba vs CallRail", href: getCallTrackingCompareUrl("ringba-vs-callrail") },
    ],
    pros: [
      "Broad integration marketplace for ads, analytics, and CRM",
      "Keyword- and session-level context for search campaigns",
      "Form tracking alongside calls for fuller funnel pictures",
      "Recording and transcripts where policy allows",
      "Reporting most owners can scan without a data science hire",
    ],
    cons: [
      "Usage (minutes and numbers) can surprise you if campaigns scale past the included 5 numbers and 250 minutes",
      "Not a contact center—routing depth stops where ACD-heavy platforms begin",
      "Requires ongoing script and pool checks after template or CMS changes",
      "Enterprise conversation-AI buyers may still graduate to Invoca-class stacks",
    ],
    bestForEditorial:
      "Contractors, home-services marketers, and agencies running Google Ads plus LSA plus website demand. CallRail is especially strong when you need credible proof for owners who do not live inside ad platforms but still ask which channels book jobs.",
    whoShouldAvoid:
      "Performance call buyers who need carrier-grade buyer waterfalls and monetization on day one (Ringba-class), or enterprises that mandated conversation AI and governance workflows (Invoca-class) before evaluating CallRail.",
    pricingSummary:
      "CallRail currently lists Lead Tracking from $55/month ($50 billed annually). All four public plans include 5 local numbers and 250 local minutes; extra numbers and minutes bill as usage. Lead Tracking Complete adds forms; Lead Conversion adds Premium Conversation Intelligence. 14-day trial. Verified September 2026 on CallRail’s pricing and comparison pages.",
    pricingTiers:
      "Lead Tracking, Lead Tracking Complete, Lead Conversion, and Lead Conversion Complete. Higher tiers add form tracking and Premium CI—not a larger included minute pool. Voice Assist is a separate $95/month product (50 included calls). HIPAA Healthcare plans currently listed from $150/month with a BAA.",
    costVsCompetitors:
      "CallRail often lands between budget trackers and premium analytics platforms: richer than PhoneWagon for ecosystem breadth, lighter on wallet than CallTrackingMetrics or Invoca for many SMB footprints.",
    features: ["Dynamic number insertion", "Form tracking", "Call recording", "Integrations"],
    keyFeatures: [
      { name: "Dynamic number insertion (DNI)", description: "Swap marketing numbers by session or campaign so inbound calls map to the correct source in reporting." },
      { name: "Source attribution", description: "Connect calls to keywords, ads, and landing pages—critical when LSA and PPC run together." },
      { name: "Form + call capture", description: "See web leads beside phone leads so marketing is not judged only on ring volume." },
      { name: "CRM and MAP handoffs", description: "Push call events into HubSpot, Salesforce, and other stacks so sales works from one timeline." },
      { name: "Call recording & playback", description: "Train CSRs and settle disputes—where legal and consent rules allow recording." },
      { name: "Reporting for stakeholders", description: "Export-friendly summaries that help agencies justify retainers to trade clients." },
    ],
    integrations: ["Google Ads", "Google LSA connectors (via workflows)", "GA4", "HubSpot", "Salesforce", "Zapier", "Meta Ads", "Microsoft Advertising"],
    integrationsIntro:
      "Most successful rollouts connect the ad platforms that spend money first, then CRM so booked-job outcomes reconcile with marketing source. Zapier fills long-tail tools when native connectors lag.",
    contractorUse: [
      "Attribute emergency and estimate calls from LSA and PPC to the correct campaign before you reallocate budget mid-season.",
      "Test new city or service pages and see which URLs earn phones—not just form fills.",
      "Give franchise or multi-brand operators per-location visibility without merging incompatible spreadsheets.",
      "Feed call outcomes into the CRM your dispatch team already uses so cost-per-booked-job replaces cost-per-ring.",
      "Pair with our SEO tools hub when organic pages and paid landing pages both drive phones.",
    ],
    alternatives: [
      alt("CallTrackingMetrics", "calltrackingmetrics", "Heavier multi-touch analytics and automation", "/Logos/calltrackingmetrics.jpeg"),
      alt("WhatConverts", "whatconverts", "Calls, forms, and chats in one marketing lead inbox", "/Logos/whatconverts.jpeg"),
      alt("PhoneWagon", "phonewagon", "Faster, lighter setup for small PPC tests", "/Logos/phonewagon.jpeg"),
      alt("Nimbata", "nimbata", "Privacy-forward option for EU-heavy programs", "/Logos/nimbata.png"),
    ],
    faqs: [
      { q: "CallRail vs free call forwarding?", a: "Forwarding hides marketing source; DNI preserves campaign and session context so ROI math is honest." },
      { q: "Does CallRail replace my CRM?", a: "No—it proves which touch produced the dial; your CRM should still record booked, lost, and bad-lead reasons." },
      { q: "Will CallRail hurt local SEO?", a: "Reputable DNI avoids NAP chaos when implemented correctly; follow vendor guidance on static vs dynamic numbers, especially on GBP." },
      { q: "When should we switch to CallTrackingMetrics?", a: "When paid teams need stronger multi-touch models, rules, and budget-defense workflows weekly—not monthly." },
    ],
    relatedReading: RELATED_CROSS,
    alternativesPageHref: getCallTrackingAlternativeUrl("callrail"),
    alternativesPageLabel: "Best CallRail alternatives (2026)",
  },
  calltrackingmetrics: {
    ...CT_SHELL,
    toolName: "CallTrackingMetrics",
    rating: "4.5",
    startingPrice: "From ~$120/mo",
    bestFor: "Teams that need multi-touch attribution and automation",
    visitUrl: "https://www.calltrackingmetrics.com",
    logoSrc: "/Logos/calltrackingmetrics.jpeg",
    quickVerdict: "CallTrackingMetrics rewards teams that live in dashboards defending paid budgets.",
    quickVerdictParagraphs: [
      "CallTrackingMetrics (CTM) targets marketers who need multi-touch paths, automation, and rules—not just a list of which number rang.",
      "Configuration is real: you will name campaigns, map CRM stages, and tune triggers. The payoff is budget defense when finance asks which assists actually led to revenue.",
      "Pair CTM with honest CRM hygiene. If reps never mark booked vs lost, the fanciest attribution model still optimizes toward noise.",
      "Compare CallTrackingMetrics vs WhatConverts when stakeholders want simpler lead rollups, or CallRail vs CallTrackingMetrics when speed and ecosystem breadth beat maximum model depth.",
      "Our best CallTrackingMetrics alternatives guide ranks swaps when cost, admin load, or clarity push you elsewhere.",
    ],
    ratingBreakdown: RATING.calltrackingmetrics,
    compareLinks: [
      { label: "CallRail vs CallTrackingMetrics", href: getCallTrackingCompareUrl("callrail-vs-calltrackingmetrics") },
      { label: "CallTrackingMetrics vs WhatConverts", href: getCallTrackingCompareUrl("calltrackingmetrics-vs-whatconverts") },
      { label: "Ringba vs CallRail", href: getCallTrackingCompareUrl("ringba-vs-callrail") },
    ],
    pros: [
      "Strong multi-touch and assist visibility for paid programs",
      "Automation and routing rules for scaling accounts",
      "Agency-friendly reporting when you manage many sub-accounts",
      "Depth that stands up in weekly performance reviews",
    ],
    cons: [
      "Steeper learning curve than CallRail or PhoneWagon",
      "Premium pricing—easy to overbuy before adoption catches up",
      "Needs an internal owner; shelfware hurts worse here than in lighter tools",
    ],
    bestForEditorial:
      "Paid-search-heavy operators, franchise marketing teams, and agencies managing complex Google Ads or multi-channel programs. CTM fits when someone is accountable for weekly optimization—not when the owner wants set-and-forget.",
    whoShouldAvoid:
      "Solo contractors who will not log in weekly, or teams that only need proof of calls without modeling touches. In those cases, CallRail or WhatConverts is usually the better first buy.",
    pricingSummary:
      "CTM is typically usage-based around minutes, numbers, and feature tiers. Validate agency markups, seat counts, and seasonal spikes before you annualize.",
    pricingTiers:
      "Higher tiers unlock more automation, routing, and reporting capacity. Match tier to active campaigns—not hypothetical growth three years out.",
    costVsCompetitors:
      "Expect to pay more than CallRail or WhatConverts for comparable footprint when you use advanced models—but less than Invoca when conversation AI is not the buying trigger.",
    features: ["Attribution", "Routing", "Forms", "Reporting"],
    keyFeatures: [
      { name: "Multi-touch attribution", description: "See assists and paths so you do not starve campaigns that feed converters upstream." },
      { name: "Automation & rules", description: "Tag, route, or notify based on events—useful when lead volume outpaces manual QA." },
      { name: "Forms alongside calls", description: "Unify capture types when your funnel is not phone-only." },
      { name: "Agency hierarchy", description: "Manage client accounts with permissions that match how your team actually works." },
      { name: "Deep ad platform hooks", description: "Google, Meta, and more—connect where spend actually lives." },
    ],
    integrations: ["Google Ads", "Google Analytics / GA4", "Meta Ads", "Salesforce", "HubSpot", "Zapier", "Microsoft Advertising"],
    integrationsIntro:
      "Connect paid media first for signal, then CRM so closed-won data completes the loop. Without CRM outcomes, CTM becomes an expensive call logger.",
    contractorUse: [
      "Defend LSA and PPC budgets with assist data when branded and non-brand campaigns interact.",
      "Run multi-location programs with consistent tagging across metros.",
      "Give franchise marketing ops one stack that scales reporting without duplicating spreadsheets.",
      "Automate alerts when call volume drops or quality flags trip—if you configure them.",
      "Feed results into the CRM your sales team trusts so marketing and ops argue from the same numbers.",
    ],
    alternatives: [
      alt("CallRail", "callrail", "Faster rollout and broader SMB defaults", "/Logos/callrail.jpeg"),
      alt("WhatConverts", "whatconverts", "Simpler lead inbox when models are overkill", "/Logos/whatconverts.jpeg"),
      alt("Invoca", "invoca", "Enterprise conversation AI when legal mandates it", "/Logos/invoca.png"),
      alt("PhoneWagon", "phonewagon", "Budget-friendly tests before you commit to heavy analytics", "/Logos/phonewagon.jpeg"),
    ],
    faqs: [
      { q: "CTM for one truck?", a: "Often overkill until paid spend and reporting cadence justify the admin. Start lighter if nobody will own dashboards weekly." },
      { q: "CallTrackingMetrics vs CallRail?", a: "CallRail for speed and ecosystem; CTM when multi-touch and automation are non-negotiable." },
      { q: "Do we still need a CRM?", a: "Yes—CTM improves attribution; CRM still owns pipeline truth and booked revenue." },
    ],
    relatedReading: RELATED_CROSS,
    alternativesPageHref: getCallTrackingAlternativeUrl("calltrackingmetrics"),
    alternativesPageLabel: "Best CallTrackingMetrics alternatives (2026)",
  },
  whatconverts: {
    ...CT_SHELL,
    toolName: "WhatConverts",
    rating: "4.5",
    startingPrice: "From ~$30/mo",
    bestFor: "Teams that want calls, forms, and chats in one lead view",
    visitUrl: "https://www.whatconverts.com",
    logoSrc: "/Logos/whatconverts.jpeg",
    quickVerdict: "WhatConverts makes marketing-sourced leads legible for owners who do not live in ad platforms.",
    quickVerdictParagraphs: [
      "WhatConverts centers the story on leads: calls, forms, chats, and often other capture points roll into one marketing-facing inbox.",
      "That matters for home-services teams where homeowners submit forms after hours but call during the day—you want one export, not three tabs.",
      "It is still not magic: define qualified leads vs spam, and push outcomes to CRM so booked jobs—not raw counts—drive decisions.",
      "Compare WhatConverts vs CallTrackingMetrics when analytics and automation outgrow simple rollups, or CallRail vs WhatConverts when calls are the only KPI today but forms are coming next.",
      "Browse best WhatConverts alternatives for ranked swaps when tiers, channels, or routing limits bite.",
    ],
    ratingBreakdown: RATING.whatconverts,
    compareLinks: [
      { label: "CallRail vs WhatConverts", href: getCallTrackingCompareUrl("callrail-vs-whatconverts") },
      { label: "CallTrackingMetrics vs WhatConverts", href: getCallTrackingCompareUrl("calltrackingmetrics-vs-whatconverts") },
      { label: "CallRail vs CallTrackingMetrics", href: getCallTrackingCompareUrl("callrail-vs-calltrackingmetrics") },
    ],
    pros: [
      "Clear lead-level reporting for non-technical stakeholders",
      "Multi-channel capture beyond phone-only stacks",
      "Pricing tiers that map to lead volume for many SMBs",
      "Fast path to prove marketing-sourced pipeline in meetings",
    ],
    cons: [
      "Less carrier- and buyer-routing depth than Ringba-class platforms",
      "Advanced telco scenarios may require other tools or custom work",
      "Integration breadth can trail CallRail in niche corners of the stack",
    ],
    bestForEditorial:
      "SMB marketers, agency account managers, and owners who need to show total marketing-sourced leads—not only call logs. Strong when websites, LSA, and paid social all feed one funnel.",
    whoShouldAvoid:
      "Performance call buyers optimizing buyer payouts, or enterprises that already standardized on Invoca for conversation AI and governance.",
    pricingSummary:
      "WhatConverts typically tiers on leads captured and feature bundles. Align plan to real monthly qualified volume, not peak spam weeks.",
    pricingTiers:
      "Higher tiers add channels, users, or retention—audit which capture points you truly need before upgrading.",
    costVsCompetitors:
      "Often lands between budget trackers and premium analytics: more lead-centric than bare DNI, less ops-heavy than CTM for many teams.",
    features: ["Call tracking", "Form tracking", "Chat", "Reporting"],
    keyFeatures: [
      { name: "Unified lead inbox", description: "Calls, forms, and chats in one place so marketing is not judged on phones alone." },
      { name: "Lead quoting & export", description: "Pull proof for leadership or franchise reviews without rebuilding spreadsheets." },
      { name: "Source attribution", description: "Tie each lead back to campaigns and landing pages you actually control." },
      { name: "Multi-channel visibility", description: "See how paid, organic, and referral sources mix before you cut budget." },
    ],
    integrations: ["Google Ads", "Google Analytics", "HubSpot", "Salesforce", "Zapier", "Meta Ads", "Live chat tools (varies by plan)"],
    integrationsIntro:
      "Start with the capture points that already exist—usually ads and website—then expand chat and CRM connectors as habits form.",
    contractorUse: [
      "Report total leads from LSA, PPC, and website contact forms in one Friday dashboard.",
      "Show sales managers which sources produce qualified estimates—not just ring counts.",
      "Give franchise marketing a consistent template across brands without forcing everyone into ad UIs.",
      "Pair exports with CRM stages so booked-job rate by source replaces vanity metrics.",
    ],
    alternatives: [
      alt("CallRail", "callrail", "Call-first stacks with huge integration breadth", "/Logos/callrail.jpeg"),
      alt("CallTrackingMetrics", "calltrackingmetrics", "Heavier automation and multi-touch models", "/Logos/calltrackingmetrics.jpeg"),
      alt("PhoneWagon", "phonewagon", "Lighter budget when you are still proving PPC", "/Logos/phonewagon.jpeg"),
      alt("Nimbata", "nimbata", "Privacy-forward positioning for EU-sensitive clients", "/Logos/nimbata.png"),
    ],
    faqs: [
      { q: "WhatConverts vs analytics only?", a: "GA shows sessions; WhatConverts ties identifiable leads to sources with marketing-friendly rollups." },
      { q: "WhatConverts vs CallRail?", a: "CallRail when calls and ad workflows dominate; WhatConverts when forms and chats matter equally." },
      { q: "Does it replace CRM?", a: "No—it clarifies marketing capture; CRM still owns pipeline and revenue stages." },
    ],
    relatedReading: RELATED_CROSS,
    alternativesPageHref: getCallTrackingAlternativeUrl("whatconverts"),
    alternativesPageLabel: "Best WhatConverts alternatives (2026)",
  },
  ringba: {
    ...CT_SHELL,
    toolName: "Ringba",
    rating: "4.3",
    startingPrice: "Custom / usage",
    bestFor: "Performance marketers and call buyers at scale",
    visitUrl: "https://www.ringba.com",
    logoSrc: "/Logos/ringba.jpeg",
    quickVerdict: "Ringba is telco muscle for people who treat calls as inventory—not a gentle SMB onboarding.",
    quickVerdictParagraphs: [
      "Ringba is built for performance marketers, call buyers, and aggregators who need granular routing, pricing, and compliance at volume.",
      "If your problem is proving which Google Ads keyword drove a homeowner estimate, CallRail-class tools solve it faster. If your problem is which buyer pays what for which geo and duration, Ringba is in its element.",
      "Expect operational overhead: traffic managers, rules maintenance, and finance alignment on payouts—not a solo owner toggling a simple dashboard.",
      "Compare Ringba vs CallRail to see SMB marketing defaults next to buyer-marketplace depth.",
      "Our best Ringba alternatives page lists practical downgrades and enterprise-style upgrades when Ringba is the wrong fit.",
    ],
    ratingBreakdown: RATING.ringba,
    compareLinks: [
      { label: "Ringba vs CallRail", href: getCallTrackingCompareUrl("ringba-vs-callrail") },
      { label: "CallRail vs CallTrackingMetrics", href: getCallTrackingCompareUrl("callrail-vs-calltrackingmetrics") },
      { label: "Invoca vs CallRail", href: getCallTrackingCompareUrl("invoca-vs-callrail") },
    ],
    pros: [
      "Deep routing and buyer logic for pay-per-call economics",
      "Scale-oriented reporting when calls are inventory",
      "Tooling aimed at monetization programs, not hobby trackers",
    ],
    cons: [
      "Steep learning curve and ops burden for SMB teams",
      "Poor default for typical single-location contractors",
      "Pricing and procurement rarely resemble self-serve SaaS checkout",
    ],
    bestForEditorial:
      "Performance networks, call buyers, and marketing orgs that monetize or arbitrage call flow. Also relevant when you have dedicated traffic staff—not when you have one marketer wearing twelve hats.",
    whoShouldAvoid:
      "Standard local service businesses optimizing LSA and website calls without buyer waterfalls. Start with CallRail or WhatConverts unless you truly run marketplace-style call programs.",
    pricingSummary:
      "Ringba is typically custom and usage-driven. Negotiate with real call volume, margin targets, and compliance requirements—not hypothetical scale.",
    pricingTiers:
      "Deals bundle features around routing, compliance, and buyer management. Expect professional services for serious rollouts.",
    costVsCompetitors:
      "Ringba is not priced to compete with PhoneWagon—it competes with other carrier-grade and buyer platforms. Compare total cost including ops headcount.",
    features: ["Routing", "Reporting", "Buyers", "Compliance tooling"],
    keyFeatures: [
      { name: "Buyer & publisher workflows", description: "Price, cap, and route calls between buyers with rules that match how you monetize." },
      { name: "Carrier-grade routing", description: "Logic built for volume programs—not just marketing DNI on a brochure site." },
      { name: "Compliance & quality tooling", description: "Support dispute workflows and QA when money moves per call." },
      { name: "Reporting for finance", description: "Reconcile payouts and performance when calls are the product." },
    ],
    integrations: ["Buyer marketplaces", "BI and data warehouse exports", "Custom telco stacks"],
    integrationsIntro:
      "Integrations skew toward performance ecosystems and data export—not every SMB CRM niche. Plan for technical partners if you need bespoke pipes.",
    contractorUse: [
      "Rare for single trucks; common for aggregators connecting homeowner intent to multiple buyers.",
      "Useful when call centers monetize overflow with rule-based routing.",
      "Not a substitute for GBP and website basics—local SEO still needs its own discipline.",
    ],
    alternatives: [
      alt("CallRail", "callrail", "SMB marketing attribution without buyer marketplaces", "/Logos/callrail.jpeg"),
      alt("Invoca", "invoca", "Enterprise conversation intelligence and revenue signals", "/Logos/invoca.png"),
      alt("CallTrackingMetrics", "calltrackingmetrics", "Paid-media analytics without full buyer routing", "/Logos/calltrackingmetrics.jpeg"),
      alt("Twilio", "twilio", "Build custom routing when packaged UIs do not fit", "/Logos/twilio.jpeg"),
    ],
    faqs: [
      { q: "Ringba for my plumbing shop?", a: "Usually no—use CallRail-class tools unless you buy or sell call volume professionally." },
      { q: "Ringba vs CallRail?", a: "CallRail for local marketing proof; Ringba for performance routing and buyer economics." },
      { q: "Do I need engineers?", a: "Often yes for serious programs—ops and technical partners are common." },
    ],
    relatedReading: RELATED_CROSS,
    alternativesPageHref: getCallTrackingAlternativeUrl("ringba"),
    alternativesPageLabel: "Best Ringba alternatives (2026)",
  },
  invoca: {
    ...CT_SHELL,
    toolName: "Invoca",
    rating: "4.4",
    startingPrice: "Quote required",
    bestFor: "Programs that need custom call-outcome models, automated QA, and media/CRM activation",
    visitUrl: "https://www.invoca.com",
    logoSrc: "/Logos/invoca.png",
    quickVerdict: "Invoca adds conversation intelligence where revenue and risk require proof—not for the average two-truck HVAC shop.",
    quickVerdictParagraphs: [
      "Invoca targets enterprises and sophisticated programs that need AI-driven signals, compliance workflows, and shared truth across marketing, sales, and legal.",
      "That can include national home-services brands, telecom-adjacent programs, or regulated verticals where transcripts and scoring feed revenue operations—not just weekly marketing PDFs.",
      "Implementation is a project: integrations, governance, and change management matter as much as feature checklists.",
      "Compare Invoca vs CallRail when you need a blunt SMB-vs-enterprise contrast before you invite procurement.",
      "See best Invoca alternatives for downgrades that still respect why you considered conversation AI in the first place.",
    ],
    ratingBreakdown: RATING.invoca,
    compareLinks: [
      { label: "Invoca vs CallRail", href: getCallTrackingCompareUrl("invoca-vs-callrail") },
      { label: "CallRail vs CallTrackingMetrics", href: getCallTrackingCompareUrl("callrail-vs-calltrackingmetrics") },
      { label: "CallRail vs WhatConverts", href: getCallTrackingCompareUrl("callrail-vs-whatconverts") },
    ],
    pros: [
      "Conversation AI and signal extraction tied to revenue narratives",
      "Enterprise-grade integrations and governance patterns",
      "Strong fit when legal and finance co-own call data requirements",
    ],
    cons: [
      "High total cost of ownership—licenses plus services",
      "Longer time-to-value than SMB SaaS defaults",
      "Heavy admin; not a Friday signup for solos",
    ],
    bestForEditorial:
      "Franchise headquarters, national service brands, and regulated industries where call outcomes must be scored, audited, and piped into enterprise CRM and analytics stacks.",
    whoShouldAvoid:
      "Single-location contractors and lean agencies without dedicated ops. CallRail or CallTrackingMetrics usually matches reality better until AI requirements are explicit and funded.",
    pricingSummary:
      "Invoca does not publish dollar prices. Pro, Enterprise, and Elite (plus Performance packages) are quote-based; Invoca’s llm-info page (dated June 2026; re-checked September 2026) states annual contract terms. Signal AI, Quality Management, and PreSense are listed as add-ons. Verified September 2026 on Invoca’s pricing page.",
    pricingTiers:
      "Pro (6,000 annual numbers, 5 custom Signals), Enterprise (12,000 numbers, 50 Signals), Elite (18,000 numbers, 100 Signals, PreSense included). Signal AI and Quality Management remain add-ons. Confirm Salesforce/Adobe and implementation fees on the quote.",
    costVsCompetitors:
      "Invoca sits above CallRail and WhatConverts for most footprints; compare against Ringba when routing economics—not NLP on transcripts—are the core problem.",
    features: ["Signal extraction", "Routing", "Integrations", "Compliance"],
    keyFeatures: [
      { name: "AI signals on calls", description: "Score intent, outcomes, and quality for routing and reporting." },
      { name: "Revenue & marketing alignment", description: "Share call truth across teams that each measure success differently." },
      { name: "Enterprise routing", description: "Policies that match complex org charts and programs." },
      { name: "Compliance workflows", description: "Support retention, consent, and audit needs where calls are sensitive." },
    ],
    integrations: ["Salesforce", "Adobe Experience Cloud", "Google Marketing Platform", "Custom enterprise connectors"],
    integrationsIntro:
      "Expect SI partners for mid-market and enterprise rollouts; Invoca is rarely a silent background tool without stakeholders.",
    contractorUse: [
      "National brands standardizing call quality and outcomes across regions.",
      "Franchise HQs auditing marketing and sales alignment on phone leads.",
      "Regulated programs where conversation evidence supports compliance—not typical mom-and-pop dispatch.",
    ],
    alternatives: [
      alt("CallRail", "callrail", "Practical SMB marketing attribution", "/Logos/callrail.jpeg"),
      alt("CallTrackingMetrics", "calltrackingmetrics", "Deep paid analytics without full conversation AI", "/Logos/calltrackingmetrics.jpeg"),
      alt("Ringba", "ringba", "Buyer routing and monetization depth", "/Logos/ringba.jpeg"),
      alt("WhatConverts", "whatconverts", "Unified marketing leads when AI is not the driver", "/Logos/whatconverts.jpeg"),
    ],
    faqs: [
      { q: "Invoca vs CallRail for contractors?", a: "CallRail for typical local attribution. Choose Invoca when you need custom call-outcome models, automated QA across a contact center, or classified conversions feeding ads/CRM—not because the brand sounds more advanced." },
      { q: "When is Invoca worth it?", a: "When conversation signals must flow into revenue ops with governance—not when you only need DNI." },
      { q: "Implementation timeline?", a: "Plan in quarters for serious programs, not weekends." },
    ],
    relatedReading: RELATED_CROSS,
    alternativesPageHref: getCallTrackingAlternativeUrl("invoca"),
    alternativesPageLabel: "Best Invoca alternatives (2026)",
  },
  twilio: {
    ...CT_SHELL,
    toolName: "Twilio",
    rating: "4.2",
    startingPrice: "Pay-as-you-go",
    bestFor: "Teams building custom call tracking on APIs",
    visitUrl: "https://www.twilio.com",
    logoSrc: "/Logos/twilio.jpeg",
    quickVerdict: "Twilio is the build-it-yourself path—powerful if you have developers, slow if you do not.",
    quickVerdictParagraphs: [
      "Twilio gives you programmable voice, SMS, and supporting services so you can route, record, and analyze calls exactly how your product or operations model demands.",
      "That power is also the tax: you own monitoring, metering, failover, and attribution logic. Marketing will not get a turnkey dashboard unless engineering ships one.",
      "Twilio shines for custom dispatch bridges, white-label apps, and compliance chains that off-the-shelf trackers cannot model.",
      "When you mainly need marketing proof for LSA and PPC, CallRail or WhatConverts returns value faster.",
      "Our best Twilio alternatives roundup compares packaged platforms that replace most custom telephony work.",
    ],
    ratingBreakdown: RATING.twilio,
    compareLinks: [
      { label: "CallRail vs CallTrackingMetrics", href: getCallTrackingCompareUrl("callrail-vs-calltrackingmetrics") },
      { label: "CallRail vs WhatConverts", href: getCallTrackingCompareUrl("callrail-vs-whatconverts") },
      { label: "CallTrackingMetrics vs WhatConverts", href: getCallTrackingCompareUrl("calltrackingmetrics-vs-whatconverts") },
    ],
    pros: [
      "Maximum flexibility across voice, SMS, and orchestration",
      "Global number inventory and carrier relationships",
      "Excellent documentation and community patterns",
    ],
    cons: [
      "You build and maintain attribution—not a packaged marketing UI",
      "Metered pricing can spike without proactive alerts",
      "Requires ongoing engineering capacity—not a set-and-forget subscription",
    ],
    bestForEditorial:
      "Product and platform teams embedding telephony into software, plus operations teams with developers who can own custom routing. Also relevant when compliance or IVR complexity breaks canned trackers.",
    whoShouldAvoid:
      "Marketing-led SMBs that need DNI and reports this sprint without a dev roadmap. PhoneWagon or CallRail is almost always faster.",
    pricingSummary:
      "Twilio bills for usage: minutes, messages, phone numbers, and add-ons. Finance should own alerts and monthly reviews.",
    pricingTiers:
      "No classic SMB tiers—cost scales with traffic. Model worst-case campaign spikes, not average Tuesdays.",
    costVsCompetitors:
      "Engineering time plus Twilio usage often exceeds CallRail subscriptions unless your custom requirements are real and durable.",
    features: ["Voice API", "SMS", "Studio", "Functions"],
    keyFeatures: [
      { name: "Programmable Voice", description: "Build call flows, recording, and transcription pipelines you control in code." },
      { name: "SMS & messaging", description: "Pair text workflows with voice when homeowners expect both channels." },
      { name: "Studio & serverless", description: "Prototype IVR and routing without always provisioning servers." },
      { name: "Global numbers", description: "Provision local presence where regulations allow." },
    ],
    integrations: ["Your CRM via custom APIs", "Data warehouses", "Internal admin tools"],
    integrationsIntro:
      "Twilio integrates with anything you can code against. Plan API contracts, retries, and observability—marketing tools hide that work for you.",
    contractorUse: [
      "Custom bridges between dispatch software and telephony when off-the-shelf trackers cannot touch internal systems.",
      "White-label or marketplace products that need telephony as part of the SKU—not a side spreadsheet.",
    ],
    alternatives: [
      alt("CallRail", "callrail", "Managed marketing dashboards and DNI", "/Logos/callrail.jpeg"),
      alt("PhoneWagon", "phonewagon", "Lightweight SMB tracker without building UI", "/Logos/phonewagon.jpeg"),
      alt("WhatConverts", "whatconverts", "Lead rollups when engineering should not own every webhook", "/Logos/whatconverts.jpeg"),
      alt("CallTrackingMetrics", "calltrackingmetrics", "Operator analytics layer on top of standard stacks", "/Logos/calltrackingmetrics.jpeg"),
    ],
    faqs: [
      { q: "Twilio vs CallRail?", a: "Twilio when you build telephony; CallRail when marketing needs packaged attribution." },
      { q: "Can Twilio do call tracking?", a: "Yes—with your code. There is no default marketing report until you ship it." },
      { q: "Hidden costs?", a: "Watch minutes, numbers, recording storage, and third-party add-ons—spikes happen." },
    ],
    relatedReading: RELATED_CROSS,
    alternativesPageHref: getCallTrackingAlternativeUrl("twilio"),
    alternativesPageLabel: "Best Twilio alternatives (2026)",
  },
  phonewagon: {
    ...CT_SHELL,
    toolName: "PhoneWagon",
    rating: "4.1",
    startingPrice: "From ~$45/mo",
    bestFor: "Lean agencies and SMBs testing paid search tracking",
    visitUrl: "https://www.phonewagon.com",
    logoSrc: "/Logos/phonewagon.jpeg",
    quickVerdict: "PhoneWagon keeps onboarding light—good first step before standardizing on a flagship platform.",
    quickVerdictParagraphs: [
      "PhoneWagon targets lean agencies and SMBs that need working call tracking fast—especially when you are proving PPC before you commit to heavyweight analytics.",
      "The tradeoff is ceiling: multi-location scale, exotic integrations, and advanced automation may push you to CallRail or CallTrackingMetrics later.",
      "Treat CRM tagging as part of the stack. A simple UI does not fix sales teams that never log outcomes.",
      "Compare CallRail vs WhatConverts when you outgrow call-only reporting and need richer marketing proof.",
      "See best PhoneWagon alternatives for ranked upgrades when accounts graduate.",
    ],
    ratingBreakdown: RATING.phonewagon,
    compareLinks: [
      { label: "CallRail vs WhatConverts", href: getCallTrackingCompareUrl("callrail-vs-whatconverts") },
      { label: "CallRail vs CallTrackingMetrics", href: getCallTrackingCompareUrl("callrail-vs-calltrackingmetrics") },
      { label: "CallTrackingMetrics vs WhatConverts", href: getCallTrackingCompareUrl("calltrackingmetrics-vs-whatconverts") },
    ],
    pros: [
      "Fast setup for small accounts and pilot campaigns",
      "Approachable pricing while you validate channels",
      "Simple UI that non-technical owners can navigate",
    ],
    cons: [
      "Less depth than CallRail or CTM for complex programs",
      "Smaller integration long tail than category leaders",
      "May strain when locations, seats, or channels multiply quickly",
    ],
    bestForEditorial:
      "New PPC programs, single-location shops, and agencies testing spend on behalf of cautious clients. PhoneWagon is a sensible bridge—not always the forever stack.",
    whoShouldAvoid:
      "Enterprises, heavy multi-touch operators, or call buyers who need Ringba-style routing. Those buyers should skip straight to appropriate flagship tools.",
    pricingSummary:
      "Confirm included numbers, pools, and minutes against your active campaigns. Cheap tiers sting when seasonal spikes arrive.",
    pricingTiers:
      "Higher tiers add capacity and features—audit whether you are paying for headroom you will use within 90 days.",
    costVsCompetitors:
      "PhoneWagon often undercuts CallRail on paper but may cost more in rework if you outgrow it in two quarters—model switching cost.",
    features: ["DNI", "Recording", "Reporting"],
    keyFeatures: [
      { name: "Quick provisioning", description: "Spin up tracked numbers without a long implementation calendar." },
      { name: "Core DNI", description: "Swap numbers for paid and organic landing pages." },
      { name: "Call recording", description: "Review CSRs where policy allows." },
      { name: "Lightweight reporting", description: "Enough to prove calls exist before you argue over assists." },
    ],
    integrations: ["Google Ads", "Google Analytics", "HubSpot", "Zapier"],
    integrationsIntro:
      "Connect ads first, then CRM or Zapier for downstream alerts. Expand only when clients actually use the data.",
    contractorUse: [
      "Prove PPC produces calls before you double ad spend next season.",
      "Give cautious owners a simple weekly number while habits form.",
      "Pilot programs for agencies before standardizing the whole book on CallRail.",
    ],
    alternatives: [
      alt("CallRail", "callrail", "Standardize serious accounts with deeper integrations", "/Logos/callrail.jpeg"),
      alt("WhatConverts", "whatconverts", "Add forms and chats when calls tell half the story", "/Logos/whatconverts.jpeg"),
      alt("CallTrackingMetrics", "calltrackingmetrics", "Graduate to automation and multi-touch", "/Logos/calltrackingmetrics.jpeg"),
      alt("Nimbata", "nimbata", "Privacy-forward clients needing EU positioning", "/Logos/nimbata.png"),
    ],
    faqs: [
      { q: "PhoneWagon enough long term?", a: "Often until spend, locations, or integration count demand CallRail-class depth." },
      { q: "PhoneWagon vs CallRail?", a: "PhoneWagon for speed; CallRail when ecosystem and scale matter." },
      { q: "Agency use?", a: "Great for pilots; plan migration paths before clients outgrow caps." },
    ],
    relatedReading: RELATED_CROSS,
    alternativesPageHref: getCallTrackingAlternativeUrl("phonewagon"),
    alternativesPageLabel: "Best PhoneWagon alternatives (2026)",
  },
  nimbata: {
    ...CT_SHELL,
    toolName: "Nimbata",
    rating: "4.0",
    startingPrice: "From ~$29/mo",
    bestFor: "Privacy-conscious teams needing EU-friendly call analytics",
    visitUrl: "https://nimbata.com",
    logoSrc: "/Logos/nimbata.png",
    quickVerdict: "Nimbata fits when GDPR posture matters as much as attribution—not the default US contractor pick.",
    quickVerdictParagraphs: [
      "Nimbata markets privacy-forward call analytics with solid website attribution—appealing when legal or EU clients ask where data lives and how recording works.",
      "US-heavy franchises may still choose CallRail for integration breadth, but Nimbata can win RFPs where compliance narrative is scored.",
      "You still need CRM discipline: privacy tools do not replace booked-job tagging.",
      "Compare CallRail vs WhatConverts when buyers want multi-channel lead clarity without changing privacy story.",
      "Our best Nimbata alternatives page lists US-centric and analytics-heavy swaps if Nimbata stalls in your market.",
    ],
    ratingBreakdown: RATING.nimbata,
    compareLinks: [
      { label: "CallRail vs WhatConverts", href: getCallTrackingCompareUrl("callrail-vs-whatconverts") },
      { label: "CallTrackingMetrics vs WhatConverts", href: getCallTrackingCompareUrl("calltrackingmetrics-vs-whatconverts") },
      { label: "CallRail vs CallTrackingMetrics", href: getCallTrackingCompareUrl("callrail-vs-calltrackingmetrics") },
    ],
    pros: [
      "Privacy and EU-friendly positioning buyers understand",
      "Straightforward dashboards for core call analytics",
      "Competitive entry pricing for teams testing compliance-led stacks",
    ],
    cons: [
      "Smaller brand footprint than US incumbents",
      "Integration catalog may trail CallRail in niche tools",
      "Some features vary by region—validate before you standardize",
    ],
    bestForEditorial:
      "EU operators, agencies with GDPR-conscious clients, and marketing teams where legal reviews telephony vendors carefully. Also relevant for SMBs that want a lighter UI with a privacy story.",
    whoShouldAvoid:
      "Pure US contractors optimizing only for maximum ad connector coverage with zero compliance friction—CallRail is often simpler procurement.",
    pricingSummary:
      "Tiered plans with feature bundles. Confirm recording, storage region, and retention rules with counsel before rollout.",
    pricingTiers:
      "Higher tiers may add users, retention, or advanced capture—map upgrades to actual compliance requirements, not fear.",
    costVsCompetitors:
      "Nimbata can beat enterprise quotes while staying above bare trackers—compare total cost including legal review time.",
    features: ["Call analytics", "Website tracking", "Reports"],
    keyFeatures: [
      { name: "Privacy-forward analytics", description: "Messaging and controls aimed at GDPR-conscious teams." },
      { name: "Website call attribution", description: "Tie inbound calls to marketing sources on owned properties." },
      { name: "Reporting exports", description: "Share proof with stakeholders who audit data handling." },
    ],
    integrations: ["Google Ads", "Google Analytics", "Meta Ads", "HubSpot", "Zapier"],
    integrationsIntro:
      "Validate each connector for data residency expectations. Involve legal early on recording and transcript policies.",
    contractorUse: [
      "EU trades bidding work where prospects ask about data handling upfront.",
      "Agencies pitching privacy as a differentiator to franchise legal teams.",
      "SMBs testing lighter tools before committing to US-heavy incumbents.",
    ],
    alternatives: [
      alt("CallRail", "callrail", "Broadest US marketing integrations", "/Logos/callrail.jpeg"),
      alt("WhatConverts", "whatconverts", "Multi-channel lead clarity with different vendor posture", "/Logos/whatconverts.jpeg"),
      alt("PhoneWagon", "phonewagon", "Another lightweight SMB path when privacy is not the main trigger", "/Logos/phonewagon.jpeg"),
      alt("CallTrackingMetrics", "calltrackingmetrics", "Heavier ops controls when compliance + automation must scale", "/Logos/calltrackingmetrics.jpeg"),
    ],
    faqs: [
      { q: "Nimbata vs CallRail in the US?", a: "CallRail often wins on connector breadth; Nimbata when EU hosting and privacy marketing matter." },
      { q: "Recording compliance?", a: "Always align with counsel—tooling does not replace consent and retention policy." },
      { q: "Need forms too?", a: "Consider WhatConverts or CallRail when web capture outgrows call-only reporting." },
    ],
    relatedReading: RELATED_CROSS,
    alternativesPageHref: getCallTrackingAlternativeUrl("nimbata"),
    alternativesPageLabel: "Best Nimbata alternatives (2026)",
  },
  "800-com": {
    ...CT_SHELL,
    toolName: "800.com",
    rating: "4.2",
    startingPrice: "From $49/mo",
    bestFor: "service businesses that want a business number and marketing call tracking in one account",
    visitUrl: "https://try.800.com/9nlgmkxxo08d",
    logoSrc: "/Logos/800com.jpeg",
    quickVerdict:
      "800.com is a business phone and call tracking platform. It fits companies that answer inbound calls and want to know which ads, mailers, or pages produced them. It is a weak fit as a field service system or a full contact center.",
    quickVerdictParagraphs: [
      "800.com sells three related products: a business phone, dedicated call tracking, and AI Agents that answer calls. The phone plans are Startup, Small Business, and Complete. Call tracking is a separate Starter and Pro pair. AI Agents can be their own subscription, an add-on, or minutes included on Complete. Those prices do not stack into one plan, and a $19 phone plan is not the price of dynamic number insertion.",
      "The useful core is a published number that rings a cell phone, a desk, or an app, plus a record of who called and which marketing source the number was tied to. Call tracking plans include dynamic number insertion, so the number on a website can change with the visit. Complete is the phone plan that adds that advanced tracking, along with a pool of AI Agent minutes. Startup and Small Business include call tracking in the feature list, without the dynamic insertion and ad-platform tracking described on Complete.",
      "A contractor can put one number on the truck, another on Google Ads, and a third on a mailer, then see which line rang. That shows the source of the call. It does not, by itself, show that the call became a paid job. Recording, transcription, 800 Intelligence summaries, and an AI receptionist are separate usage meters. Taxes and telecom fees sit outside the advertised plan price.",
    ],
    ratingBreakdown: RATING["800-com"],
    compareLinks: [
      { label: "CallRail vs WhatConverts", href: getCallTrackingCompareUrl("callrail-vs-whatconverts") },
      { label: "CallRail vs CallTrackingMetrics", href: getCallTrackingCompareUrl("callrail-vs-calltrackingmetrics") },
      { label: "CallTrackingMetrics vs WhatConverts", href: getCallTrackingCompareUrl("calltrackingmetrics-vs-whatconverts") },
    ],
    pros: [
      "Local, toll-free, and vanity numbers, with toll-free porting at no extra porting charge",
      "Forwarding to a cell phone, a VoIP app, or an extension so the personal number stays off the ad",
      "Call tracking plans include dynamic number insertion, source tracking, and ad-platform sync",
      "Call recording on the paid plans, with transcription and 800 Intelligence metered separately on the phone plans",
      "AI receptionist options for after-hours and missed-call coverage, including a 7-day AI trial",
      "Desktop and mobile apps, business texting, and connections to Google Ads, GA4, HubSpot, Salesforce, Zapier, and Make",
    ],
    cons: [
      "No permanently free subscription. The 30-day money-back guarantee refunds the plan fee. It is not a free calling plan",
      "Startup at $19 per month on annual billing is a one-user phone plan. Dynamic number insertion is not the feature set described at that price",
      "Call Tracking Starter includes 250 minutes and 25 text messages. A busy shop pays $0.06 per extra minute and per extra text",
      "Small Business unlimited minutes are limited by a fair-use policy aimed at forwarding to one person, not a multi-line call center",
      "Transcription, 800 Intelligence, Enhanced Caller ID, and AI Agent minutes can bill on top of the plan",
      "Contact history is not a sales pipeline, and the product does not dispatch technicians or invoice jobs",
    ],
    bestForEditorial:
      "800.com fits a sole proprietor who wants one business number on a cell phone, a home-service company separating the office line from personal phones, and a contractor or agency that assigns numbers to Google Ads, mail, yard signs, and the website. Complete and the call tracking plans are the relevant buys when the question is which campaign created the call. AI Starter and the AI add-on fit an owner who misses calls while on a job and wants a first response after hours. Marketing agencies that need client sub-accounts or a white-label app have to ask sales on the call tracking plans. Those controls are included on AI Pro, which is an answering plan with one included number, not a large tracking-number pool.",
    whoShouldAvoid:
      "Choose CallRail, CallTrackingMetrics, or WhatConverts when the job is marketing attribution and you already have a phone system. WhatConverts is the closer look when forms and chats matter as much as calls. Invoca is the closer look for enterprise conversation programs. A company that only needs extensions, meetings, and a large internal phone system is shopping for unified communications, not this product. A shop that needs dispatch, estimates, and invoices still needs field service software beside whatever number it publishes. Do not buy Startup expecting keyword-level website tracking.",
    pricingSummary:
      "Call tracking and the business phone are different subscriptions. Call Tracking Starter is $59 per month, or $49 per month when billed annually. Call Tracking Pro is $179 per month, or $149 per month when billed annually. The annual option is labeled as two months free. Business phone plans for new accounts are Startup at $23 per month or $19 per month annually ($228 per year), Small Business at $59 or $49 annually ($588 per year), and Complete at $119 or $99 annually ($1,188 per year). Plan prices are before taxes and telecom fees. There is no free plan.",
    pricingTiers:
      "Call Tracking Starter and Pro each include 5 numbers, 250 minutes, 25 text messages, and unlimited users. Recording and transcription are inside that minute allowance. Extra numbers are $3 each, extra minutes $0.06, and extra texts $0.06. Starter includes dynamic number insertion, advanced routing, and sync to GA4, ads platforms, and CRMs. Pro adds 10,000 minutes of 800 Intelligence, then $0.06 per minute, and 150 Enhanced Caller ID lookups, then $0.10 each. Sentiment, call scoring, coaching, Ask AI, and priority support are on Pro. Sub-accounts and a white-label app are quoted separately. AI Agents on these plans are $50 per month for 250 minutes, then $0.60 per minute. Startup phone service includes 1 number, 1 user, 1 extension, 1,000 minutes, and 120 texts. Extra minutes and texts are $0.06. An additional number is $15 per month. Transcription and 800 Intelligence are $0.10 per minute, and Enhanced Caller ID is $0.15 per minute. Small Business includes 3 numbers, 3 users, 3 extensions, 500 texts, and unlimited minutes under a fair-use policy written for forwarding to one person rather than several recipients or a call center. Usage outside that scope can be moved to a per-minute plan. Extra texts are $0.04, and the plan guide also lists $0.04 per additional minute. Transcription, 800 Intelligence, and Enhanced Caller ID on Small Business are $0.04, $0.04, and $0.10 per minute. Complete includes 5 numbers, unlimited users and extensions, 1,000 call minutes, 1,000 texts, 1,000 transcription minutes, 1,000 800 Intelligence minutes, 500 Enhanced Caller ID calls, and 500 AI Agent minutes, plus the receptionist, lead qualification, and appointment-booking agents. Numbers past five are $2 per month. Texts past 1,000 are $0.04. The plan overview prices transcription past 1,000 minutes at $0.03 per minute, and the add-on list prices transcription at $0.04 per minute. Voice minutes past the included 1,000 are not given a separate rate in that guide. Dynamic number insertion, source tracking, and the Google, Microsoft, and Meta ad connections are described on Complete, not on Startup. AI Agent plans are separate: AI Starter is $59 per month or $49 annually ($588 per year) with 250 AI minutes and one number; AI Grow is $149 or $124 annually ($1,488) with 1,000 AI minutes; AI Pro is $299 or $249 annually ($2,988) with 2,000 AI minutes, unlimited sub-accounts, and a white-label app. Extra AI minutes are $0.75, $0.70, and $0.65. An existing phone account can add AI for $50 per month, including 250 AI minutes, transcription, and 800 Intelligence. Local outbound texting uses a $19 one-time 10DLC brand fee and campaign fees from $2 per month plus message usage. Fax numbers are $10 per month on the AI and call tracking add-on lists. Cancel before the renewal and the plan stops at the end of that billing period. There is no refund of the unused term outside the 30-day money-back window.",
    costVsCompetitors:
      "A sole proprietor on annual Startup pays $19 per month, $228 for the year, for one number and 1,000 minutes. Two hundred minutes past that allowance add $12 at $0.06. A three-person shop that can live inside Small Business fair use pays $49 per month annually, $588 for the year, for three numbers and three users. If each person needs an extension and the call pattern is broader than forwarding to one person, Complete at $99 per month annually ($1,188 for the year) is the phone plan with unlimited users, and it still includes 1,000 call minutes. A contractor tracking five campaigns on annual Call Tracking Starter pays $49 per month. At 500 minutes in a month, the 250 minutes past the allowance add $15, so that month is $64 before taxes and fees. Twenty extra texts add $1.20. An agency that needs client sub-accounts does not get them in the published Starter price. CallRail is the closer comparison when the stack is already a phone system plus keyword-level ads tracking. 800.com is the closer comparison when the number, the forwarding, and the tracking should be purchased together. Model the minutes before you treat $19 or $49 as the monthly bill.",
    features: [],
    keyFeatures: [
      {
        name: "Business numbers and forwarding",
        description:
          "Choose a local number, a toll-free number, or a vanity number. Vanity numbers can take 3 to 5 days to activate. Toll-free numbers you already own can port in without a porting fee. Calls can forward to any phone, the web or mobile app, voicemail, or SIP, one after another or all at once. A greeting and an extension menu can send an HVAC caller to the office, a sales person, or voicemail after hours. That is phone routing. It does not assign a technician or book the job in a field service system. Startup includes one user and one extension. Small Business includes three. Complete includes unlimited users and extensions.",
      },
      {
        name: "Call tracking and dynamic number insertion",
        description:
          "Put a different number on Google Ads, a mailer, a truck, a directory, and the website, then read which number rang. Call tracking plans include dynamic number insertion: a script in the site header swaps the displayed number based on the visit, including paid ads, organic search, direct visits, and referrals. The comparison also lists keyword-level attribution and first- and last-touch attribution. A number pool has to be large enough for overlapping visits, and each extra number on a call tracking plan is $3 per month. Startup lists call tracking. The dynamic insertion, source tracking, and ad-platform connections are described on Complete and on the call tracking plans. A call source is not the same thing as a booked job. Revenue and ad cost still have to be matched outside the ring count.",
      },
      {
        name: "Recording, transcription, and 800 Intelligence",
        description:
          "Call recording is included on the phone plans and on the call tracking plans. Transcription is not the same meter. On call tracking plans, the included minutes cover recording and transcription. On Startup, transcription is $0.10 per minute and is not inside the 1,000 calling minutes. 800 Intelligence is the analysis layer: summaries, next steps, call scoring, and, on Call Tracking Pro, sentiment, key terms, and tags. It reads a finished call. It does not answer the phone. Pro includes 10,000 minutes, then $0.06 per minute. Startup bills it at $0.10 per minute with no included block. Treat the summary as a review aid. Callers still need a person when the summary is wrong, and the business is responsible for call-recording consent.",
      },
      {
        name: "AI receptionist",
        description:
          "AI Agents can answer every call, only missed calls, or only after hours, and they can take more than one call at the same time. They can collect caller details, answer questions from the business information you provide, and qualify leads. Appointment booking is listed on the AI plans and on Complete. Calendar connections are called out on AI Grow and AI Pro, so a confirmed booking depends on a supported calendar, not on the agent alone. Transfers to a person are on AI Grow and AI Pro. Complete includes 500 AI Agent minutes. A standalone AI Starter plan is 250 minutes. Odd jobs, emergencies, and angry callers still need a person. The agent does not remove missed calls by itself, and turning one on also turns on recording, transcription, and 800 Intelligence, which keep billing if you leave them on after you remove the agent.",
      },
      {
        name: "Texting and contacts",
        description:
          "Two-way texting, campaigns, and auto-replies are on the phone plans. Included texts are 120 on Startup, 500 on Small Business, 1,000 on Complete, and 25 on the call tracking plans. Promotional texting is a different practice from answering a customer who already wrote in. Local outbound texting needs 10DLC registration: a $19 one-time brand fee and campaign fees from $2 per month, plus usage. The account stores contacts and call history for the team. That is a shared phone book, not a pipeline with stages and forecasts.",
      },
    ],
    integrations: [
      "Google Ads",
      "Microsoft Ads",
      "Meta Ads",
      "Google Analytics 4",
      "Google Business Profile",
      "HubSpot",
      "Salesforce",
      "GoHighLevel",
      "Zoho",
      "Slack",
      "Zapier",
      "Make",
      "Looker Studio",
      "WordPress",
      "API and webhooks",
    ],
    integrationsIntro:
      "Call tracking plans connect call activity to Google Ads, Microsoft Ads, Meta, GA4, HubSpot, Salesforce, GoHighLevel, Zoho, Slack, Zapier, Make, and Looker Studio, and they include an API, webhooks, and a website script. Complete describes the same advertising connections, including Google Business Profile, for its advanced tracking. Phone plans include CRM, Zapier, Make, Slack, and Looker connections. A Zapier or Make step is an automation you build. It is not the same as a native field service integration. 800.com does not publish a native Jobber, Housecall Pro, or ServiceTitan connector. Send call conversions to the ad account, then use the CRM or the field service system for the job itself.",
    contractorUse: [
      "HVAC, plumbing, and electrical: publish one business number, forward it to the office or the on-call phone, and put a separate tracking number on Google Ads. After hours, an AI agent can take the first message while the technician is on a job. The office still has to call back and book the work.",
      "Landscaping, cleaning, and pest control: assign numbers to seasonal mailers, door hangers, and the website, then compare call volume by source. Text the customer who asked for a quote. The 25 texts on a call tracking plan run out quickly if texting is the main follow-up. A phone plan has a larger text allowance.",
      "Roofing and construction: a vanity number is easier to remember on a sign or a truck. Use the call log to see which salesperson received the estimate request. The number does not build the estimate.",
      "Agencies: call tracking can hold several client numbers, and billing can sit on a master account or be passed to the client. Sub-accounts and a white-label app are sales quotes on the call tracking plans. AI Pro includes those controls on an answering plan with one number.",
      "Same-day dispatch, route planning, and invoices belong in field service software. 800.com tells you the phone rang and which line it used.",
    ],
    alternatives: [
      alt("CallRail", "callrail", "Marketing attribution and a wider ads and CRM catalog when the phone system is already solved", "/Logos/callrail.jpeg"),
      alt("WhatConverts", "whatconverts", "Calls, forms, and chats in one lead inbox", "/Logos/whatconverts.jpeg"),
      alt("CallTrackingMetrics", "calltrackingmetrics", "Heavier routing and multi-touch setups for teams that will administer them", "/Logos/calltrackingmetrics.jpeg"),
      alt("Invoca", "invoca", "Enterprise conversation intelligence, with a quote instead of a published small-business price", "/Logos/invoca.png"),
      alt("PhoneWagon", "phonewagon", "A lighter tracking tool when you are proving paid search before you buy a phone platform", "/Logos/phonewagon.jpeg"),
    ],
    faqs: [
      {
        q: "What is 800.com?",
        a: "800.com is a business phone and call tracking service. It provides local, toll-free, and vanity numbers, call forwarding, texting, call recording, and marketing attribution. AI Agents that answer calls are a separate product with their own minutes.",
      },
      {
        q: "How much does 800.com cost?",
        a: "Call Tracking Starter is $59 per month, or $49 per month billed annually. Call Tracking Pro is $179, or $149 annually. Business phone plans are Startup at $23 or $19 annually, Small Business at $59 or $49 annually, and Complete at $119 or $99 annually. AI Agent plans are $59, $149, and $299 per month, or $49, $124, and $249 when billed annually. Taxes, telecom fees, and usage past the included minutes and texts are extra.",
      },
      {
        q: "Is 800.com free?",
        a: "No. There is no permanently free phone or call tracking plan. Paid plans include a 30-day money-back guarantee on the plan fee if you cancel in the first month. Call tracking signup also offers a free trial. The AI Agent trial is 7 days, with no credit card, and 25 minutes of agent talk time.",
      },
      {
        q: "What is the difference between the business phone plans and call tracking plans?",
        a: "Startup, Small Business, and Complete are phone plans. Startup is one number, one user, and 1,000 minutes. Call Tracking Starter and Pro are the plans built around campaign numbers, dynamic number insertion, and ad-platform sync, with 5 numbers and 250 minutes. Complete is the phone plan that adds that advanced tracking, plus 500 AI Agent minutes. A $19 Startup subscription is not the dynamic-insertion product.",
      },
      {
        q: "Does 800.com offer unlimited calling?",
        a: "Small Business includes unlimited minutes under a fair-use policy. That plan is described as forwarding to one person, not as a multi-recipient call center, and usage outside that scope can be moved to a per-minute plan. Startup and Complete include 1,000 minutes. Call tracking plans include 250 minutes, then $0.06 per minute.",
      },
      {
        q: "Can I forward 800.com calls to my cell phone and keep a vanity number?",
        a: "Yes. Calls can forward to a cell phone, the app, or another destination, so the number on the advertisement does not have to be a personal line. Local, toll-free, and vanity numbers are available. Vanity activation can take 3 to 5 days. An existing toll-free number can port in without a porting fee.",
      },
      {
        q: "Does 800.com support dynamic number insertion and Google Ads?",
        a: "Yes on the call tracking plans. A website script swaps the number by visit, and the plans sync with Google Ads, Microsoft Ads, Meta, and GA4. Complete describes the same advanced tracking on the phone side. Keyword-level and first- and last-touch attribution are part of the call tracking comparison. The tracking record shows where the call came from. It does not calculate return on ad spend by itself.",
      },
      {
        q: "Does 800.com record calls and include an AI receptionist?",
        a: "Recording is included. On the call tracking plans, the included minutes cover recording and transcription. 800 Intelligence is separate: Pro includes 10,000 minutes, and Startup bills it at $0.10 per minute with no included block. 800 Intelligence summarizes a call that already happened. An AI Agent answers the live call. You can limit it to missed calls or after hours. Appointment booking needs a supported calendar on the plans that include that connection. Your business is responsible for recording-consent rules.",
      },
      {
        q: "Is 800.com a good fit for contractors and agencies?",
        a: "It fits contractors who need a business number, after-hours coverage, and a way to see which ad or mailer rang. It does not dispatch the truck. Agencies can track client numbers from a master account. Client sub-accounts and white-label access on the call tracking plans are arranged with sales. AI Pro includes white-label and unlimited sub-accounts on a one-number AI plan.",
      },
      {
        q: "Is 800.com worth it?",
        a: "It is worth it when you want the published number and the call source in the same account, and you will stay inside the minutes you actually buy. Annual Call Tracking Starter at $49 per month is the price to compare for campaign tracking. Annual Startup at $19 per month is the price to compare for one line and light use. Buy Complete or Pro when you need 800 Intelligence, caller ID enrichment, or the larger AI allowance. Buy CallRail or WhatConverts instead when attribution is the whole job and the phone system is already in place.",
      },
    ],
    relatedReading: [
      { label: "Lead generation tools hub", href: "/lead-generation" },
      { label: "CRM software hub", href: "/crm" },
      { label: "Field service software", href: "/field-service" },
    ],
  },
};

export function getCallTrackingReviewBySlug(slug: string): CallTrackingReviewData | undefined {
  return reviews[slug];
}

export function getCallTrackingReviewSlugs(): string[] {
  return Object.keys(reviews);
}
