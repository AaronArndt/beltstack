import { getSchedulingCompareUrl, getSchedulingReviewUrl } from "@/lib/routes";
import type { ComparisonTemplateProps } from "@/components/comparisons/ComparisonTemplate";

/**
 * Restaurant and hourly workforce comparisons.
 * Competitor reviewHref values point at the published scheduling reviews.
 */

const SHIFTS_REVIEW = getSchedulingReviewUrl("7shifts");
const HOMEBASE_REVIEW = getSchedulingReviewUrl("homebase");
const HOTSCHEDULES_REVIEW = getSchedulingReviewUrl("hotschedules");
const DEPUTY_REVIEW = getSchedulingReviewUrl("deputy");
const WHEN_I_WORK_REVIEW = getSchedulingReviewUrl("when-i-work");
const SHIFTS_LOGO = "/Logos/7shifts.jpeg";

function shifts(bestForSummary: string): ComparisonTemplateProps["productA"] {
  return {
    name: "7shifts",
    slug: "7shifts",
    reviewHref: SHIFTS_REVIEW,
    logoSrc: SHIFTS_LOGO,
    visitUrl: "https://www.7shifts.com/",
    bestForSummary,
    rating: "4.2",
    startingPrice: "$0 for 1 location, or $39.99/location/mo billed annually",
  };
}

const GUIDES = {
  restaurants: { label: "Scheduling software for restaurants", href: "/scheduling/guides/how-scheduling-software-helps-restaurants" },
  payrollLink: { label: "How scheduling software connects to payroll", href: "/scheduling/guides/how-scheduling-software-integrates-with-payroll" },
  labor: { label: "How scheduling affects labor cost", href: "/scheduling/guides/how-scheduling-software-affects-labor-costs" },
  shifts: { label: "How shift scheduling software works", href: "/scheduling/guides/how-shift-scheduling-software-works" },
  multi: { label: "Multi-location scheduling", href: "/scheduling/guides/multi-location-scheduling-explained" },
  laws: { label: "Employee scheduling laws to check", href: "/scheduling/guides/employee-scheduling-laws-businesses-should-know" },
  workforce: { label: "What workforce scheduling is", href: "/scheduling/guides/what-is-workforce-scheduling" },
  freePaid: { label: "Free vs paid scheduling software", href: "/scheduling/guides/free-vs-paid-scheduling-software" },
  staffVsGuests: { label: "Employee scheduling vs appointment booking", href: "/scheduling/guides/appointment-scheduling-vs-employee-scheduling" },
  restaurantPayroll: { label: "Payroll software for restaurants", href: "/payroll/best-for/restaurants" },
};

const SIBLINGS = {
  homebase: { label: "7shifts vs Homebase", href: getSchedulingCompareUrl("7shifts-vs-homebase") },
  hotschedules: { label: "7shifts vs HotSchedules", href: getSchedulingCompareUrl("7shifts-vs-hotschedules") },
  deputy: { label: "7shifts vs Deputy", href: getSchedulingCompareUrl("7shifts-vs-deputy") },
  whenIWork: { label: "7shifts vs When I Work", href: getSchedulingCompareUrl("7shifts-vs-when-i-work") },
};

function others(except: keyof typeof SIBLINGS) {
  return (Object.keys(SIBLINGS) as (keyof typeof SIBLINGS)[])
    .filter((key) => key !== except)
    .map((key) => SIBLINGS[key]);
}

const SQUARE_ALT = {
  name: "Square Appointments",
  href: getSchedulingReviewUrl("square-appointments"),
  logoSrc: "/Logos/square.jpeg",
  description: "Guest booking for a shop already on Square. It does not build the hourly staff rota or a restaurant labor budget.",
};

export const workforceSchedulingComparisons: [string, ComparisonTemplateProps][] = [
  [
    "7shifts-vs-homebase",
    {
      productA: shifts("Restaurant schedules, a time clock, labor tools, and US payroll priced per location."),
      productB: {
        name: "Homebase",
        slug: "homebase",
        reviewHref: HOMEBASE_REVIEW,
        logoSrc: "/Logos/homebase.jpeg",
        visitUrl: "https://www.joinhomebase.com/",
        bestForSummary: "Hourly-team scheduling and a basic time clock, with a free plan for one small location.",
        startingPrice: "$0 for 1 location, or $24/location/mo billed annually",
      },
      categoryHref: "/scheduling",
      categoryLabel: "Scheduling",
      pageHeading: "7shifts vs Homebase (2026): Pricing for Small Restaurants",
      seoTitle: "7shifts vs Homebase (2026): Pricing for Small Restaurants | BeltStack",
      seoDescription:
        "Compare 7shifts vs Homebase on free plans, per-location pricing, time clocks, restaurant labor tools, tip management, and US payroll add-on cost.",
      summaryParagraph:
        "7shifts and Homebase both schedule hourly teams and can add US payroll. 7shifts is built for restaurants: POS sales, tips, and a labor budget sit next to the rota. Homebase is built for small hourly businesses, and its free plan includes a basic time clock for one location and up to 10 people.",
      quickRecommendationA:
        "Choose 7shifts if the schedule should follow restaurant sales, tips, and a named POS, and you can pay per location once the team outgrows the free Comp plan.",
      quickRecommendationB:
        "Choose Homebase if you want a free schedule and basic clock for one site of 10 or fewer people, or a lower per-location fee for a simple hourly team.",
      quickVerdictHeading: "Quick verdict",
      quickVerdictSub: "Restaurant labor tools against a broader hourly-team app.",
      quickVerdictParagraphs: [
        "Homebase is the cheaper way to publish a weekly rota and collect punches when the team is small and the work is not restaurant-specific. The Basic plan is $0 for one location and up to 10 employees, and that plan includes basic scheduling, basic time tracking, messaging, and a POS connection. A new account also gets 14 days of the All-in-One plan without a card. Paid locations are $30, $70, or $120 a month, or 20% less on annual billing.",
        "7shifts Comp is also free, for one location and up to 15 employees, but that plan stops at the schedule, availability, time off, and one-way announcements. Team chat and the time clock start on Essentials, at $44.99 per location each month or $39.99 billed annually, up to 30 employees. Pro, at $89.99 or $79.99 annually, adds labor cost and stops at 60 employees. Premium, at $149.99 or $134.99 annually, adds tip management, task lists, an hourly labor forecast, and US payroll in the subscription.",
        "Payroll is a separate meter on both products, and both sell it in the United States. Homebase lists $49 a month plus $6 per employee paid on any plan, with a $29 payroll base for teams of up to five. 7shifts lists $39.99 per location plus $6 per employee paid on Essentials and Pro. On Premium the location payroll fee is included and the $6 per employee remains. Neither product is the right payroll tool outside the US.",
      ],
      researchNote:
        "Plan prices were checked on the vendors' pricing pages in December 2026. Promotions, including Homebase's limited payroll offer, are not included in the examples. The 7shifts review and the Homebase review cover each card in full.",
      decisionGuideAHeading: "Choose 7shifts if",
      decisionGuideBHeading: "Choose Homebase if",
      decisionGuideA: [
        "Managers staff from POS sales, not from a generic weekly grid.",
        "Tip pools, instant tip payouts, or a manager log are part of the weekly close.",
        "The team is a restaurant, cafe, or bar, and the POS is one 7shifts already connects.",
      ],
      decisionGuideB: [
        "One location has 10 or fewer people and a basic clock is enough.",
        "You want messaging and shift trades before you pay for a plan.",
        "The business is retail, services, or a simple hourly team, not a full restaurant labor desk.",
      ],
      decisionGuideNeither: [
        "You need a guest reservation book or a register. Neither product replaces a POS.",
        "Payroll has to run outside the United States.",
      ],
      featureComparisonSub: "What changes the weekly schedule and the payroll file.",
      featureComparison: [
        { feature: "Free plan", productA: "1 location, up to 15 people. No team chat or time clock.", productB: "1 location, up to 10 people, with a basic clock and messaging.", supportA: "partial", supportB: "supported", stronger: "B" },
        { feature: "Time clock", productA: "Essentials and above, on a tablet, phone, computer, or POS.", productB: "Basic clock on the free plan. GPS and overtime controls on paid plans.", supportA: "partial", supportB: "supported", stronger: "B" },
        { feature: "Labor forecast", productA: "Hourly forecast and labor recommendations on Premium.", productB: "Sales and labor targets on paid plans. Not on Basic.", supportA: "partial", supportB: "partial" },
        { feature: "Team communication", productA: "Team chat on Essentials. Comp is one-way announcements.", productB: "Messaging is on the free plan.", supportA: "partial", supportB: "supported", stronger: "B" },
        { feature: "US payroll", productA: "Included on Premium, still $6 per employee. Otherwise $39.99 per location plus $6.", productB: "$49 a month plus $6 per employee on any plan. $29 base for teams up to 5.", supportA: "partial", supportB: "partial" },
        { feature: "Tip management", productA: "Included on Premium, or $49.99 per location plus $1 per instant payout.", productB: "Tip Manager is $25 per location.", supportA: "partial", supportB: "partial" },
        { feature: "Restaurant POS", productA: "Toast, Square, Clover, TouchBistro, Lightspeed, SpotOn, and Shift4.", productB: "A POS connection is on every plan, including Basic. Confirm your register.", supportA: "supported", supportB: "supported", stronger: "A" },
        { feature: "Where it fits", productA: "Restaurants that staff against sales.", productB: "Small hourly teams that want a low or $0 start.", supportA: "text", supportB: "text" },
      ],
      pricingComparison:
        "Both products charge the scheduling subscription per location and charge payroll per employee on top. The bills diverge on the free plan and on how fast restaurant tools appear.",
      pricingComparisonParagraphs: [
        "Homebase Basic is $0 for one location and up to 10 employees. Essentials is $30 per location each month, Plus is $70, and All-in-One is $120. Annual billing is 20% off, so those paid plans are $24, $56, and $96. Paid plans do not cap the employee count. A second address is another location. The 14-day trial is All-in-One, with no card. A limited offer can include payroll or Plus for a few months. The figures below use the list price, not that offer.",
        "7shifts Comp is $0 for one location and up to 15 employees. Essentials is $44.99 a month or $39.99 billed annually, up to 30 employees. Pro is $89.99 or $79.99 annually, up to 60 employees. Premium is $149.99 or $134.99 annually. Each additional restaurant is another subscription. There is a 14-day Pro trial with no card.",
        "Payroll, checked in December 2026, is US-only on both. Homebase is $49 a month plus $6 per employee paid, on any scheduling plan, or a $29 payroll base when the team being paid is five or fewer. 7shifts is $39.99 per location plus $6 per employee paid on Essentials and Pro. Premium includes that location fee and still charges $6 per employee. Tip Manager is $25 per Homebase location. 7shifts tip management is $49.99 per location, or included on Premium, plus $1 for each instant payout.",
        "Monthly list prices for a US team that needs a schedule and a time clock, with every listed employee paid that month: one site and 10 people is $0 on Homebase Basic, or $44.99 on 7shifts Essentials. Add payroll and those bills are $109 and $144.98. One site and 25 people is $30 versus $44.99, or $229 versus $234.98 with payroll. Three sites of 25 are $589 on Homebase Essentials plus payroll, $704.94 on 7shifts Essentials plus payroll, and $899.97 on 7shifts Premium plus the per-employee payroll fee. Taxes and limited-time offers are not in those totals.",
      ],
      prosConsA: {
        pros: [
          "The schedule, POS sales, tips, and labor cost are aimed at restaurants.",
          "Comp covers 15 people, five more than Homebase Basic.",
          "Toast, Square, Clover, and several other restaurant registers are documented connections.",
        ],
        cons: [
          "The free plan does not include the time clock or team chat.",
          "Essentials costs more per location than Homebase Essentials.",
          "Payroll is a US product, and the per-employee fee remains even on Premium.",
        ],
      },
      prosConsB: {
        pros: [
          "Basic includes a clock and messaging for one location of up to 10 people.",
          "Paid plans do not cap headcount, and annual billing takes 20% off.",
          "Payroll can be added to the free plan, including a lower base for teams of five or fewer.",
        ],
        cons: [
          "Restaurant forecasting, tip pools, and POS labor math are thinner than 7shifts.",
          "A second location cannot stay on the free plan.",
          "The labor and HR tools that restaurants often want sit on Plus or All-in-One.",
        ],
      },
      bestFor: [
        { heading: "Best for a cafe with 10 or fewer people", body: "Homebase Basic can publish shifts and collect punches at $0. 7shifts Comp can publish the schedule for up to 15 people, then the clock moves the account to Essentials." },
        { heading: "Best for a restaurant that staffs to sales", body: "7shifts is the fit when Toast, Square, or another supported POS should feed the labor budget, and when tips are part of the pay week. That is Premium, or Essentials plus the tip add-on, not the free plan." },
        { heading: "Best for a simple hourly team that is not a restaurant", body: "Homebase is the broader small-business tool. A retail counter or a service crew does not need 7shifts' restaurant labor desk." },
      ],
      alternatives: [
        { name: "7shifts", href: SHIFTS_REVIEW, logoSrc: SHIFTS_LOGO, description: "Our review of 7shifts pricing, the restaurant time clock, POS connections, and US payroll." },
        SQUARE_ALT,
      ],
      faqs: [
        { q: "Is 7shifts or Homebase better for a small restaurant?", a: "Homebase is the better buy when one site has 10 or fewer people and a basic clock is enough, because that fits the free plan. 7shifts is the better buy when managers staff from POS sales, run tip pools, or need the labor forecast on Premium." },
        { q: "Which is cheaper for 25 employees at one restaurant?", a: "On monthly list prices, Homebase Essentials is $30 per location and 7shifts Essentials is $44.99, and 25 people fits under the 7shifts cap of 30. With US payroll, the worked examples are about $229 for Homebase and $234.98 for 7shifts Essentials. Premium 7shifts costs more because tips and the forecast are in that plan." },
        { q: "Do 7shifts and Homebase include payroll?", a: "Not in the scheduling price. Both sell US payroll. Homebase is $49 a month plus $6 per employee paid, or a $29 base for up to five people. 7shifts is $39.99 per location plus $6 per employee on Essentials and Pro. Premium includes the location fee and still charges $6 per employee." },
        { q: "Which has the better free plan?", a: "Homebase Basic includes a basic time clock and messaging for up to 10 people. 7shifts Comp allows up to 15 people but does not include the clock or team chat. A team that only needs a rota can use either. A team that must punch in should compare Homebase Basic with 7shifts Essentials, not with Comp." },
        { q: "Can either one run several restaurant locations?", a: "Yes. Each address is another location subscription. Homebase requires a paid plan once you add a second location. 7shifts bills each location on its own plan." },
      ],
      sidebarWinners: [
        { label: "Better free plan if you need a clock", winner: "B" },
        { label: "Better restaurant labor desk", winner: "A" },
      ],
      moreComparisons: others("homebase"),
      relevantTradeLinks: [GUIDES.restaurants, GUIDES.payrollLink, GUIDES.labor, GUIDES.freePaid, GUIDES.restaurantPayroll],
      heroCallouts: [
        { label: "Better starting clock", winner: "B", reason: "Homebase Basic includes a basic time clock for one site of up to 10 people." },
        { label: "Better for restaurant sales and tips", winner: "A", reason: "7shifts connects the rota to POS sales, tips, and a labor forecast on the higher plans." },
        { label: "Closer payroll bill at 25 people", winner: "B", reason: "At one site of 25, the monthly payroll stack is only a few dollars apart, and Homebase's location fee is lower." },
      ],
    },
  ],
  [
    "7shifts-vs-hotschedules",
    {
      productA: shifts("Published per-location pricing for independent restaurants that want to start without a sales quote."),
      productB: {
        name: "HotSchedules",
        slug: "hotschedules",
        reviewHref: HOTSCHEDULES_REVIEW,
        logoSrc: "/Logos/fourth.jpeg",
        visitUrl: "https://www.fourth.com/product/hotschedules",
        bestForSummary: "Workforce scheduling and labor management from Fourth. The logo is Fourth's. Payroll, hiring, and inventory are separate products.",
        startingPrice: "Custom quote",
      },
      categoryHref: "/scheduling",
      categoryLabel: "Scheduling",
      pageHeading: "7shifts vs HotSchedules (2026): Fourth's Scheduling Product",
      seoTitle: "7shifts vs HotSchedules (2026): Fourth's Scheduling Product | BeltStack",
      seoDescription:
        "7shifts vs HotSchedules, also searched as 7shifts vs Fourth. HotSchedules is Fourth's scheduling and labor product. Payroll, hiring, and inventory are quoted separately.",
      summaryParagraph:
        "This is 7shifts vs HotSchedules. HotSchedules is the workforce scheduling and labor management product offered by Fourth, which is why the card uses Fourth's logo. A search for 7shifts vs Fourth lands in the same place: the comparison is the scheduling product, not Fourth's payroll, hiring, or inventory stack. 7shifts publishes a per-location price. HotSchedules is sold by quote.",
      quickRecommendationA:
        "Choose 7shifts if you want a published price, a free plan for one location, and restaurant scheduling you can start without a Fourth implementation.",
      quickRecommendationB:
        "Choose HotSchedules if a restaurant group wants Fourth to quote that scheduling and labor product, and you will read the order before treating payroll or hiring as included.",
      quickVerdictSub: "7shifts against HotSchedules, the scheduling product Fourth sells.",
      relationshipContext: {
        heading: "HotSchedules and the rest of Fourth",
        paragraphs: [
          "HotSchedules is a workforce scheduling and labor management product offered by Fourth. Fourth's HotSchedules page describes schedules built from sales and labor data, staffing matched to demand, mobile updates, labor-law alerts, and POS connections that include PAR POS, Toast, Oracle Micros, and NCR Aloha. The logo on this page is Fourth's because Fourth is the provider. The product name on the comparison is still HotSchedules.",
          "Fourth's broader restaurant stack is not the standard HotSchedules subscription. Fourth HR & Payroll is a separate solution, and Fourth says it connects to HotSchedules scheduling and to WebClock for time and attendance. PeopleMatter is the separate hiring and onboarding product. MacromatiX is the separate inventory product. In April 2025 Fourth announced the Restaurant Operations Suite, which bundles HotSchedules Workforce Management, Fourth HR & Payroll, and MacromatiX, with Fourth iQ as the AI layer. Instant tip payouts and earned wage access appear on the HotSchedules marketing page. Fourth ties earned wage access to Fuego and to payroll. Those pay tools, WebClock, iQ, and the suite are extra lines to confirm in the order. They are not assumed features of HotSchedules.",
        ],
      },
      quickVerdictParagraphs: [
        "7shifts can be bought from the pricing page. Comp is free for one location and 15 people. Essentials, Pro, and Premium are $44.99, $89.99, and $149.99 per location each month, or 10% less billed annually. Pro stops at 60 employees. The time clock starts on Essentials. Labor cost starts on Pro. The hourly forecast, tip management, and US payroll in the subscription start on Premium. A second restaurant is another location fee.",
        "HotSchedules does not publish that kind of card. Fourth's product page describes the scheduling and labor jobs: sales and labor data, demand-based staffing, mobile updates, and labor-law alerts. The same page also talks about hiring, payroll, tip payouts, and earned wages. Fourth's suite and HR pages sell those as products that sit beside HotSchedules. A quote can be HotSchedules alone, or HotSchedules plus WebClock, Fourth iQ, HR and payroll, PeopleMatter, or MacromatiX. The price, the implementation, and the module list are in the order. A blog estimate is not the price.",
        "For one independent restaurant, the missing price is the decision. You can model 7shifts before you talk to anyone. You cannot model HotSchedules until Fourth sends a quote. For a group that already wants enterprise forecasting, shared labor rules, and a vendor-led rollout, the quote is the normal way to buy, and HotSchedules has been aimed at that operator for longer than 7shifts has.",
      ],
      researchNote:
        "7shifts prices were checked on its plans page in December 2026. Fourth's HotSchedules, HR and payroll, PeopleMatter, and Restaurant Operations Suite pages were checked the same month. None of them lists a HotSchedules subscription price. The HotSchedules review covers the quoted product and keeps Fourth's other products separate.",
      decisionGuideAHeading: "Choose 7shifts if",
      decisionGuideBHeading: "Choose HotSchedules if",
      decisionGuideA: [
        "You need a number for one to a handful of locations before you book a demo.",
        "A free plan or a 14-day Pro trial is how you want to start.",
        "US payroll, tips, and the POS connection should be understandable from the public plan list.",
      ],
      decisionGuideB: [
        "A restaurant group wants Fourth to quote HotSchedules for scheduling, labor rules, and a multi-site rollout.",
        "You may add Fourth payroll, PeopleMatter, or inventory later, and you want those named as separate lines.",
        "A demo and an order are an acceptable way to buy. You will not assume the marketing page is the subscription.",
      ],
      decisionGuideNeither: [
        "You want guest reservations or a register. Both products sit beside the POS.",
        "You need a firm HotSchedules budget and Fourth will not quote your location count.",
      ],
      featureComparisonSub: "Restaurant labor, without assuming every Fourth module is included.",
      featureComparison: [
        { feature: "Published price", productA: "Free, then $44.99 to $149.99 per location each month.", productB: "Quote. No public subscription card.", supportA: "supported", supportB: "none", stronger: "A" },
        { feature: "Restaurant scheduling", productA: "Roles, trades, open shifts, and availability. Templates on Essentials.", productB: "HotSchedules builds schedules from sales and labor data. That is the product this page compares.", supportA: "supported", supportB: "supported" },
        { feature: "Labor forecast", productA: "Labor cost on Pro. Hourly forecast and recommendations on Premium.", productB: "HotSchedules markets demand-based staffing. Fourth iQ is the suite's AI layer. Confirm it is in the order.", supportA: "partial", supportB: "partial" },
        { feature: "Time clock", productA: "Essentials and above.", productB: "Fourth names WebClock as the time-and-attendance product that connects to HotSchedules. Confirm it is included.", supportA: "supported", supportB: "partial" },
        { feature: "Payroll", productA: "US payroll on Premium, or a per-location fee plus $6 per employee.", productB: "Fourth HR & Payroll is a separate solution that can connect to HotSchedules. It is not the scheduling subscription.", supportA: "supported", supportB: "partial", stronger: "A" },
        { feature: "Tips", productA: "Tip management on Premium, or a per-location add-on.", productB: "The HotSchedules page mentions tip payouts and earned wages. Fourth ties earned wage access to Fuego and payroll. Confirm the module.", supportA: "supported", supportB: "partial" },
        { feature: "POS connection", productA: "Toast, Square, Clover, TouchBistro, Lightspeed, SpotOn, and Shift4.", productB: "Fourth lists PAR POS, Toast, Oracle Micros, and NCR Aloha on the HotSchedules page. Confirm the connector.", supportA: "supported", supportB: "supported" },
        { feature: "How you start", productA: "Card or a no-card trial.", productB: "Demo and an order. The order should name HotSchedules apart from payroll, PeopleMatter, and inventory.", supportA: "supported", supportB: "partial", stronger: "A" },
      ],
      pricingComparison:
        "Only 7shifts can be priced from a public page. A HotSchedules comparison that invents a monthly fee would be fiction.",
      pricingComparisonParagraphs: [
        "7shifts bills each location. Comp is free up to 15 employees. Essentials is $44.99 a month or $39.99 billed annually, up to 30 employees. Pro is $89.99 or $79.99 annually, up to 60. Premium is $149.99 or $134.99 annually. Two Pro locations at the monthly rate are $179.98 before payroll, tips, or tasks. Three Essentials locations are 3 times $44.99, or $134.97, if each site stays within 30 employees.",
        "US payroll on 7shifts is $39.99 per location plus $6 per employee paid, unless the account is on Premium, which includes the location fee and still charges $6 per employee. Tip management is $49.99 per location, or included on Premium. Toast may charge its own $50 per location for integration access. That Toast fee is not a 7shifts charge.",
        "HotSchedules has no public subscription card. Budget the quote for the HotSchedules scheduling and labor product first. Then ask, as separate lines, whether the order adds WebClock, Fourth iQ, Fourth HR & Payroll, PeopleMatter, MacromatiX, or Fuego. A promotion that pairs HotSchedules with a payroll contract is still a quote, and the price after the promotion belongs in that quote. There is no honest 10-person or 25-person HotSchedules total until Fourth sends the number.",
        "Put that order next to the 7shifts plan that contains the same jobs. Scheduling alone is not the same bill as scheduling plus a clock, a forecast, tips, and payroll. For an independent site, 7shifts Essentials is $44.99 if you need the clock, Pro is $89.99 if you need labor cost, and Premium is $149.99 if you want the forecast, tips, and US payroll in the subscription. Ask Fourth what the first year of HotSchedules costs, including implementation, and which of those jobs are actually in the HotSchedules line.",
      ],
      prosConsA: {
        pros: [
          "The price, employee caps, and add-ons are public.",
          "An independent restaurant can start on a trial or a free plan.",
          "US payroll and tip management have published fees.",
        ],
        cons: [
          "A large group multiplies the location fee until it asks for enterprise pricing.",
          "The forecast and tip tools are not on the cheaper paid plans.",
          "Pro stops at 60 employees on that plan.",
        ],
      },
      prosConsB: {
        pros: [
          "HotSchedules is built for restaurant scheduling and labor at multi-unit scale.",
          "Fourth can add payroll, hiring, and inventory later, as named products.",
          "The POS list on the HotSchedules page includes Toast, PAR POS, Oracle Micros, and NCR Aloha.",
        ],
        cons: [
          "There is no public HotSchedules subscription price.",
          "The marketing page mixes HotSchedules with payroll, hiring, tips, and inventory. Those are not the standard subscription.",
          "A small restaurant cannot see the cost without a sales conversation and an implementation quote.",
        ],
      },
      bestFor: [
        { heading: "Best for an independent restaurant", body: "7shifts. You can price one location, try Pro for 14 days, and add payroll or tips only if the plan you picked does not already include them." },
        { heading: "Best for a restaurant group buying HotSchedules", body: "HotSchedules. The fit is a buyer who wants Fourth to quote scheduling, labor rules, and supported POS connections across sites, and who will keep payroll, PeopleMatter, and MacromatiX off that line unless the order adds them." },
        { heading: "Best if you are already on Fourth payroll", body: "Ask for HotSchedules as its own line on the order. A bundle that includes scheduling is only a discount if the renewal price, and the products in it, are ones you meant to buy." },
      ],
      alternatives: [
        { name: "7shifts", href: SHIFTS_REVIEW, logoSrc: SHIFTS_LOGO, description: "Our review of the published 7shifts plans, POS connections, and US payroll fees." },
        SQUARE_ALT,
      ],
      faqs: [
        { q: "Is this 7shifts vs Fourth or 7shifts vs HotSchedules?", a: "Both searches belong on this page. HotSchedules is the workforce scheduling and labor product offered by Fourth. Fourth HR & Payroll, PeopleMatter, MacromatiX, and the Restaurant Operations Suite are wider Fourth products. This comparison does not treat that whole stack as HotSchedules." },
        { q: "How much does HotSchedules cost compared with 7shifts?", a: "7shifts publishes location prices from $0 to $149.99 a month. HotSchedules does not publish a subscription price. Compare Fourth's quote for HotSchedules with the 7shifts plan that includes the same clock, forecast, tips, and payroll. Add Fourth's other products only if the order includes them." },
        { q: "Which is better for a single restaurant?", a: "7shifts. An independent site can start from the price card. HotSchedules asks you to request a demo before you know the fee." },
        { q: "Which is better for a franchise or multi-unit group?", a: "HotSchedules is built for that sale when you want a vendor-led labor rollout. 7shifts can cover several locations by repeating the location fee, and larger groups should ask 7shifts for enterprise pricing rather than assuming the card rate holds." },
        { q: "Does HotSchedules include payroll?", a: "Fourth sells HR and payroll as a separate solution that can connect to HotSchedules. The HotSchedules marketing page discusses pay, but that is not proof the scheduling subscription includes payroll, tax filing, or benefits. 7shifts payroll is a US add-on, and Premium includes the location fee aside from the $6 per employee paid." },
      ],
      sidebarWinners: [
        { label: "Better when you need a price today", winner: "A" },
        { label: "Better for a quoted multi-unit rollout", winner: "B" },
      ],
      moreComparisons: others("hotschedules"),
      relevantTradeLinks: [GUIDES.restaurants, GUIDES.multi, GUIDES.workforce, GUIDES.labor, GUIDES.restaurantPayroll],
      heroCallouts: [
        { label: "Better published price", winner: "A", reason: "7shifts lists every plan. HotSchedules is sold by quote." },
        { label: "Better quoted restaurant scheduler", winner: "B", reason: "HotSchedules is the Fourth product to quote for multi-unit scheduling and labor. It is not Fourth's entire suite." },
        { label: "Clearer payroll line", winner: "A", reason: "7shifts publishes the US payroll fee. Fourth payroll is a separate product." },
      ],
    },
  ],
  [
    "7shifts-vs-deputy",
    {
      productA: shifts("Restaurant labor priced per location, with a free plan for one small site."),
      productB: {
        name: "Deputy",
        slug: "deputy",
        reviewHref: DEPUTY_REVIEW,
        logoSrc: "/Logos/debuty.jpeg",
        visitUrl: "https://www.deputy.com/",
        bestForSummary: "Cross-industry scheduling and time tracking, priced per user, with labor tools on Core.",
        startingPrice: "From $5/user/mo",
      },
      categoryHref: "/scheduling",
      categoryLabel: "Scheduling",
      pageHeading: "7shifts vs Deputy (2026): Location Price or Per User",
      seoTitle: "7shifts vs Deputy (2026): Scheduling, Labor, and Price | BeltStack",
      seoDescription:
        "Compare 7shifts vs Deputy on scheduling, time clocks, labor forecasting, compliance tools, POS, and payroll. See how per-location and per-user pricing diverge.",
      summaryParagraph:
        "7shifts prices a restaurant location. Deputy prices every user, including managers. Deputy is a workforce platform for many industries, with auto-scheduling and demand forecasting on Core. 7shifts is the restaurant product, with POS sales, tips, and US payroll arranged around the dining-room schedule.",
      quickRecommendationA:
        "Choose 7shifts if you run restaurants, want POS sales in the labor budget, and would rather pay per location than per person.",
      quickRecommendationB:
        "Choose Deputy if the workforce is mixed or not only restaurants, and you want per-user scheduling, a time clock, and Core's forecasting tools.",
      quickVerdictSub: "A restaurant location fee against a per-user workforce platform.",
      quickVerdictParagraphs: [
        "Deputy's pricing page lists Lite at $5 per user per month, Core at $6.50, and Pro at $9, in US dollars before tax, billed up front or in monthly installments. Lite includes scheduling, timesheets, a time clock, shift swaps, leave, messaging, and labor-law compliance tools. Core adds auto-scheduling, demand forecasting, labor budgets, and biometric clocking. Pro adds location hierarchies, pay centers, and SSO. Monthly Lite, Core, and Pro invoices have a $30 minimum. There is no free plan. Lite and Core offer a trial. Adding a user bills the full month, and archiving a user does not refund that month.",
        "7shifts bills the location. Comp is free for one site and 15 people, without the clock. Essentials is $44.99 a month, up to 30 employees, and includes the clock. Pro is $89.99, up to 60 employees, and includes labor cost. Premium is $149.99 and includes the hourly forecast, tips, and US payroll in the subscription. A busy site with 40 hourly people is still one Essentials or Pro location. On Deputy those 40 people are 40 users, and a manager login counts too.",
        "Compliance tools on either product are aids. Deputy's labor-law features and 7shifts' labor compliance tools do not, by themselves, make a schedule legal. Breaks, minors, and predictive-scheduling rules still have to match the city where the restaurant operates. Payroll is also narrower than the scheduling product: 7shifts payroll is US-only, and Deputy Payroll enabled by Paycor is sold on annual Core and Pro plans in the US.",
      ],
      researchNote:
        "Deputy prices were taken from deputy.com/pricing in December 2026, excluding tax. 7shifts prices were taken from its plans page. The $30 Deputy minimum applies to monthly invoices. The Deputy review covers the per-user cards and the payroll add-on.",
      decisionGuideAHeading: "Choose 7shifts if",
      decisionGuideBHeading: "Choose Deputy if",
      decisionGuideA: [
        "The business is a restaurant and the POS should feed sales into the schedule.",
        "Headcount inside a location cap would make a per-user bill the larger number.",
        "Tip management and a restaurant-specific US payroll fee are part of the decision.",
      ],
      decisionGuideB: [
        "You schedule restaurants plus other hourly teams, or you are not a restaurant at all.",
        "You want auto-scheduling, demand forecasting, and labor budgets on Core.",
        "A per-user price is easier to explain than a location plan with employee caps.",
      ],
      decisionGuideNeither: [
        "You need the software to guarantee wage-and-hour compliance. Neither product can do that.",
        "You need payroll outside the United States from these two payroll add-ons.",
      ],
      featureComparisonSub: "Scheduling depth, and which plan actually includes it.",
      featureComparison: [
        { feature: "Price shape", productA: "Per location. Caps of 15, 30, and 60 employees on Comp, Essentials, and Pro.", productB: "Per user. Lite $5, Core $6.50, Pro $9. $30 minimum on monthly invoices.", supportA: "text", supportB: "text" },
        { feature: "Free plan", productA: "One location, 15 people, without the clock.", productB: "No free plan. Trial on Lite and Core.", supportA: "supported", supportB: "none", stronger: "A" },
        { feature: "Time clock", productA: "Essentials and above.", productB: "Included on Lite, including geofencing. Biometrics on Core.", supportA: "partial", supportB: "supported", stronger: "B" },
        { feature: "Auto-scheduling and forecast", productA: "Labor cost on Pro. Hourly forecast on Premium.", productB: "Auto-scheduling, demand forecasting, and labor budgets on Core.", supportA: "partial", supportB: "supported", stronger: "B" },
        { feature: "Compliance tools", productA: "Labor compliance tools on Pro. They do not replace a legal review.", productB: "Labor-law tools on Lite. Advanced tools on Core. They do not replace a legal review.", supportA: "partial", supportB: "supported", stronger: "B" },
        { feature: "Payroll", productA: "US payroll. Premium includes the location fee. Otherwise $39.99 per location plus $6 per employee.", productB: "Deputy Payroll enabled by Paycor: $8 per user plus a $49 base, on annual Core and Pro in the US. The fee can vary.", supportA: "supported", supportB: "partial" },
        { feature: "Tips and restaurant POS", productA: "Tip management and a named restaurant POS list.", productB: "A general workforce platform. Confirm the POS connector. It is not a tip-pool product in the plan list.", supportA: "supported", supportB: "partial", stronger: "A" },
        { feature: "Multi-site", productA: "Each restaurant is another location subscription.", productB: "Location hierarchies and pay centers on Pro.", supportA: "supported", supportB: "supported" },
      ],
      pricingComparison:
        "A 7shifts location stays one fee as the roster grows, until it hits the plan cap. Deputy's fee grows with every user, and managers are users.",
      pricingComparisonParagraphs: [
        "Deputy's displayed rates are $5, $6.50, and $9 per user per month before tax. The pricing FAQ sets a $30 minimum on monthly Lite, Core, and Pro invoices from September 2025. SMS sent through Deputy is extra, at 1 cent USD per 160 characters in the US. New and archived users are billed for the full month. Annual plans are paid up front, and Deputy says you cannot drop the user count mid-contract for a refund.",
        "Deputy Payroll enabled by Paycor is listed at $8 per user per month plus a $49 monthly base, on annual Core and Pro plans in the United States. The page also says the base and the per-employee fee vary by business size, so treat $8 and $49 as the published card, then read the quote. HR is a separate $2 per user. Messaging+ is $1.95 and Analytics+ is $1.50.",
        "7shifts Essentials at $44.99 already includes the clock for up to 30 employees at one site. Deputy Lite at $5 is $50 for 10 users and $150 for 30 users, before the manager logins that also count. Core, which is the plan with forecasting, is $65 for 10 users, $162.50 for 25, and $487.50 for 75. Three 7shifts Essentials locations of 25 people are $134.97. The same 75 people on Deputy Core are $487.50 before payroll. The per-user model is the one that gets more expensive as the dining room fills in.",
        "Add the published US payroll cards and the gap changes shape. Deputy Core plus Payroll for 10 users is $65 plus $49 plus $80, or $194, and Deputy says that payroll fee can vary by business size. 7shifts Essentials plus payroll for those 10 people is $144.98. Forecasting is the Core plan on Deputy and the Premium plan on 7shifts, so do not compare Deputy Lite with 7shifts Premium.",
      ],
      prosConsA: {
        pros: [
          "One restaurant location does not get more expensive just because Saturday adds staff, until the plan cap.",
          "POS sales, tips, and restaurant payroll are part of the product design.",
          "Comp is a real $0 plan for a 15-person site that does not need the clock yet.",
        ],
        cons: [
          "Auto-scheduling and the hourly forecast are not on the entry paid plan.",
          "Employee caps force a plan change at 15, 30, and 60.",
          "It is the wrong product for a non-restaurant hourly team.",
        ],
      },
      prosConsB: {
        pros: [
          "The clock, messaging, and labor-law tools start on Lite.",
          "Core adds auto-scheduling, forecasting, and labor budgets.",
          "The same account can schedule teams that are not restaurants.",
        ],
        cons: [
          "Every manager and employee is a user, and a partial month still bills the full user.",
          "There is no free plan, and monthly invoices have a $30 floor.",
          "Restaurant tip pools and a named POS labor feed are not the center of the plan list.",
        ],
      },
      bestFor: [
        { heading: "Best for a restaurant that will add hourly staff", body: "7shifts. A location fee stays put while the roster grows inside the cap. Deputy rebills the larger headcount, including managers." },
        { heading: "Best for auto-scheduling across industries", body: "Deputy Core. Forecasting and labor budgets are listed there, and the product is not limited to restaurants." },
        { heading: "Best for a 10-person site that only needs a clock", body: "The bills are close. Deputy Lite is $50 for 10 users. 7shifts Essentials is $44.99 and is the restaurant-specific option. Homebase, not Deputy, is the one with a $0 clock for that size." },
      ],
      alternatives: [
        { name: "7shifts", href: SHIFTS_REVIEW, logoSrc: SHIFTS_LOGO, description: "Restaurant scheduling, the plan caps, and the US payroll fee, in the 7shifts review." },
        SQUARE_ALT,
      ],
      faqs: [
        { q: "Is Deputy or 7shifts cheaper as the team grows?", a: "7shifts is cheaper once the headcount is large and still inside the location cap, because the fee is per location. Deputy is priced per user. At the published Core rate, 75 users are $487.50 a month before payroll. Three 7shifts Essentials locations of 25 are $134.97." },
        { q: "Does Deputy include payroll?", a: "Deputy Payroll enabled by Paycor is an add-on on annual Core and Pro plans in the US. The card lists $8 per user plus a $49 base, and Deputy says that fee varies by business size. 7shifts payroll is also US-only and is priced at $39.99 per location plus $6 per employee, or included on Premium aside from the $6." },
        { q: "Which has stronger labor forecasting?", a: "Deputy lists demand forecasting, auto-scheduling, and labor budgets on Core. 7shifts lists labor cost on Pro and the hourly forecast on Premium. Buy the plan that actually contains the forecast, not the brand that mentions it." },
        { q: "Do their compliance tools make the schedule legal?", a: "No. Both publish labor-rule tools. A manager still has to match breaks, minors, overtime, and any predictive-scheduling ordinance to the workplace." },
        { q: "Which is better for several restaurant locations?", a: "7shifts bills each location. Deputy Pro adds location hierarchies and pay centers, and still bills every user at every site. A group with many hourly people usually pays less on the location model. A group that wants Deputy's hierarchy and forecasting should price Pro per user before it signs." },
      ],
      sidebarWinners: [
        { label: "Better per-person forecast tools", winner: "B" },
        { label: "Better restaurant location price", winner: "A" },
      ],
      moreComparisons: others("deputy"),
      relevantTradeLinks: [GUIDES.restaurants, GUIDES.laws, GUIDES.shifts, GUIDES.labor, GUIDES.payrollLink],
      heroCallouts: [
        { label: "Better forecasting on the mid plan", winner: "B", reason: "Deputy Core lists auto-scheduling, demand forecasting, and labor budgets." },
        { label: "Better when headcount climbs", winner: "A", reason: "7shifts stays a location fee inside the plan cap. Deputy bills every user." },
        { label: "Better restaurant POS and tips", winner: "A", reason: "7shifts is built around restaurant registers and tip management." },
      ],
    },
  ],
  [
    "7shifts-vs-when-i-work",
    {
      productA: shifts("Restaurant scheduling, POS labor, tips, and US payroll, priced per location."),
      productB: {
        name: "When I Work",
        slug: "when-i-work",
        reviewHref: WHEN_I_WORK_REVIEW,
        logoSrc: "/Logos/wheniwork.jpeg",
        visitUrl: "https://wheniwork.com/pricing",
        bestForSummary: "General employee scheduling and messaging from $2.50 per user, for hourly teams in any industry.",
        startingPrice: "From $2.50/user/mo",
      },
      categoryHref: "/scheduling",
      categoryLabel: "Scheduling",
      pageHeading: "7shifts vs When I Work (2026): Restaurant Tools or a Simple Rota",
      seoTitle: "7shifts vs When I Work (2026): Restaurant or General Scheduling? | BeltStack",
      seoDescription:
        "Compare 7shifts vs When I Work on employee scheduling, shift swaps, time tracking, labor forecasting, payroll, POS integrations, and what a small restaurant actually needs.",
      summaryParagraph:
        "When I Work is general employee scheduling: open shifts, swaps, messaging, and a low per-user price. 7shifts is restaurant workforce software: the same weekly rota, plus POS sales, tips, and US payroll when the operation needs them. A simpler scheduler is the right buy when the restaurant does not need those extras.",
      quickRecommendationA:
        "Choose 7shifts if the restaurant should staff from sales, manage tips, or run US payroll in the same system as the schedule.",
      quickRecommendationB:
        "Choose When I Work if the job is a clear hourly rota, shift swaps, and team messaging, for a restaurant or any other hourly team.",
      quickVerdictSub: "When a general scheduler is enough, and when it is not.",
      quickVerdictParagraphs: [
        "When I Work's pricing page lists Essentials at $2.50 per user per month, Pro at $5, and Premium at $8. Essentials includes unlimited users, auto scheduling, templates, forecast tools, messaging, OpenShifts, shift swaps, and payroll and POS integrations. The FAQ says single-location teams start at $2.50 and multi-location businesses at $5, and that every plan includes time and attendance. There is no free plan. The trial is 14 days and includes the time clock, with no card. Enterprise is a quote. A Rippling payroll offer can include six free months. That offer is not a When I Work payroll product, and it is not the price after month six.",
        "7shifts costs more once you leave the free Comp plan, because the product is selling restaurant operations rather than a rota alone. The clock, chat, and templates are Essentials at $44.99 per location. Labor cost is Pro at $89.99. The hourly forecast, tip management, and US payroll in the subscription are Premium at $149.99. Ten employees at one site are one location fee, not 10 times a seat price. Twenty-five employees are still one Essentials fee if the clock is all you added.",
        "For a cafe that writes one schedule, lets people swap shifts, and exports hours to an accountant, When I Work is the proportional tool. For a dining room that already argues about sales per labor hour and pooled tips, 7shifts is doing a job When I Work does not center. Fewer restaurant features is not a defect if the restaurant does not use them.",
      ],
      researchNote:
        "When I Work prices were read from wheniwork.com/pricing in December 2026. The FAQ on that page says time and attendance is included. If a checkout shows a separate attendance price, use the checkout. 7shifts prices come from its plans page. The When I Work review covers the per-user cards and the five-seat billing tier.",
      decisionGuideAHeading: "Choose 7shifts if",
      decisionGuideBHeading: "Choose When I Work if",
      decisionGuideA: [
        "POS sales should change how many people you put on the next shift.",
        "Tip pools or US payroll should live with the schedule.",
        "You would rather pay for the location than for every employee login.",
      ],
      decisionGuideB: [
        "The schedule, open shifts, and a phone app are the whole problem.",
        "The team is seasonal, small, or not a restaurant.",
        "A per-user price around a few dollars is easier to justify than a restaurant suite.",
      ],
      decisionGuideNeither: [
        "You need guest reservations. When I Work and 7shifts schedule staff, not diners.",
        "You need native payroll outside the United States.",
      ],
      featureComparisonSub: "A general hourly scheduler against a restaurant labor system.",
      featureComparison: [
        { feature: "Scheduling", productA: "Roles, trades, open shifts, availability, and templates on paid plans.", productB: "Templates, OpenShifts, swaps, and auto scheduling from Essentials.", supportA: "supported", supportB: "supported" },
        { feature: "Price", productA: "$0, then $44.99 to $149.99 per location each month.", productB: "$2.50, $5, or $8 per user per month on the public cards.", supportA: "text", supportB: "text" },
        { feature: "Time clock", productA: "Essentials and above. Not on the free plan.", productB: "The pricing FAQ says every plan includes time and attendance. The trial includes the clock.", supportA: "partial", supportB: "supported", stronger: "B" },
        { feature: "Forecast", productA: "Labor cost on Pro. Hourly restaurant forecast on Premium.", productB: "Forecast tools on Essentials. Custom unit forecasting on Pro.", supportA: "partial", supportB: "partial" },
        { feature: "Messaging", productA: "Team chat on Essentials.", productB: "In-app messaging on Essentials.", supportA: "partial", supportB: "supported", stronger: "B" },
        { feature: "Payroll", productA: "Native US payroll, with a published per-employee fee.", productB: "Payroll integrations, with Rippling as the named partner. Not a When I Work payroll engine.", supportA: "supported", supportB: "partial", stronger: "A" },
        { feature: "Tips and restaurant POS", productA: "Tip management and named restaurant POS connections.", productB: "POS integrations are listed. Tip pools are not a plan feature.", supportA: "supported", supportB: "partial", stronger: "A" },
        { feature: "Who it is for", productA: "Restaurants.", productB: "Hourly teams in restaurants and in other industries.", supportA: "text", supportB: "text" },
      ],
      pricingComparison:
        "When I Work stays cheap while the user count stays modest. 7shifts stays one location fee, then asks you to pay for restaurant modules.",
      pricingComparisonParagraphs: [
        "When I Work Essentials is $2.50 per user per month on the plan card. Pro is $5 and Premium is $8. The FAQ describes $2.50 as the single-location price and $5 as the multi-location price, while the Essentials feature list also mentions scheduling across locations. If you have more than one site, confirm whether the quote is Essentials or the $5 Pro plan. Monthly and annual billing both exist. The page does not print a separate annual discount. There is no free plan.",
        "At those card rates, 10 users on Essentials are $25 a month, 25 users are $62.50, and 75 users are $187.50. If three locations are billed at the FAQ's $5 multi-location rate, 75 users are $375. That is still scheduling and, according to the FAQ, time and attendance. It is not tip management and it is not native payroll.",
        "7shifts for the same sites is a location bill. One site that needs a clock is Essentials at $44.99, whether you have 10 people or 25, until you pass 30. Three sites of 25 are $134.97 on Essentials. That is less than 75 When I Work users at $2.50 ($187.50) and less than the $5 multi-location rate ($375). The 7shifts number does not include Pro, Premium, tips, or payroll. Add those only if you will use them. A 10-person cafe that will not use them should pay When I Work's $25, not 7shifts Essentials at $44.99. At 25 people on one site, 7shifts Essentials at $44.99 is the lower scheduling bill. Three Premium locations are $449.97 before the $6 payroll fee, which is the bill for tips, the forecast, and US payroll, not for a simple rota.",
      ],
      prosConsA: {
        pros: [
          "Restaurant POS, tips, and US payroll are in the product, not a generic integration list.",
          "The location price can beat a per-user price once the roster is long.",
          "Comp is free for one site of up to 15 people who do not need the clock yet.",
        ],
        cons: [
          "A small team that only needs swaps and a clock pays more than When I Work.",
          "Chat, the clock, labor cost, and the forecast are split across plans.",
          "It is a poor fit outside restaurants.",
        ],
      },
      prosConsB: {
        pros: [
          "The entry price is $2.50 per user, with messaging, open shifts, and forecast tools on that plan.",
          "The same product fits restaurants, retail, and other hourly teams.",
          "The vendor FAQ says time and attendance is included, and the trial does not require a card.",
        ],
        cons: [
          "There is no free plan and no native payroll.",
          "Tip management and restaurant labor budgets are not the product.",
          "Multi-location pricing should be confirmed, because the FAQ and the Essentials feature list do not describe it the same way.",
        ],
      },
      bestFor: [
        { heading: "Best for a small restaurant with a straightforward rota", body: "When I Work. Ten people at $2.50 is $25 a month for scheduling, messaging, and the time clock the FAQ says is included. 7shifts Essentials is $44.99 for that same clock." },
        { heading: "Best for a restaurant that manages labor like a restaurant", body: "7shifts. Sales from the POS, tip pools, and US payroll are the reason to leave a general scheduler." },
        { heading: "Best for a seasonal hourly crew", body: "When I Work. You add and remove users instead of buying a restaurant suite for a team that only needs shifts covered." },
      ],
      alternatives: [
        { name: "7shifts", href: SHIFTS_REVIEW, logoSrc: SHIFTS_LOGO, description: "The restaurant-specific plan list, POS connections, and payroll fees." },
        SQUARE_ALT,
      ],
      faqs: [
        { q: "Is When I Work enough for a restaurant?", a: "Yes, when the restaurant needs a schedule, shift swaps, messaging, and a time clock. It is not enough when managers need POS sales, tip pools, and restaurant payroll in the same product. That is the 7shifts job." },
        { q: "Which is cheaper for a 10-person cafe?", a: "When I Work Essentials is $25 a month for 10 users at the published $2.50 rate. 7shifts Essentials, the plan with the time clock, is $44.99 for the location. 7shifts Comp is $0 if you do not need the clock." },
        { q: "Does When I Work include payroll?", a: "It includes payroll integrations. Rippling is the payroll partner named on the pricing page, sometimes with a promotional free period. 7shifts sells its own US payroll at $39.99 per location plus $6 per employee, or includes the location fee on Premium." },
        { q: "Which has better labor forecasting?", a: "When I Work lists forecast tools on Essentials and custom unit forecasting on Pro. 7shifts lists an hourly labor forecast and labor recommendations on Premium, and labor cost on Pro. Use the one that matches the decision you make each week." },
        { q: "Which is easier to set up?", a: "When I Work is the smaller product, with a 14-day trial and a per-user plan. 7shifts is also self-serve, including a 14-day Pro trial, but the restaurant value shows up as you connect a POS and turn on labor or payroll. A team that will not do that setup gets more from When I Work." },
      ],
      sidebarWinners: [
        { label: "Better simple hourly scheduler", winner: "B" },
        { label: "Better restaurant labor system", winner: "A" },
      ],
      moreComparisons: others("whenIWork"),
      relevantTradeLinks: [GUIDES.restaurants, GUIDES.staffVsGuests, GUIDES.shifts, GUIDES.freePaid, GUIDES.payrollLink],
      heroCallouts: [
        { label: "Better low-cost rota", winner: "B", reason: "When I Work starts at $2.50 per user and is built for hourly scheduling, not a restaurant suite." },
        { label: "Better when sales drive the schedule", winner: "A", reason: "7shifts is the product that puts POS sales, tips, and US payroll next to the rota." },
        { label: "Better once the roster is long", winner: "A", reason: "A 7shifts location fee can undercut a per-user price after the team grows, if you stay inside the plan cap." },
      ],
    },
  ],
];
