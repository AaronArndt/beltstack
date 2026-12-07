import {
  getSchedulingReviewUrl,
  getSchedulingCompareUrl,
  getSchedulingBestForUrl,
  getPosReviewUrl,
} from "@/lib/routes";
import type { ReviewTemplateProps } from "@/components/reviews/ReviewTemplate";
import { overlayVerifiedStartingPrice } from "@/lib/data/verifiedStartingPrices";

type SchedulingReviewData = Omit<ReviewTemplateProps, "categoryHref"> & { categoryHref: string };

const LOGOS = {
  calendly: "/Logos/calendly.png",
  acuity: "/Logos/acuity.jpeg",
  youcanbookme: "/Logos/youcanbookme.jpeg",
  setmore: "/Logos/setmore.jpeg",
  simplybookme: "/Logos/simplybook.jpeg",
  square: "/Logos/square.jpeg",
  appointy: "/Logos/appointy.jpeg",
  zoho: "/Logos/zoho.png",
  booksy: "/Logos/booksy.jpeg",
  sevenShifts: "/Logos/7shifts.jpeg",
  deputy: "/Logos/debuty.jpeg",
  homebase: "/Logos/homebase.jpeg",
  whenIWork: "/Logos/wheniwork.jpeg",
} as const;

const SCHEDULING_HUB = "/scheduling";
const SCHEDULING_BEST_SOFTWARE = "/scheduling/best-scheduling-software";
const SCHEDULING_COMPARE_HUB = "/scheduling/compare";
const SCHEDULING_GUIDES_HUB = "/scheduling/guides";

const SCHEDULING_SCENARIO_LINKS: { label: string; href: string }[] = [
  { label: "Best for freelancers", href: getSchedulingBestForUrl("freelancers") },
  { label: "Best for small business", href: getSchedulingBestForUrl("small-business") },
  { label: "Best for consultants", href: getSchedulingBestForUrl("consultants") },
  { label: "Best for service business", href: getSchedulingBestForUrl("service-business") },
  { label: "Best for teams", href: getSchedulingBestForUrl("teams") },
];

const SCHEDULING_METHODOLOGY = {
  title: "How we review scheduling software",
  sub: "Transparent process, booking-focused criteria.",
  introParagraph:
    "Our reviews are independent and updated regularly so you get current pricing and feature information. We evaluate scheduling tools on calendar sync, booking automation, reminders and notifications, team and multi-staff support, and integrations.",
  bullets: [
    "We evaluate scheduling software around setting availability, sharing booking links, handling time zones, and managing reminders.",
    "We compare pricing tiers, event types, staff limits, and feature sets so you understand total cost for your use case.",
    "We look at calendar integrations, payment and intake options, and how well each tool fits consultants, service businesses, and teams.",
  ],
};

const reviews: Record<string, SchedulingReviewData> = {
  calendly: {
    toolName: "Calendly",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.7",
    startingPrice: "Free tier; from ~$10/mo",
    bestFor: "consultants, freelancers, and teams that want simple, polished appointment booking with minimal setup",
    visitUrl: "https://calendly.com",
    logoSrc: LOGOS.calendly,
    quickVerdict:
      "Calendly is our top overall pick for scheduling software: it’s easy to set up, widely recognized by clients, and scales from one person to teams without feeling complicated.",
    quickVerdictParagraphs: [
      "Calendly lets you share a booking link so clients pick a time without email back-and-forth. It syncs with Google Calendar, Outlook, and Apple Calendar so your availability stays accurate, and it handles time zones and reminders automatically. For most consultants, freelancers, and small teams, that’s exactly what’s needed: less admin, fewer no-shows, and a professional impression.",
      "We like Calendly for its balance of simplicity and capability. The free tier is enough for one event type and one calendar; paid plans add team scheduling, multiple event types, custom branding, and integrations with CRM and video tools. The product doesn’t try to be a full business suite—it focuses on booking—so you’re not wading through features you don’t need.",
      "Limitations to consider: advanced intake forms and payment flows are lighter than Acuity Scheduling, and team and round-robin features live on paid tiers. If you need heavy customization or built-in packages and classes, Acuity or SimplyBook.me may fit better. For straightforward “pick a time” scheduling with a brand people trust, Calendly remains the default choice.",
    ],
    ratingBreakdown: [
      { category: "Features", score: "4.6", explanation: "Strong core: one-on-one and group events, calendar sync, reminders, and a growing set of integrations. Team scheduling and more event types on paid plans." },
      { category: "Pricing", score: "4.5", explanation: "Free tier is useful for solo use; paid plans are clear and competitive. You pay for team features and removal of Calendly branding." },
      { category: "Ease of Use", score: "4.8", explanation: "One of the easiest scheduling tools to set up. Clients recognize the booking experience, and admins can configure events in minutes." },
      { category: "Support", score: "4.5", explanation: "Help center, email support, and onboarding resources. Enterprise plans get dedicated support." },
      { category: "Integrations", score: "4.6", explanation: "Integrates with Google, Outlook, Zoom, Salesforce, HubSpot, and many other tools so bookings flow into your existing stack." },
    ],
    pros: [
      "Simple setup and widely recognized booking experience",
      "Strong calendar sync and reminder automation",
      "Free tier and clear upgrade path for teams",
      "Broad integration ecosystem",
    ],
    cons: [
      "Advanced customization and intake forms are lighter than Acuity",
      "Team and round-robin features on paid tiers only",
    ],
    bestForEditorial:
      "Calendly is best for consultants, freelancers, coaches, and small teams that want to automate appointment booking without learning a complex tool. It fits anyone who sends a lot of 'when are you free?' emails and wants to replace that with a single link. Sales and customer-success teams also use it for demos and check-ins.",
    whoShouldAvoid:
      "Businesses that need deep intake forms, packages, group classes, or payment collection tightly woven into the booking flow may prefer Acuity or SimplyBook.me. If you need heavy multi-location or multi-staff logic and want to minimize cost, YouCanBook.me or Setmore might offer more for less.",
    pricingSummary:
      "Calendly offers a free plan for one event type; paid plans start around $10/month per user and add team scheduling, more event types, custom branding, and integrations. Enterprise pricing is available for larger organizations.",
    pricingTiers:
      "Free covers one event type and one calendar. Essential and higher tiers add multiple event types, team scheduling, removal of Calendly branding, and more integrations. Compare tiers based on how many people book and how many event types you need.",
    costVsCompetitors:
      "Calendly sits in the mid-range: more than bare-bones tools, often similar to YouCanBook.me and Setmore when you add team features. Acuity is typically more expensive but adds intake forms and packages. The main differentiator is ease of use and brand recognition, not price alone.",
    features: [],
    keyFeatures: [
      { name: "Booking link and embed", description: "Share a link or embed a calendar on your site so clients choose a time without leaving their inbox or your website." },
      { name: "Calendar sync", description: "Sync with Google, Outlook, and Apple so availability updates in real time and you avoid double-booking." },
      { name: "Reminders and follow-ups", description: "Automated email reminders reduce no-shows; optional follow-up messages keep the conversation going after the meeting." },
      { name: "Team scheduling", description: "On paid plans, round-robin and collective availability let clients book with the right person or any available team member." },
      { name: "Integrations", description: "Connect to Zoom, Salesforce, HubSpot, Stripe, and others so bookings trigger the right follow-up actions in your stack." },
    ],
    integrations: ["Google Calendar", "Outlook", "Apple Calendar", "Zoom", "Salesforce", "HubSpot", "Stripe", "Slack"],
    integrationsIntro:
      "Calendly connects to the tools most professionals already use: calendars for availability, video for meetings, and CRM or sales tools so new bookings show up where you work.",
    alternatives: [
      { name: "Acuity Scheduling", href: getSchedulingReviewUrl("acuity-scheduling"), description: "More intake forms, packages, and customization for consultants and coaches.", logoSrc: LOGOS.acuity },
      { name: "YouCanBook.me", href: getSchedulingReviewUrl("youcanbookme"), description: "Strong team and round-robin scheduling at competitive pricing.", logoSrc: LOGOS.youcanbookme },
      { name: "Setmore", href: getSchedulingReviewUrl("setmore"), description: "Free tier and service-business focus for salons, clinics, and solo practitioners.", logoSrc: LOGOS.setmore },
    ],
    faqs: [
      { q: "Is Calendly free?", a: "Calendly has a free plan that supports one event type and one calendar. Paid plans add more event types, team scheduling, and removal of Calendly branding." },
      { q: "Does Calendly work with Google Calendar?", a: "Yes. Calendly syncs with Google Calendar (and Outlook and Apple Calendar) so your availability stays up to date and you avoid double-booking." },
      { q: "What is the difference between Calendly and Acuity?", a: "Calendly is simpler and faster to set up; Acuity offers more built-in intake forms, packages, and payment options. Choose Calendly for straightforward booking; choose Acuity when you need a highly customized booking flow." },
      { q: "Can teams use Calendly?", a: "Yes. Paid plans support team scheduling, round-robin booking, and collective availability so clients can book with any available team member or a specific person." },
    ],
    methodology: SCHEDULING_METHODOLOGY,
    compareLinks: [
      { label: "Calendly vs Acuity Scheduling", href: getSchedulingCompareUrl("calendly-vs-acuity-scheduling") },
      { label: "Calendly vs YouCanBook.me", href: getSchedulingCompareUrl("calendly-vs-youcanbookme") },
    ],
    compareSectionTitle: "Compare Calendly with other scheduling software",
    bestPayrollSoftwareHref: SCHEDULING_BEST_SOFTWARE,
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestRoundupLabel: "Best scheduling software (2026) — full roundup",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "Scheduling software hub", href: SCHEDULING_HUB },
      { label: "Best scheduling software (2026)", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Compare scheduling software", href: SCHEDULING_COMPARE_HUB },
      { label: "Scheduling guides", href: SCHEDULING_GUIDES_HUB },
      { label: "Best scheduling software by use case", href: "/scheduling/best-for" },
      { label: "CRM software", href: "/crm" },
    ],
  },

  "acuity-scheduling": {
    toolName: "Acuity Scheduling",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.6",
    startingPrice: "From ~$16/mo",
    bestFor: "consultants, coaches, and service providers who want intake forms, packages, and flexible booking flows",
    visitUrl: "https://www.acuityscheduling.com",
    logoSrc: LOGOS.acuity,
    quickVerdict:
      "Acuity Scheduling is our top pick when you need more than a simple calendar link: intake forms, packages, group classes, and payment collection are built in, so you can tailor the booking experience without coding.",
    quickVerdictParagraphs: [
      "Acuity gives you the usual scheduling basics—calendar sync, booking links, reminders—plus forms and questionnaires that run before or after booking. You can sell packages (e.g. five sessions), offer group classes, and collect payment at the point of booking. That makes it a strong fit for coaches, consultants, and service businesses that want the client to complete intake or pay upfront.",
      "We like Acuity for its flexibility. Multiple staff and locations are supported; you can customize branding, emails, and the booking flow so it matches your practice. The tradeoff is that the interface has more options than Calendly, so setup can take a bit longer. Once configured, clients get a cohesive experience from booking to reminder to follow-up.",
      "Pricing is higher than Calendly or Setmore, but you’re paying for built-in forms, packages, and payment tools. If you only need 'pick a time' and don’t care about intake or packages, a simpler tool may be enough. If you want one place to run the full booking and pre-session workflow, Acuity is among the best.",
    ],
    ratingBreakdown: [
      { category: "Features", score: "4.7", explanation: "Rich set: intake forms, packages, group classes, payments, and multi-staff/location. More customizable than most scheduling-only tools." },
      { category: "Pricing", score: "4.2", explanation: "Plans start around $16/month and scale with features. Not the cheapest, but good value when you use forms and packages." },
      { category: "Ease of Use", score: "4.4", explanation: "Powerful but has a learning curve. Once set up, the booking experience is smooth for clients." },
      { category: "Support", score: "4.5", explanation: "Knowledge base, email support, and helpful onboarding. Users generally report good experiences." },
      { category: "Integrations", score: "4.5", explanation: "Integrates with PayPal, Stripe, QuickBooks, Mailchimp, and many other tools so payments and marketing stay connected." },
    ],
    pros: [
      "Intake forms and packages out of the box",
      "Good for consultants, coaches, and service businesses",
      "Payments and flexibility without coding",
      "Multi-staff and multi-location support",
    ],
    cons: [
      "Pricing is higher than some alternatives",
      "Interface can feel busy for very simple use cases",
    ],
    bestForEditorial:
      "Acuity is best for coaches, consultants, therapists, and service providers who want clients to complete intake forms, buy packages, or pay at booking. It fits practices that run one-on-one and group offerings and care about a polished, branded booking flow.",
    whoShouldAvoid:
      "If you only need a simple 'pick a time' link and don’t use intake forms or packages, Calendly or Setmore may be easier and cheaper. Very large or multi-brand operations may need to evaluate enterprise options elsewhere.",
    pricingSummary:
      "Acuity’s plans start around $16/month and scale with features like intake forms, packages, and branding removal. Higher tiers add more staff, locations, and advanced options. No free plan, but a trial is typically available.",
    pricingTiers:
      "Entry tiers cover core scheduling and a limited number of staff; mid and upper tiers add more staff, locations, intake forms, packages, and payment options. Check Acuity’s site for current plan names and limits.",
    costVsCompetitors:
      "Acuity is usually more expensive than Calendly, Setmore, or SimplyBook.me. You’re paying for built-in forms, packages, and payment flows. If those matter, the price is justified; if not, a simpler tool may suffice.",
    features: [],
    keyFeatures: [
      { name: "Intake forms and questionnaires", description: "Collect client information before or after booking so you’re prepared for each session and can automate follow-up." },
      { name: "Packages and memberships", description: "Sell packages (e.g. five sessions) or recurring memberships so clients commit upfront and you reduce no-shows." },
      { name: "Group classes and events", description: "Schedule group classes with capacity limits and optional payment at booking." },
      { name: "Payments", description: "Accept payment via PayPal or Stripe at booking so you get paid before the appointment." },
      { name: "Multi-staff and locations", description: "Manage multiple staff and locations so each person or place has the right availability and services." },
    ],
    integrations: ["PayPal", "Stripe", "QuickBooks", "Mailchimp", "Google Calendar", "Outlook", "Zoom"],
    integrationsIntro:
      "Acuity connects to payment processors, accounting software, and email marketing so bookings and payments flow into your existing tools.",
    alternatives: [
      { name: "Calendly", href: getSchedulingReviewUrl("calendly"), description: "Simpler setup and lower cost for straightforward booking.", logoSrc: LOGOS.calendly },
      { name: "Setmore", href: getSchedulingReviewUrl("setmore"), description: "Free tier and lower cost for service businesses that need less customization.", logoSrc: LOGOS.setmore },
      { name: "SimplyBook.me", href: getSchedulingReviewUrl("simplybookme"), description: "More customization at a lower price point for salons and local services.", logoSrc: LOGOS.simplybookme },
    ],
    faqs: [
      { q: "How much does Acuity Scheduling cost?", a: "Acuity’s plans typically start around $16/month and scale with staff, locations, and features like intake forms and packages. There is no free plan, but a free trial is usually available." },
      { q: "Does Acuity have intake forms?", a: "Yes. Acuity supports custom intake forms and questionnaires that clients complete before or after booking, which is ideal for coaches and consultants." },
      { q: "Can I sell packages with Acuity?", a: "Yes. You can create packages (e.g. five sessions) and sell them through the booking flow so clients pay upfront and book over time." },
      { q: "Acuity vs Calendly: which should I choose?", a: "Choose Acuity if you need intake forms, packages, or payment at booking. Choose Calendly if you want the simplest setup and don’t need those extras." },
    ],
    methodology: SCHEDULING_METHODOLOGY,
    compareLinks: [
      { label: "Calendly vs Acuity Scheduling", href: getSchedulingCompareUrl("calendly-vs-acuity-scheduling") },
      { label: "Acuity Scheduling vs Setmore", href: getSchedulingCompareUrl("acuity-scheduling-vs-setmore") },
      { label: "Square Appointments vs Acuity Scheduling", href: getSchedulingCompareUrl("square-appointments-vs-acuity-scheduling") },
    ],
    compareSectionTitle: "Compare Acuity Scheduling with other scheduling software",
    bestPayrollSoftwareHref: SCHEDULING_BEST_SOFTWARE,
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestRoundupLabel: "Best scheduling software (2026) — full roundup",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "Scheduling software hub", href: SCHEDULING_HUB },
      { label: "Best scheduling software (2026)", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Compare scheduling software", href: SCHEDULING_COMPARE_HUB },
      { label: "Scheduling guides", href: SCHEDULING_GUIDES_HUB },
      { label: "Best scheduling software by use case", href: "/scheduling/best-for" },
    ],
  },

  youcanbookme: {
    toolName: "YouCanBook.me",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.5",
    startingPrice: "Free",
    bestFor: "teams that need round-robin booking, collective availability, or multiple staff without enterprise pricing",
    visitUrl: "https://youcanbook.me",
    logoSrc: LOGOS.youcanbookme,
    quickVerdict:
      "YouCanBook.me is a strong choice for teams: round-robin and collective availability are built in, pricing is competitive, and it integrates well with Google and Outlook.",
    quickVerdictParagraphs: [
      "YouCanBook.me focuses on team scheduling. You can let clients book with 'any available team member' (round-robin) or choose a specific person. Buffer time between appointments, time-zone handling, and custom booking pages make it a good fit for support teams, sales teams, and small practices that share a calendar.",
      "We like it for the balance of team features and price. You get capabilities that often cost more in Calendly (team scheduling on higher tiers) at a lower entry point. The interface is functional rather than flashy; some users find it less polished than Calendly but more capable for multi-person booking.",
      "If you’re solo and only need one calendar link, Calendly’s free tier or Setmore might be simpler. If you have several people taking bookings and want one place to manage availability and round-robin, YouCanBook.me belongs on your shortlist.",
    ],
    ratingBreakdown: [
      { category: "Features", score: "4.5", explanation: "Round-robin, team availability, buffer time, and time-zone support. Solid for teams without enterprise complexity." },
      { category: "Pricing", score: "4.6", explanation: "Competitive pricing for team use. Often cheaper than Calendly when you need multiple staff and event types." },
      { category: "Ease of Use", score: "4.3", explanation: "Straightforward once configured. Slightly less polished than Calendly but logical." },
      { category: "Support", score: "4.4", explanation: "Documentation and email support. Adequate for most teams." },
      { category: "Integrations", score: "4.4", explanation: "Google and Outlook sync, plus Zapier and other integrations for connecting to CRM and tools." },
    ],
    pros: [
      "Round-robin and team availability",
      "Buffer time and time-zone support",
      "Reasonable pricing for team use",
      "Google and Outlook sync",
    ],
    cons: [
      "Less brand recognition than Calendly",
      "Some advanced features on higher tiers",
    ],
    bestForEditorial:
      "YouCanBook.me is best for teams that take bookings collectively: support, sales, consulting firms, and small practices where clients can book with any available person or choose a specific team member. It fits when you want team scheduling without paying Calendly’s team-tier prices.",
    whoShouldAvoid:
      "Solo users who only need one event type may prefer Calendly’s free tier or a simpler tool. If you need heavy intake forms, packages, or payment flows like Acuity, YouCanBook.me is less focused on those.",
    pricingSummary:
      "YouCanBook.me has an ongoing free plan for one calendar connection. Team is $16.20 per member per month billed annually ($18 monthly) and is the first plan that covers five staff calendars.",
    pricingTiers:
      "Plans scale with the number of team members, booking types, and features like custom branding and integrations. Check YouCanBook.me’s pricing page for current tiers and limits.",
    costVsCompetitors:
      "Often more affordable than Calendly for team use when you factor in round-robin and multiple staff. Comparable to Setmore and SimplyBook.me; choose based on whether you prefer YouCanBook.me’s team-centric workflow.",
    features: [],
    keyFeatures: [
      { name: "Round-robin booking", description: "Let clients book with any available team member so work is distributed evenly and no one is overloaded." },
      { name: "Team availability", description: "Show collective or per-person availability so clients can pick a time and optionally choose who they meet." },
      { name: "Buffer time", description: "Add buffer between appointments so you have time to prepare or wrap up without blocking the calendar." },
      { name: "Calendar sync", description: "Sync with Google Calendar and Outlook so team availability stays accurate." },
      { name: "Reminders", description: "Automated email reminders to reduce no-shows and keep clients informed." },
    ],
    integrations: ["Google Calendar", "Outlook", "Zoom", "Zapier", "Slack"],
    integrationsIntro:
      "YouCanBook.me connects to the calendars and tools teams already use so bookings show up in the right place and can trigger follow-up actions.",
    alternatives: [
      { name: "Calendly", href: getSchedulingReviewUrl("calendly"), description: "Simpler and more recognizable for solo or light team use.", logoSrc: LOGOS.calendly },
      { name: "Acuity Scheduling", href: getSchedulingReviewUrl("acuity-scheduling"), description: "More intake forms and packages for consultants and coaches.", logoSrc: LOGOS.acuity },
      { name: "Setmore", href: getSchedulingReviewUrl("setmore"), description: "Free tier and service-business focus.", logoSrc: LOGOS.setmore },
    ],
    faqs: [
      { q: "Does YouCanBook.me support round-robin?", a: "Yes. YouCanBook.me supports round-robin booking so clients can book with any available team member, and you can distribute appointments evenly." },
      { q: "How much does YouCanBook.me cost?", a: "YouCanBook.me has an ongoing free plan for one calendar connection. Team is $16.20 per member per month billed annually ($18 monthly)." },
      { q: "YouCanBook.me vs Calendly?", a: "YouCanBook.me often costs less for team scheduling and includes round-robin; Calendly has stronger brand recognition and a simpler solo experience. Choose YouCanBook.me for team-first use, Calendly for simplicity and name recognition." },
    ],
    methodology: SCHEDULING_METHODOLOGY,
    compareLinks: [
      { label: "Calendly vs YouCanBook.me", href: getSchedulingCompareUrl("calendly-vs-youcanbookme") },
    ],
    compareSectionTitle: "Compare YouCanBook.me with other scheduling software",
    bestPayrollSoftwareHref: SCHEDULING_BEST_SOFTWARE,
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestRoundupLabel: "Best scheduling software (2026) — full roundup",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "Scheduling software hub", href: SCHEDULING_HUB },
      { label: "Best scheduling software (2026)", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Compare scheduling software", href: SCHEDULING_COMPARE_HUB },
      { label: "Scheduling guides", href: SCHEDULING_GUIDES_HUB },
      { label: "Best scheduling software by use case", href: "/scheduling/best-for" },
    ],
  },

  setmore: {
    toolName: "Setmore",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.4",
    startingPrice: "Free tier; from ~$9/mo",
    bestFor: "solo practitioners and service businesses like salons, clinics, and coaches that want a free or low-cost start",
    visitUrl: "https://www.setmore.com",
    logoSrc: LOGOS.setmore,
    quickVerdict:
      "Setmore is a practical choice for service businesses and solo practitioners: a free tier gets you started, and paid plans add staff, reminders, and payments without a big jump in cost.",
    quickVerdictParagraphs: [
      "Setmore targets salons, spas, clinics, and solo professionals. You get online booking, calendar sync, and reminders; paid plans add more staff, payment collection, and integrations. The free tier is genuinely useful for one person and one calendar, which makes it easy to try before committing.",
      "We like Setmore for value. You won’t get the same level of customization as Acuity or the brand recognition of Calendly, but for straightforward appointments with optional payments and multiple staff, it covers the basics well. Recurring appointments and class booking are available so you can support members and regular clients.",
      "If you need heavy intake forms, packages, or a highly branded flow, Acuity or SimplyBook.me may fit better. If you want to minimize cost and need simple booking with room to grow, Setmore is a solid option.",
    ],
    ratingBreakdown: [
      { category: "Features", score: "4.3", explanation: "Core scheduling, reminders, payments, and multi-staff. Adequate for service businesses; less flexible than Acuity for complex flows." },
      { category: "Pricing", score: "4.6", explanation: "Free tier for solo use; paid plans start around $9/month. Good value for the feature set." },
      { category: "Ease of Use", score: "4.4", explanation: "Straightforward setup and daily use. Good for non-technical service providers." },
      { category: "Support", score: "4.3", explanation: "Help center and email support. Sufficient for most small businesses." },
      { category: "Integrations", score: "4.2", explanation: "Integrates with Google Calendar, payment processors, and some third-party tools. Ecosystem is smaller than Calendly or Acuity." },
    ],
    pros: [
      "Free tier for solo use",
      "Recurring appointments and staff scheduling",
      "Payments and reminders included",
      "Good fit for salons, clinics, and coaches",
    ],
    cons: [
      "Less flexible than Acuity for complex flows",
      "Reporting and integrations are adequate but not extensive",
    ],
    bestForEditorial:
      "Setmore is best for solo practitioners and small service businesses—salons, spas, clinics, coaches, and consultants—that want to move from phone or manual booking to an online calendar without a big spend. It fits when you need one or a few staff, optional payments, and reminders, but don’t need heavy customization.",
    whoShouldAvoid:
      "Businesses that need deep intake forms, packages, or a highly customized booking experience may prefer Acuity or SimplyBook.me. Teams that prioritize brand recognition and the smoothest client experience might choose Calendly despite the higher cost.",
    pricingSummary:
      "Setmore has a free plan for solo use; paid plans start around $9/month and add more staff, advanced reminders, payments, and integrations. Pricing is competitive with other SMB scheduling tools.",
    pricingTiers:
      "The free plan typically covers one user and core booking. Paid tiers add staff seats, payment processing, removal of Setmore branding, and more integrations. Check Setmore’s site for current plan details.",
    costVsCompetitors:
      "Setmore is often cheaper than Calendly and Acuity for comparable staff counts. Similar to SimplyBook.me; choose based on interface preference and which extras (e.g. classes, packages) you need.",
    features: [],
    keyFeatures: [
      { name: "Online booking", description: "Share a booking page or embed so clients pick a time; sync with your calendar to avoid double-booking." },
      { name: "Recurring appointments", description: "Set up recurring slots for regular clients or members so they can book the same time each week or month." },
      { name: "Staff scheduling", description: "Manage multiple staff and their availability so clients can book with the right person." },
      { name: "Payments and reminders", description: "Collect payment at booking and send automated reminders to reduce no-shows." },
      { name: "Classes and services", description: "Offer classes or service types with capacity limits and optional payment." },
    ],
    integrations: ["Google Calendar", "PayPal", "Stripe", "Mailchimp", "Zoom"],
    integrationsIntro:
      "Setmore connects to the tools many service businesses already use: calendar, payments, and basic marketing so you don’t have to re-enter data.",
    alternatives: [
      { name: "Calendly", href: getSchedulingReviewUrl("calendly"), description: "Stronger brand recognition and polish; higher cost for teams.", logoSrc: LOGOS.calendly },
      { name: "Acuity Scheduling", href: getSchedulingReviewUrl("acuity-scheduling"), description: "More intake forms and packages for consultants and coaches.", logoSrc: LOGOS.acuity },
      { name: "SimplyBook.me", href: getSchedulingReviewUrl("simplybookme"), description: "More customization and industry templates at similar pricing.", logoSrc: LOGOS.simplybookme },
    ],
    faqs: [
      { q: "Is Setmore free?", a: "Setmore has a free plan that supports one user and core booking features. Paid plans add more staff, payments, and advanced features." },
      { q: "Is Setmore good for salons?", a: "Yes. Setmore is built with service businesses in mind; salons, spas, and clinics can manage staff, services, and recurring appointments." },
      { q: "Setmore vs Acuity?", a: "Setmore is cheaper and simpler, with a free tier; Acuity offers more customization, intake forms, and packages. Choose Setmore for value and simplicity, Acuity for a tailored booking flow." },
    ],
    methodology: SCHEDULING_METHODOLOGY,
    compareLinks: [
      { label: "Acuity Scheduling vs Setmore", href: getSchedulingCompareUrl("acuity-scheduling-vs-setmore") },
      { label: "SimplyBook.me vs Setmore", href: getSchedulingCompareUrl("simplybookme-vs-setmore") },
    ],
    compareSectionTitle: "Compare Setmore with other scheduling software",
    bestPayrollSoftwareHref: SCHEDULING_BEST_SOFTWARE,
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestRoundupLabel: "Best scheduling software (2026) — full roundup",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "Scheduling software hub", href: SCHEDULING_HUB },
      { label: "Best scheduling software (2026)", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Compare scheduling software", href: SCHEDULING_COMPARE_HUB },
      { label: "Scheduling guides", href: SCHEDULING_GUIDES_HUB },
      { label: "Best scheduling software by use case", href: "/scheduling/best-for" },
    ],
  },

  simplybookme: {
    toolName: "SimplyBook.me",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.4",
    startingPrice: "Free",
    bestFor: "salons, fitness, and local services that want custom booking forms and industry templates at a lower price",
    visitUrl: "https://simplybook.me",
    logoSrc: LOGOS.simplybookme,
    quickVerdict:
      "SimplyBook.me offers a lot of customization and industry-specific templates at a lower price than Acuity, making it a good fit for salons, fitness, and local services that want control without a big budget.",
    quickVerdictParagraphs: [
      "SimplyBook.me gives you custom booking forms, multiple staff and services, and templates aimed at salons, fitness, and other local businesses. You can tailor the booking flow and branding more than Setmore, often at a lower cost than Acuity. The tradeoff is that setup can take longer and the interface is functional rather than sleek.",
      "We like it for value and flexibility. If you’ve outgrown a basic tool but don’t want to pay Acuity-level pricing, SimplyBook.me fills the gap. Payments, reminders, and multi-staff are included so you can run a small practice or location without stitching together multiple apps.",
      "If you want the simplest possible setup or the most polished client experience, Calendly or Acuity may be better. If you’re willing to invest some configuration time and want maximum control per dollar, SimplyBook.me is worth a close look.",
    ],
    ratingBreakdown: [
      { category: "Features", score: "4.5", explanation: "Custom forms, industry templates, multi-staff and multi-service. Good breadth for the price." },
      { category: "Pricing", score: "4.6", explanation: "Ongoing free plan for 1 provider. Paid Basic is listed in EUR; a USD usable amount is not published. Do not convert EUR to USD." },
      { category: "Ease of Use", score: "4.2", explanation: "More options mean more setup time. Once configured, clients get a solid experience." },
      { category: "Support", score: "4.3", explanation: "Documentation and support are adequate. Some users report a learning curve." },
      { category: "Integrations", score: "4.3", explanation: "Integrates with payment processors, calendars, and various third-party tools." },
    ],
    pros: [
      "Custom forms and industry templates",
      "Multi-staff and multi-service support",
      "Competitive pricing",
      "Good for salons, fitness, and local services",
    ],
    cons: [
      "Setup can take longer than simpler tools",
      "UI is functional but less polished than top brands",
    ],
    bestForEditorial:
      "SimplyBook.me is best for salons, fitness studios, and local service businesses that want to customize the booking experience—forms, services, and branding—without paying Acuity-level prices. It fits when you have multiple staff or services and want one place to manage availability and payments.",
    whoShouldAvoid:
      "Solo users who only need a single calendar link may find it overkill. Teams that prioritize the sleekest, most recognizable booking experience might prefer Calendly even at higher cost.",
    pricingSummary:
      "SimplyBook.me has an ongoing free plan for 1 provider. Paid Basic is listed in EUR on the official pricing page; a USD usable amount is not published. Do not convert EUR to USD.",
    pricingTiers:
      "Entry tiers cover a set number of bookings and staff; higher tiers add more capacity, custom branding, and advanced options. Check SimplyBook.me’s pricing for current limits.",
    costVsCompetitors:
      "Often cheaper than Acuity for similar customization; comparable to Setmore. You get more control than Setmore and lower cost than Acuity; the tradeoff is a steeper setup and less polish.",
    features: [],
    keyFeatures: [
      { name: "Custom booking forms", description: "Build forms and questionnaires so you collect the right information before or after booking." },
      { name: "Industry templates", description: "Templates for salons, fitness, and other industries so you can get started quickly with sensible defaults." },
      { name: "Multiple staff and services", description: "Manage many staff and service types so clients can book the right person and the right offering." },
      { name: "Payments and reminders", description: "Accept payment at booking and send automated reminders to reduce no-shows." },
      { name: "Branding", description: "Customize colors, logo, and messaging so the booking experience matches your brand." },
    ],
    integrations: ["Google Calendar", "PayPal", "Stripe", "Zoom", "Mailchimp"],
    integrationsIntro:
      "SimplyBook.me connects to calendars, payment processors, and marketing tools so bookings and payments flow into your existing stack.",
    alternatives: [
      { name: "Acuity Scheduling", href: getSchedulingReviewUrl("acuity-scheduling"), description: "More polished and more intake/packages; higher price.", logoSrc: LOGOS.acuity },
      { name: "Setmore", href: getSchedulingReviewUrl("setmore"), description: "Simpler and with a free tier; less customization.", logoSrc: LOGOS.setmore },
      { name: "Calendly", href: getSchedulingReviewUrl("calendly"), description: "Simpler setup and stronger brand recognition; less customization.", logoSrc: LOGOS.calendly },
    ],
    faqs: [
      { q: "How much does SimplyBook.me cost?", a: "SimplyBook.me has an ongoing free plan for 1 provider. Paid Basic is listed in EUR on the official pricing page; a USD usable amount is not published." },
      { q: "Is SimplyBook.me good for salons?", a: "Yes. SimplyBook.me offers templates and features aimed at salons and similar service businesses, including multiple staff and service types." },
      { q: "SimplyBook.me vs Setmore?", a: "SimplyBook.me offers more customization and industry templates; Setmore has a free tier and is often simpler to set up. Choose SimplyBook.me for control and value, Setmore for simplicity and free entry." },
    ],
    methodology: SCHEDULING_METHODOLOGY,
    compareLinks: [
      { label: "SimplyBook.me vs Setmore", href: getSchedulingCompareUrl("simplybookme-vs-setmore") },
    ],
    compareSectionTitle: "Compare SimplyBook.me with other scheduling software",
    bestPayrollSoftwareHref: SCHEDULING_BEST_SOFTWARE,
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestRoundupLabel: "Best scheduling software (2026) — full roundup",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "Scheduling software hub", href: SCHEDULING_HUB },
      { label: "Best scheduling software (2026)", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Compare scheduling software", href: SCHEDULING_COMPARE_HUB },
      { label: "Scheduling guides", href: SCHEDULING_GUIDES_HUB },
      { label: "Best scheduling software by use case", href: "/scheduling/best-for" },
    ],
  },

  "square-appointments": {
    toolName: "Square Appointments",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.3",
    startingPrice: "Included with Square",
    bestFor: "businesses that already use Square for payments and point-of-sale and want booking in the same ecosystem",
    visitUrl: "https://square.sjv.io/ZV7OPR",
    logoSrc: LOGOS.square,
    quickVerdict:
      "Square Appointments makes the most sense when you already run payments and POS with Square: you get booking, reminders, and payments in one place without adding another vendor or subscription.",
    quickVerdictParagraphs: [
      "Square Appointments is part of the Square ecosystem. If you already use Square for card payments, invoicing, or point-of-sale, adding appointments keeps everything in one dashboard: book a client, collect payment, and track revenue without switching apps. The booking experience is straightforward and suitable for service businesses—salons, consultants, and local services.",
      "We like it for integration and simplicity. You’re not paying a separate scheduling subscription if you’re already on Square; you get a single place to manage schedule and payments. The tradeoff is that Square Appointments doesn’t match Acuity or Calendly for advanced features like heavy intake forms, round-robin team scheduling, or a huge integration ecosystem.",
      "If you’re not committed to Square, Calendly or Acuity may offer more flexibility and features. If you are all-in on Square and want to add booking without another tool, Square Appointments is a logical choice.",
    ],
    ratingBreakdown: [
      { category: "Features", score: "4.2", explanation: "Core booking, reminders, and payments tied to Square. Adequate for service businesses; fewer advanced options than dedicated scheduling tools." },
      { category: "Pricing", score: "4.5", explanation: "Included or low-cost as part of Square; no separate subscription for many users." },
      { category: "Ease of Use", score: "4.4", explanation: "Simple if you already use Square. One dashboard for appointments and payments." },
      { category: "Support", score: "4.3", explanation: "Square’s support and help center cover appointments as part of the broader product." },
      { category: "Integrations", score: "4.3", explanation: "Lives inside Square so it integrates with Square, payments, and invoicing. No need for separate calendar or payment connectors within Square." },
    ],
    pros: [
      "Integrated with Square and payments",
      "No extra subscription if you already use Square",
      "Straightforward for service businesses",
      "One place for schedule and revenue",
    ],
    cons: [
      "Best if you’re committed to Square; less compelling standalone",
      "Fewer advanced scheduling features than Acuity or Calendly",
    ],
    bestForEditorial:
      "Square Appointments is best for service businesses that already use Square for payments or POS—salons, spas, consultants, and local shops. It fits when you want to add online booking without introducing a new vendor and are happy with Square’s ecosystem.",
    whoShouldAvoid:
      "Businesses that don’t use Square and don’t plan to may get more flexibility from Calendly, Acuity, or Setmore. Teams that need heavy intake forms, packages, or round-robin scheduling might find Square Appointments limited.",
    pricingSummary:
      "Square Appointments is typically included with Square point-of-sale or available as part of Square’s service plans. Pricing depends on your Square setup; many users pay no separate subscription for appointments.",
    pricingTiers:
      "Square bundles appointments with its POS and software offerings. Check Square’s current plans to see whether appointments are included in your tier or available as an add-on.",
    costVsCompetitors:
      "If you’re already on Square, the effective cost is often zero or low compared to adding Calendly or Acuity. If you’re not on Square, compare total cost of Square plus appointments versus a dedicated scheduler.",
    features: [],
    keyFeatures: [
      { name: "Online booking", description: "Clients book through a Square-hosted page or your site; appointments show in your Square dashboard." },
      { name: "Payments", description: "Collect payment at booking or at the time of service using Square’s payment tools so everything stays in one place." },
      { name: "Reminders", description: "Automated reminders to reduce no-shows and keep clients informed." },
      { name: "Square dashboard", description: "View appointments alongside sales, inventory, and other Square data in one dashboard." },
      { name: "Staff and services", description: "Set up multiple staff and service types so clients can book the right person and offering." },
    ],
    integrations: ["Square", "Square Invoices", "Square Payroll", "Google Calendar"],
    integrationsIntro:
      "Square Appointments is part of Square, so it works with Square’s payment, POS, and business tools without separate connectors.",
    alternatives: [
      { name: "Calendly", href: getSchedulingReviewUrl("calendly"), description: "More features and integrations if you’re not tied to Square.", logoSrc: LOGOS.calendly },
      { name: "Acuity Scheduling", href: getSchedulingReviewUrl("acuity-scheduling"), description: "More intake forms and packages for consultants and coaches.", logoSrc: LOGOS.acuity },
      { name: "Setmore", href: getSchedulingReviewUrl("setmore"), description: "Free tier and standalone scheduling for non-Square users.", logoSrc: LOGOS.setmore },
    ],
    faqs: [
      { q: "Is Square Appointments free?", a: "Square Appointments is typically included with Square’s point-of-sale or software plans. You may not pay a separate subscription for appointments if you already use Square." },
      { q: "Do I need Square to use Square Appointments?", a: "Square Appointments is designed to work with Square. If you don’t use Square for payments or POS, a standalone scheduler like Calendly or Setmore may make more sense." },
      { q: "Square Appointments vs Acuity?", a: "Square Appointments fits best when you’re already on Square and want one ecosystem. Acuity offers more customization, intake forms, and packages; choose Acuity if you need those and aren’t committed to Square." },
    ],
    methodology: SCHEDULING_METHODOLOGY,
    compareLinks: [
      { label: "Square Appointments vs Acuity Scheduling", href: getSchedulingCompareUrl("square-appointments-vs-acuity-scheduling") },
    ],
    compareSectionTitle: "Compare Square Appointments with other scheduling software",
    bestPayrollSoftwareHref: SCHEDULING_BEST_SOFTWARE,
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestRoundupLabel: "Best scheduling software (2026) — full roundup",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "Scheduling software hub", href: SCHEDULING_HUB },
      { label: "Best scheduling software (2026)", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Compare scheduling software", href: SCHEDULING_COMPARE_HUB },
      { label: "Scheduling guides", href: SCHEDULING_GUIDES_HUB },
      { label: "Best scheduling software by use case", href: "/scheduling/best-for" },
      { label: "Field service software", href: "/field-service" },
    ],
  },

  appointy: {
    toolName: "Appointy",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.3",
    startingPrice: "Free",
    bestFor: "businesses with multiple staff or locations that need structured scheduling and industry-specific features",
    visitUrl: "https://www.appointy.com",
    logoSrc: LOGOS.appointy,
    quickVerdict:
      "Appointy is built for businesses that need to manage many staff or locations: multi-location calendars, staff scheduling, and industry-focused features suit salons, clinics, and agencies that have outgrown single-operator tools.",
    quickVerdictParagraphs: [
      "Appointy emphasizes multi-staff and multi-location scheduling. You can manage several locations and many team members from one account, with industry-specific setups for salons, fitness, and professional services. Reporting and marketing tools help you see how bookings are performing and follow up with clients.",
      "We like it for scale and structure. If you’re past the solo or two-person stage and need a clear way to assign appointments across people and places, Appointy provides that without going full enterprise. The interface and feature set can feel like a step up from Setmore or SimplyBook.me, which also means a bit more to learn.",
      "Solo freelancers may find it more than they need. If you only have one or two staff and one location, Calendly or Setmore might be simpler. If you’re growing into multiple locations or a larger team, Appointy is worth evaluating.",
    ],
    ratingBreakdown: [
      { category: "Features", score: "4.4", explanation: "Multi-location, multi-staff, industry templates, and marketing tools. Good for growing service businesses." },
      { category: "Pricing", score: "4.3", explanation: "Ongoing free plan for 1 staff. Growth is $19.99/month billed annually plus $5/month per extra staff; Professional includes 5 staff." },
      { category: "Ease of Use", score: "4.2", explanation: "More structure means more setup. Suitable for teams that need the organization." },
      { category: "Support", score: "4.3", explanation: "Documentation and support available. Adequate for most businesses." },
      { category: "Integrations", score: "4.2", explanation: "Integrates with calendars, payments, and some third-party tools. Ecosystem is smaller than Calendly or Acuity." },
    ],
    pros: [
      "Multi-location and multi-staff support",
      "Industry-focused features",
      "Marketing and reminder tools",
      "Structured for growing teams",
    ],
    cons: [
      "Can be overkill for solo freelancers",
      "Learning curve for full feature set",
    ],
    bestForEditorial:
      "Appointy is best for salons, clinics, agencies, and other service businesses that have multiple staff or locations and want one system to manage availability, bookings, and follow-up. It fits when you’ve outgrown single-operator tools and need clearer structure without enterprise complexity.",
    whoShouldAvoid:
      "Solo practitioners or very small teams with one location may find Calendly or Setmore simpler and cheaper. If you need the deepest intake forms and packages, Acuity may still be a better fit.",
    pricingSummary:
      "Appointy has an ongoing free plan for 1 staff. Growth is $19.99/month billed annually ($29.99 monthly) plus $5/month per extra staff. Professional includes 5 staff.",
    pricingTiers:
      "Entry tiers cover a set number of staff and locations; higher tiers add more capacity, advanced reporting, and marketing features. Verify current plan details on Appointy’s site.",
    costVsCompetitors:
      "Roughly in line with Setmore and YouCanBook.me for team use; less than Acuity. Choose based on whether you value Appointy’s multi-location and industry focus.",
    features: [],
    keyFeatures: [
      { name: "Multi-location scheduling", description: "Manage availability and bookings across multiple locations so each place has the right calendar and staff." },
      { name: "Staff scheduling", description: "Assign appointments to the right staff and control who can take which types of bookings." },
      { name: "Industry templates", description: "Pre-built setups for salons, fitness, and professional services so you can get started with sensible defaults." },
      { name: "Marketing and reminders", description: "Send reminders and follow-up messages and use simple marketing tools to fill the schedule." },
      { name: "Reporting", description: "See booking volume, revenue, and no-show trends so you can adjust offerings and follow-up." },
    ],
    integrations: ["Google Calendar", "Outlook", "PayPal", "Stripe", "Mailchimp"],
    integrationsIntro:
      "Appointy connects to calendars, payment processors, and marketing tools so bookings and payments stay in sync with the rest of your stack.",
    alternatives: [
      { name: "Setmore", href: getSchedulingReviewUrl("setmore"), description: "Simpler and with a free tier for smaller teams.", logoSrc: LOGOS.setmore },
      { name: "Acuity Scheduling", href: getSchedulingReviewUrl("acuity-scheduling"), description: "More intake forms and packages for consultants and coaches.", logoSrc: LOGOS.acuity },
      { name: "SimplyBook.me", href: getSchedulingReviewUrl("simplybookme"), description: "More customization at a lower price for single-location businesses.", logoSrc: LOGOS.simplybookme },
    ],
    faqs: [
      { q: "Does Appointy support multiple locations?", a: "Yes. Appointy supports multiple locations so you can manage availability and staff per location from one account." },
      { q: "How much does Appointy cost?", a: "Appointy has an ongoing free plan. Growth is $19.99/month billed annually ($29.99 monthly). Check their pricing page for current tiers." },
      { q: "Is Appointy good for salons?", a: "Yes. Appointy offers industry-focused features and templates for salons and similar service businesses with multiple staff and services." },
    ],
    methodology: SCHEDULING_METHODOLOGY,
    compareLinks: [
      { label: "Compare scheduling software", href: SCHEDULING_COMPARE_HUB },
    ],
    compareSectionTitle: "Compare Appointy with other scheduling software",
    bestPayrollSoftwareHref: SCHEDULING_BEST_SOFTWARE,
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestRoundupLabel: "Best scheduling software (2026) — full roundup",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "Scheduling software hub", href: SCHEDULING_HUB },
      { label: "Best scheduling software (2026)", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Compare scheduling software", href: SCHEDULING_COMPARE_HUB },
      { label: "Scheduling guides", href: SCHEDULING_GUIDES_HUB },
      { label: "Best scheduling software by use case", href: "/scheduling/best-for" },
    ],
  },

  "zoho-bookings": {
    toolName: "Zoho Bookings",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.2",
    startingPrice: "From ~$8/mo",
    bestFor: "businesses already using Zoho CRM, Zoho Mail, or other Zoho apps who want scheduling in the same ecosystem",
    visitUrl: "https://www.zoho.com/bookings",
    logoSrc: LOGOS.zoho,
    quickVerdict:
      "Zoho Bookings fits naturally if you use Zoho CRM or other Zoho products: appointments sync with your pipeline and calendar, so you keep scheduling and follow-up in one stack.",
    quickVerdictParagraphs: [
      "Zoho Bookings is part of the Zoho suite. If you already use Zoho CRM, Zoho Mail, or other Zoho apps, adding Bookings lets you schedule appointments and have them show up in your CRM, so leads and customers get a consistent experience and you don’t switch between tools. Team scheduling, reminders, and payment options are included.",
      "We like it for Zoho users. The scheduling experience is capable—you get booking links, calendar sync, and reminders—but the standout is integration with the rest of Zoho. If you’re not in the Zoho ecosystem, Calendly or Acuity typically offer a stronger standalone experience and broader third-party integrations.",
      "If you’re evaluating scheduling from scratch and don’t use Zoho, start with Calendly or Acuity. If you’re committed to Zoho and want appointments tied to your CRM and calendar, Zoho Bookings is the logical choice.",
    ],
    ratingBreakdown: [
      { category: "Features", score: "4.2", explanation: "Core booking, team scheduling, reminders, and Zoho integration. Adequate standalone; strongest when used with Zoho CRM and other apps." },
      { category: "Pricing", score: "4.4", explanation: "Reasonable as a standalone product or as part of Zoho’s suite. Often affordable for small teams." },
      { category: "Ease of Use", score: "4.2", explanation: "Familiar if you use Zoho; straightforward booking flow. Less polished than Calendly for net-new users." },
      { category: "Support", score: "4.2", explanation: "Zoho’s support and documentation cover Bookings as part of the suite." },
      { category: "Integrations", score: "4.5", explanation: "Deep integration with Zoho CRM, Mail, and other Zoho apps. Third-party integrations are more limited than Calendly." },
    ],
    pros: [
      "Integrates with Zoho CRM and other Zoho apps",
      "Team scheduling and reminders",
      "Reasonable price within Zoho suite",
      "Appointments flow into pipeline and calendar",
    ],
    cons: [
      "Most compelling for existing Zoho users",
      "Standalone scheduling features lag Calendly or Acuity",
    ],
    bestForEditorial:
      "Zoho Bookings is best for businesses that already use Zoho CRM, Zoho Mail, or other Zoho products and want to add appointment booking without leaving the ecosystem. It fits sales and service teams that want new bookings to show up in the CRM and calendar automatically.",
    whoShouldAvoid:
      "If you don’t use Zoho and aren’t planning to, Calendly or Acuity will usually offer a better standalone scheduling experience and more integrations. Teams that need the most advanced intake forms or packages may prefer Acuity.",
    pricingSummary:
      "Zoho Bookings is available as a standalone product or as part of Zoho’s suite; pricing typically starts around $8/month. Check Zoho’s site for current plans and bundle options.",
    pricingTiers:
      "Standalone and suite plans are available. Compare based on whether you need only Bookings or the full Zoho stack; suite pricing can make Bookings very affordable when combined with CRM and other apps.",
    costVsCompetitors:
      "Competitive when you’re already paying for Zoho; as a standalone, similar to Setmore or SimplyBook.me. The main value is integration with Zoho, not price alone.",
    features: [],
    keyFeatures: [
      { name: "Booking and calendar sync", description: "Share booking links and sync with Google and Outlook; when used with Zoho, appointments can flow into Zoho Calendar and CRM." },
      { name: "Zoho CRM integration", description: "New bookings can create or update records in Zoho CRM so your pipeline stays current." },
      { name: "Team scheduling", description: "Multiple staff can have their own availability; clients can book with a specific person or any available team member." },
      { name: "Reminders and follow-up", description: "Automated reminders reduce no-shows; optional follow-up keeps the conversation going." },
      { name: "Payments", description: "Accept payment at booking when using Zoho’s payment options or connectors." },
    ],
    integrations: ["Zoho CRM", "Zoho Mail", "Zoho Calendar", "Google Calendar", "Outlook", "Zoom"],
    integrationsIntro:
      "Zoho Bookings is strongest when used with other Zoho apps: CRM, Mail, and Calendar so appointments and follow-up stay in one place.",
    alternatives: [
      { name: "Calendly", href: getSchedulingReviewUrl("calendly"), description: "Stronger standalone experience and broader integrations.", logoSrc: LOGOS.calendly },
      { name: "Acuity Scheduling", href: getSchedulingReviewUrl("acuity-scheduling"), description: "More intake forms and packages for consultants and coaches.", logoSrc: LOGOS.acuity },
      { name: "YouCanBook.me", href: getSchedulingReviewUrl("youcanbookme"), description: "Strong team and round-robin scheduling for non-Zoho users.", logoSrc: LOGOS.youcanbookme },
    ],
    faqs: [
      { q: "Does Zoho Bookings integrate with Zoho CRM?", a: "Yes. Zoho Bookings can integrate with Zoho CRM so new appointments create or update records and your pipeline stays in sync." },
      { q: "Do I need other Zoho apps to use Zoho Bookings?", a: "No, but Zoho Bookings is most valuable when used with Zoho CRM or other Zoho apps. Standalone, Calendly or Acuity may offer more features and integrations." },
      { q: "How much does Zoho Bookings cost?", a: "Zoho Bookings typically starts around $8/month as a standalone product; pricing may be different when bundled with other Zoho apps. Check Zoho’s site for current plans." },
    ],
    methodology: SCHEDULING_METHODOLOGY,
    compareLinks: [
      { label: "Compare scheduling software", href: SCHEDULING_COMPARE_HUB },
    ],
    compareSectionTitle: "Compare Zoho Bookings with other scheduling software",
    bestPayrollSoftwareHref: SCHEDULING_BEST_SOFTWARE,
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestRoundupLabel: "Best scheduling software (2026) — full roundup",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "Scheduling software hub", href: SCHEDULING_HUB },
      { label: "Best scheduling software (2026)", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Compare scheduling software", href: SCHEDULING_COMPARE_HUB },
      { label: "Scheduling guides", href: SCHEDULING_GUIDES_HUB },
      { label: "Best scheduling software by use case", href: "/scheduling/best-for" },
    ],
  },

  booksy: {
    toolName: "Booksy Biz",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.1",
    startingPrice: "$29.99/month for one user",
    bestFor:
      "solo barbers, stylists, and nail techs who want online booking and a beauty marketplace in the same subscription",
    visitUrl: "https://biz.booksy.com/",
    logoSrc: LOGOS.booksy,
    quickVerdict:
      "Booksy Biz is booking software for beauty and wellness, with a consumer marketplace attached. One user is $29.99 a month and every extra staff calendar is $20. Boost is optional and bills 30% of a new Boost client's first visit, capped at $100.",
    quickVerdictParagraphs: [
      "Booksy Biz is appointment software for barbers, hairstylists, nail technicians, and salon owners. Clients book from a profile, an Instagram or Facebook button, Google, or the Booksy consumer app. The business runs the calendar, checkout, client notes, and marketing from Booksy Biz on a phone, and the heavier tools on the web or a tablet. A general scheduler such as Calendly manages people you already know. Booksy also lists the business where people are searching for a barber or a nail tech.",
      "The US pricing page, checked in November 2026, is one subscription: $29.99 a month plus tax for one user, and $20 a month for each additional user. There is no second tier for gift cards, memberships, waitlists, or reporting. SMS marketing includes 2,000 messages a month. Confirmations and reminders are not counted against that. A 14-day trial does not ask for a card. The pricing page does not publish an unlimited-staff price. An April 2026 brief that listed $119.99 for unlimited staff does not match this page.",
      "The marketplace listing is included, and you can turn visibility off and keep the booking tools. Booksy's own pages do not agree on the audience size: the about page says 44 million users, the features page says 44 million clients, and the marketplace page says 65 million customers. Booksy also says a listing does not guarantee new clients. Boost is the paid visibility layer. It has no monthly fee. A client who books for the first time while Boost is on can trigger a one-time 30% charge on that first visit, with a $10 floor and a $100 cap. Later visits are not charged.",
    ],
    ratingBreakdown: [
      {
        category: "Features",
        score: "4.5",
        explanation:
          "Booking, reminders, deposits, a waitlist, client profiles, forms, gift cards, memberships, and marketing sit in the one subscription. Inventory and shifts are documented on the web and tablet. The phone app covers the calendar, clients, checkout, and marketing.",
      },
      {
        category: "Pricing",
        score: "4.3",
        explanation:
          "One user at $29.99 with the feature list included is a clear solo price. Each extra user is $20, so a five-person team is $109.99 before tax and processing. Boost, card rates, readers, and the 1.5% fast payout are separate.",
      },
      {
        category: "Ease of Use",
        score: "4.2",
        explanation:
          "The trial starts from a registration form, with no card, and clients book themselves once services and hours are set. The phone app and the web tools are not the same product surface, so a salon owner still needs the browser for inventory and shifts.",
      },
      {
        category: "Support",
        score: "4.0",
        explanation:
          "Booksy publishes a help center for Boost, payouts, inventory, and calendar import, and the pricing page says the trial includes setup guidance. Published response times are not on that page.",
      },
      {
        category: "Integrations",
        score: "3.6",
        explanation:
          "Instagram, Facebook, and Reserve with Google are booking buttons. Google and Apple calendars come in as a file import, not a live sync. The public pages do not offer a shop-owner API key, a Zapier app, or an Albato connector.",
      },
    ],
    pros: [
      "A beauty marketplace listing is included, and visibility can be turned off without losing the booking tools",
      "One subscription covers booking, reminders, waitlists, forms, gift cards, memberships, and 2,000 marketing texts a month",
      "Card reader, Tap to Pay, and keyed payments are built in, with a free next-business-day payout",
      "Deposits, cancellation fees, and a waitlist are the no-show tools, and clients are not charged a booking fee",
      "A solo user stays at $29.99 a month, with a 14-day trial and no card required",
    ],
    cons: [
      "Each extra staff user is $20 a month, and the current pricing page has no unlimited-staff price",
      "Boost can bill 30% of a new client's first visit, with a $10 minimum and a $100 cap, and only if you leave it on",
      "Inventory and shifts are on the web and tablet, not in the phone app",
      "Google Calendar is a one-time file import, not a two-way sync, and there is no public Zapier or Albato connector",
      "The marketplace is for beauty and wellness search. A consultant or a clinic is outside the audience Booksy is built to attract",
    ],
    bestForEditorial:
      "Booksy fits a solo barber, stylist, or nail tech, and a small salon that wants clients to book without a phone tag and wants to be findable by people already searching Booksy. A one-chair shop pays $29.99 and can leave Boost off. A shop adding chairs pays $20 for each extra calendar. Wellness providers who sell appointments the same way, such as a lash or brow tech, are in the same product. A consultant, a medical office, or a team that needs live Google Calendar sync and a CRM connection should use a general scheduler.",
    whoShouldAvoid:
      "Skip Booksy if the work is not a bookable beauty or wellness service. The marketplace will not fill a consulting calendar. Skip it if the team is large and the $20 staff fee is the budget problem: five users are $109.99 a month before tax, processing, and any Boost charges. Skip it if bookings must stay in two-way sync with Google Calendar or flow into another CRM. Square Appointments is the comparison when you already take payments on Square and do not need Booksy's marketplace. Setmore and Acuity are the comparison when you want scheduling without a beauty app.",
    pricingSummary:
      "As of November 2026, Booksy's US pricing page lists $29.99 a month plus tax for one user and $20 a month for each additional user. Two users are $49.99. Five users are $109.99. Those totals are the published per-user math, and Booksy's own pricing article uses the same figures. The page does not list a flat unlimited-staff plan. The subscription is month to month and can be canceled. A 14-day trial does not require a card. Tax is extra. Payment processing, card readers, and Boost are not inside the $29.99.",
    pricingTiers:
      "There is one feature set. Booking, marketing, client tools, reports, waitlists, forms, gift cards, memberships, and no-show tools are listed as included. Marketing texts include 2,000 a month. Appointment confirmations and reminders are separate and are not metered. Gift cards and no-show charges use the standard mobile processing rate. Mobile and keyed payments are 2.69% + $0.30. The Booksy card reader is 2.49% + $0.10. Tap to Pay is 2.49% + $0.20. The Stripe Reader M2 is $53.10 plus shipping. The Stripe Reader S710 is $299 plus shipping. Next-business-day payouts are free, with some exclusions. A fast payout, in 30 minutes or less, costs 1.5% of the payout and only covers that day's Booksy-processed funds, paid to a verified debit card. Boost has no monthly fee. If a client books for the first time while Boost is on, Booksy charges 30% of that first visit, at least $10 and at most $100. A $50 haircut is a $15 charge in Booksy's own example. Tips are not included. A later visit by that client is not charged. Mark a no-show the same day or the Boost charge can still apply. Clients who book through your own profile link are how Booksy says you avoid the Boost fee while it is on. New clients who find you with Boost off are not commissioned.",
    costVsCompetitors:
      "A solo user at $29.99 is the price to set next to Square Appointments and Setmore, with processing and a reader on top if you take cards in the chair. The staff line is the part that moves: each calendar is another $20, and nothing on the current page caps that. Boost is a customer-acquisition cost, not a software cost, and it only applies to first visits Booksy attributes while the feature is on. Calendly and Acuity do not sell a beauty marketplace, and they do not bill a commission on a haircut. They also do not put the shop in front of people searching for a barber.",
    features: [],
    keyFeatures: [
      {
        name: "Online booking",
        description:
          "Clients see open times and book themselves, including from the Booksy app. Confirmations and reminders are included and are not drawn from the marketing-text allowance. The calendar can be color-coded, and appointments can be moved on the grid. You can accept or decline a request and block a client. A waitlist is included for slots that open up. Reserve with Google, an Instagram Book Now button, and a Facebook booking button are the other doors into the same calendar.",
      },
      {
        name: "Marketplace and Boost",
        description:
          "The listing is part of the subscription. Clients search for a service and a place, then open a profile with services, prices, photos, and reviews. Booksy's about page says 44 million users. The marketplace page says 65 million customers and also says new clients are not guaranteed, because discovery depends on location, demand, and the profile. You can hide the listing and keep using Booksy to book people you already have. Boost is optional extra visibility, including a recommended placement. It is free to switch on and bills only a qualifying first visit.",
      },
      {
        name: "Payments and no-shows",
        description:
          "Checkout can be a keyed or mobile charge, Tap to Pay on the phone, or a Booksy card reader. Deposits and cancellation fees are the published no-show tools, and they process at the mobile rate. They do not collect every missed appointment by themselves. A waitlist is the other tool when a slot opens. Standard payouts are the next business day. The 30-minute payout is the 1.5% option, limited to funds processed in Booksy that day.",
      },
      {
        name: "Clients, marketing, and the back office",
        description:
          "A client record holds contact details, booking history, photos, and notes. Custom forms and liability waivers are included. Gift cards and memberships are included, with processing fees on the card sale. Message blasts use the 2,000-text allowance. Inventory, including stock by location, is documented as a web and tablet tool for the owner, a manager, or a receptionist. Shifts and time off are marked as a web and tablet feature. The phone app is the calendar, clients, checkout, and marketing. Deeper reports are on the web and tablet. Booksy's feature page says the web product includes more than 16 revenue reports. A help article puts the newer report set above 20.",
      },
    ],
    integrations: [
      "Reserve with Google",
      "Instagram booking button",
      "Facebook booking button",
      "Google and Apple calendar file import",
      "Booksy card reader and Tap to Pay",
    ],
    integrationsIntro:
      "Booksy's public connections are booking doors and a calendar file, not a sync platform. Instagram and Facebook add a book button. Reserve with Google lists the business on Search and Maps. A Google or Apple calendar can be imported from an .ics file of up to 5,000 events. Imported events become walk-in appointments on the person who uploaded the file, from the start of the current month through two years ahead. That is not a live two-way sync. The US product pages do not list a Square connection. Booksy processes its own cards. Albato's published app directory does not list Booksy, and Booksy does not give a shop a self-serve API key or a Zapier app. Client data leaves through the product's own export, not through an automation connector.",
    alternatives: [
      {
        name: "Square Appointments",
        href: getSchedulingReviewUrl("square-appointments"),
        description:
          "Appointments inside Square payments, for a shop that already runs on Square and does not need Booksy's marketplace.",
        logoSrc: LOGOS.square,
      },
      {
        name: "Setmore",
        href: getSchedulingReviewUrl("setmore"),
        description:
          "A lower-priced scheduler with a free tier, for a service business that is not trying to be found in a beauty app.",
        logoSrc: LOGOS.setmore,
      },
      {
        name: "Acuity Scheduling",
        href: getSchedulingReviewUrl("acuity-scheduling"),
        description:
          "Intake forms and packages for consultants and coaches, without a barber marketplace.",
        logoSrc: LOGOS.acuity,
      },
      {
        name: "SimplyBook.me",
        href: getSchedulingReviewUrl("simplybookme"),
        description:
          "A customizable booking site for salons and local services that want the calendar more than the consumer app.",
        logoSrc: LOGOS.simplybookme,
      },
    ],
    faqs: [
      {
        q: "How much does Booksy cost?",
        a: "Booksy's US pricing page, checked in November 2026, lists $29.99 a month plus tax for one user and $20 a month for each additional user. Five users are $109.99 before tax. Processing, card readers, and Boost are extra. The page does not list an unlimited-staff price.",
      },
      {
        q: "What does Booksy Boost cost?",
        a: "Boost has no monthly fee. If a client books for the first time while Boost is on, Booksy charges 30% of that first visit, at least $10 and at most $100. A later visit is not charged. Mark a no-show the same day or the fee can still be billed. Clients who book through your own profile link are excluded, according to Booksy.",
      },
      {
        q: "Does Booksy charge for every new client?",
        a: "No. Booksy says it does not take a commission on clients who find you through your own marketing, or on Booksy when Boost is off. The 30% charge is only for a first visit Booksy attributes while Boost is on.",
      },
      {
        q: "Will Booksy's marketplace fill the book?",
        a: "Booksy says it can, and also says it is not guaranteed. Discovery depends on the city, demand, and the profile. Booksy's pages cite 44 million and 65 million for the audience, so treat either figure as the company's, not a promise of bookings. You can hide the listing and still take appointments.",
      },
      {
        q: "What are Booksy's card rates?",
        a: "Mobile and keyed payments are 2.69% + $0.30. The Booksy card reader is 2.49% + $0.10. Tap to Pay is 2.49% + $0.20. Next-business-day payouts are free. A payout in 30 minutes costs 1.5% and only covers that day's Booksy payments, sent to a verified debit card.",
      },
      {
        q: "Can I run Booksy from the phone?",
        a: "The phone app covers the calendar, clients, checkout, and marketing. Inventory is documented as web and tablet only. Shifts and the deeper reports are on the web and tablet as well.",
      },
    ],
    methodology: SCHEDULING_METHODOLOGY,
    compareLinks: [
      { label: "Square Appointments vs Acuity", href: getSchedulingCompareUrl("square-appointments-vs-acuity-scheduling") },
      { label: "Acuity vs Setmore", href: getSchedulingCompareUrl("acuity-scheduling-vs-setmore") },
      { label: "SimplyBook.me vs Setmore", href: getSchedulingCompareUrl("simplybookme-vs-setmore") },
    ],
    compareSectionTitle: "Compare Booksy with other scheduling software",
    bestPayrollSoftwareHref: SCHEDULING_BEST_SOFTWARE,
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestRoundupLabel: "Best scheduling software (2026) — full roundup",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "Scheduling software hub", href: SCHEDULING_HUB },
      { label: "Best scheduling software", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Best for service businesses", href: getSchedulingBestForUrl("service-business") },
      { label: "Best for freelancers", href: getSchedulingBestForUrl("freelancers") },
      { label: "Scheduling for salons and spas", href: "/scheduling/guides/how-scheduling-software-helps-salons-and-spas" },
      { label: "How scheduling software reduces no-shows", href: "/scheduling/guides/how-scheduling-software-reduces-no-shows" },
      { label: "Online booking software", href: "/scheduling/guides/online-booking-software-explained" },
      { label: "How appointment reminders work", href: "/scheduling/guides/how-appointment-reminders-work" },
      { label: "How much scheduling software costs", href: "/scheduling/guides/how-much-scheduling-software-costs" },
      { label: "Appointment scheduling for service businesses", href: "/scheduling/guides/appointment-scheduling-for-service-businesses" },
    ],
  },

  "7shifts": {
    toolName: "7shifts",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.2",
    startingPrice: "Free for 1 location, or from $39.99/location/mo billed annually",
    bestFor:
      "restaurants that schedule hourly staff against sales and need a time clock, labor tools, and a POS connection",
    visitUrl: "https://www.7shifts.com/",
    logoSrc: LOGOS.sevenShifts,
    quickVerdict:
      "7shifts is restaurant workforce software: schedules, a time clock, labor cost, and team chat. Comp is free for one location and 15 people. Paid plans run $44.99 to $149.99 per location each month. Pro stops at 60 employees. Payroll is included on Premium in the US, and other paid plans add a monthly payroll fee plus a fee per employee.",
    quickVerdictParagraphs: [
      "7shifts is built for the restaurant schedule, not for booking a guest a table. Managers publish shifts, employees set availability and request time off, and the phone app shows the schedule. A time clock, labor cost against POS sales, tips, and tasks sit on higher plans. It does not take guest orders or keep the books. 7shifts says more than 55,000 restaurants use it. That figure is the company's.",
      "The plans page, checked in November 2026, lists four plans, priced per location, with 10% off for annual billing. Comp is free, one location, up to 15 employees: basic scheduling, availability, time off, and one-way announcements. Essentials is $44.99 a month, or $39.99 billed annually, for up to 30 employees, and adds templates, team chat, a basic time clock, and custom permissions. Pro is $89.99, or $79.99 billed annually, for up to 60 employees, plus labor cost and compliance tools, role wages, PTO balances, and a manager log book. Premium is $149.99, or $134.99 billed annually, and adds tip management, task lists, an hourly labor forecast, and labor recommendations. A new account gets 14 days of Pro with no card. After that, the account moves to Comp, a paid plan, or it expires.",
      "A second location is another full subscription. Franchise pricing is a quote. Pro covers up to 60 employees. Payroll is included on Premium and is available only in the United States. On Premium you still pay the per-employee payroll fee. On Essentials and Pro, payroll is the monthly fee plus the fee per employee per month: $39.99 per location and $6 per employee paid.",
    ],
    ratingBreakdown: [
      {
        category: "Features",
        score: "4.5",
        explanation:
          "Scheduling, availability, and shift trades start on the free plan. Chat, a time clock, labor cost, tips, and tasks are plan-gated. The product is a workforce system for restaurants, not a POS.",
      },
      {
        category: "Pricing",
        score: "3.8",
        explanation:
          "Comp is free inside a 15-person, one-location limit. Paid plans are per location, from $39.99 to $134.99 a month on annual billing. Pro stops at 60 employees. Tip management, tasks, and the manager log can be add-ons. Payroll is included on Premium in the US, and you still pay per employee. Other paid plans add a monthly payroll fee plus that per-employee fee.",
      },
      {
        category: "Ease of Use",
        score: "4.2",
        explanation:
          "The phone app carries the schedule, announcements, and chat on the plans that include them. The 14-day trial opens Pro without a card. POS connections are set up in the web app, and some systems need the POS vendor in the loop.",
      },
      {
        category: "Support",
        score: "4.0",
        explanation:
          "The plan comparison lists chat and live support for the first 60 days. The payroll pages say implementation and a payroll specialist are included with that product. Ongoing support after 60 days is not spelled out on the plans page.",
      },
      {
        category: "Integrations",
        score: "4.4",
        explanation:
          "Self-serve POS connections include Toast, Square, Clover, TouchBistro, Lightspeed, SpotOn, and Shift4. Silverware, CAKE, Revel, and Squirrel need the POS partner and about seven days. Toast charges its own $50 per location for integration access.",
      },
    ],
    pros: [
      "Schedules, availability, time off, shift trades, and the phone app start on the free Comp plan",
      "Labor cost and compliance tools on Pro use POS sales, so the schedule can be checked against what the store is actually doing",
      "Self-serve connections for Toast, Square, Clover, TouchBistro, Lightspeed, SpotOn, and Shift4",
      "Tip management and task lists can be bought alone or taken inside Premium",
      "A 14-day Pro trial does not ask for a card, and a paid plan is month to month unless you take an enterprise term",
    ],
    cons: [
      "Comp stops at one location and 15 employees, and it does not include team chat or a time clock",
      "Every paid plan is per location, so a second restaurant is a second subscription",
      "Pro stops at 60 employees, above Essentials at 30 and Comp at 15",
      "7shifts Payroll is only available in the United States. Premium includes it, and you still pay per employee. Essentials and Pro add a monthly payroll fee plus that per-employee fee",
      "Toast's integration access is a Toast charge of $50 per location, on top of 7shifts",
    ],
    bestForEditorial:
      "7shifts fits an independent restaurant, cafe, coffee shop, bar, quick-service counter, or full-service dining room that builds a weekly schedule around hourly roles and wants that schedule on the employee's phone. A single site with 15 or fewer people can stay on Comp if chat and a time clock are not required. A site that needs the clock, templates, and messaging is on Essentials, up to 30 people. Labor cost, overtime warnings, role wages, and PTO balances are the reason to move to Pro, which covers up to 60 employees. Premium is the plan when tips, task lists, the hourly forecast, and US payroll should be in the subscription. A group or franchise should ask for the enterprise quote rather than multiplying the card price and hoping it holds.",
    whoShouldAvoid:
      "Skip 7shifts if the business is not a restaurant. The labor tools assume shifts, roles, tips, and a POS. A salon or a clinic that needs guest booking is looking at a different product. Skip it if you need a register: 7shifts does not replace Toast, Square, or Clover. Skip it if the only job is a simple staff rota and the per-location price is more than that rota is worth. Skip 7shifts Payroll outside the United States. The payroll product is US-only, including the payroll that comes with Premium.",
    pricingSummary:
      "As of November 2026, 7shifts prices new customers per location. Comp is free for one location and up to 15 employees. Essentials is $44.99 a month, or $39.99 a month billed annually, up to 30 employees. Pro is $89.99, or $79.99 billed annually, up to 60 employees. Premium is $149.99, or $134.99 billed annually. Annual billing is the advertised 10% discount. The plans page says these are new-customer prices and can change. Payment is by card, or ACH on request. Cancel and you are billed for the current month unless an enterprise term says otherwise. There is no published setup fee for the scheduling product.",
    pricingTiers:
      "Comp includes building and publishing a schedule, shift offers, trades, and open shifts, availability, time off, the mobile app, and one-way announcements. Essentials adds schedule templates, approval of availability changes, paid and unpaid breaks on the schedule, team chat, SMS reminders, a basic time clock on a tablet, computer, phone, or POS, punch edits, a tip-declaration prompt, and custom permissions. Pro adds labor compliance and labor cost tools, wages by role, PTO and sick balances, break tracking, overtime notices, and the manager log book, for up to 60 employees. Premium adds tip management, task management, permission templates, an advanced hourly labor forecast, labor recommendations, deeper reporting, and 7shifts Payroll in the United States. Tip management is also $49.99 per location as an add-on, plus $1 per instant tip payout, paid by the restaurant or the employee. Task lists are $12.99 per location. The manager log book is $14.99 per location on plans that do not already include it. Payroll on Premium still charges the published $6 per employee paid. On Essentials and Pro, payroll is the published $39.99 per location each month plus $6 per employee paid. 7shifts Payroll is not sold outside the US. QuickBooks is the accounting connection named for payroll journals.",
    costVsCompetitors:
      "Judge 7shifts by the location count first. One small restaurant can start at $0 and pay only when it needs chat, a clock, or labor math. Two sites on Pro, billed monthly, are $179.98 before payroll, tips, or tasks. That is the published location price times two, not a negotiated enterprise rate. A guest-booking tool such as Square Appointments does not do this job. A general staff scheduler may be cheaper when you do not need POS sales in the labor budget. 7shifts is the product when the schedule and the sales should sit in one place, and the POS on your counter is one it actually connects.",
    features: [],
    keyFeatures: [
      {
        name: "Scheduling",
        description:
          "Managers build and publish a schedule. Employees offer a shift, trade, or claim an open one, and they submit availability and time off. That set is on Comp. Essentials adds templates, a manager's approval on availability changes, and paid or unpaid breaks on the schedule. The comparison also lists sections, stations, and a weather forecast as scheduling context on the advanced set. The phone app shows the published schedule, hours, and time off. A second location needs its own subscription. Comp cannot be the plan for a group.",
      },
      {
        name: "Time clock and attendance",
        description:
          "A time clock starts on Essentials: tablet, computer, phone, or the POS, with punch edits and a prompt for employees to declare tips. Pro is where role wages, PTO accruals, and break tracking sit, along with the labor-compliance tools. Those include a warning before overtime, a block on clocking in away from the restaurant, and state labor-law tools with custom attestations. Timecards are the bridge to payroll. They are not payroll. Comp has no clock. A 2026 plan notice says Comp accounts lose 7punches.",
      },
      {
        name: "Labor cost",
        description:
          "Pro is the plan that names labor cost and compliance. The idea is to set a labor target against projected sales and see scheduled labor next to sales the POS already recorded. Premium adds an hourly forecast and labor recommendations, and the comparison lists schedules that can be generated from those targets. None of this saves labor by itself. It shows the gap between the roster and the sales. POS sales have to be connected, and that connection is configured in the web app. Budgeting by department is listed with the labor tools. Confirm it is on the plan you are quoted, because the plan cards name labor cost on Pro and the hourly forecast on Premium.",
      },
      {
        name: "Chat, tips, tasks, and the team record",
        description:
          "Essentials adds individual and group chat, SMS reminders for new schedules and shift-pool requests, read receipts on announcements, and shift notes. Comp is one-way announcements only. Pro adds a record of sick days, late arrivals, and no-shows, recognition, stored documents, certification expiry, shift feedback, and a performance note over time, plus the manager log book. Premium, or the add-ons, cover tip pools and task lists. Tip management can pay tips instantly, send them to payroll, and show employees a mobile tip report. Hiring tools, including job posts and interview scheduling, are not on Comp. The comparison lists them without a plan name, so confirm the tier.",
      },
    ],
    integrations: [
      "Toast",
      "Square",
      "Clover",
      "TouchBistro",
      "Lightspeed L-Series, U-Series, and K-Series",
      "SpotOn",
      "Shift4 (POSitouch, Harbortouch, Future POS)",
      "Silverware, CAKE, Revel, and Squirrel",
      "7shifts Payroll",
      "QuickBooks (payroll journals)",
    ],
    integrationsIntro:
      "A POS connection is how 7shifts gets sales and, when you turn it on, actual labor. The help center lists a self-serve setup for Toast, Square, TouchBistro, Clover, Lightspeed, SpotOn, and the Shift4 family. Silverware, CAKE, Revel, and Squirrel start in 7shifts and finish with the POS partner, in about seven days. You map roles, import employees, and choose sales, labor, and schedule enforcement if that POS supports it. Settings live in the web app. Connecting does not rewrite the POS. Toast bills $50 per location for its own integration access, and Toast wage sync is hourly roles only. The plan comparison splits basic integrations (POS, timecards, API) from advanced ones (schedule enforcement and payroll). Confirm schedule enforcement is on your plan. Payroll can sync tips and hours. It is included on Premium in the United States, and you still pay per employee. On Essentials and Pro it is a monthly fee plus a fee per employee per month. It is not available outside the US.",
    alternatives: [
      {
        name: "Square Appointments",
        href: getSchedulingReviewUrl("square-appointments"),
        description:
          "Guest booking inside Square, for a shop that needs appointments. It is not a restaurant labor schedule.",
        logoSrc: LOGOS.square,
      },
      {
        name: "Booksy Biz",
        href: getSchedulingReviewUrl("booksy"),
        description:
          "Client booking and a marketplace for barbers and salons, not hourly restaurant labor.",
        logoSrc: LOGOS.booksy,
      },
      {
        name: "Toast",
        href: getPosReviewUrl("toast-pos"),
        description:
          "The restaurant POS. 7shifts connects to it for sales and labor. Toast still runs the register.",
        logoSrc: "/Logos/toast.png",
      },
    ],
    faqs: [
      {
        q: "How much does 7shifts cost?",
        a: "The plans page, checked in November 2026, lists Comp at $0 for one location and up to 15 employees. Essentials is $44.99 per location each month, or $39.99 billed annually, up to 30 employees. Pro is $89.99, or $79.99 annually, up to 60 employees. Premium is $149.99, or $134.99 annually. A second location is another subscription. Franchise pricing is a quote.",
      },
      {
        q: "Is there a free 7shifts plan?",
        a: "Yes. Comp is free for a single location with up to 15 employees. It includes basic scheduling, availability, time off, shift trades, the mobile app, and one-way announcements. Team chat and the time clock start on Essentials. New accounts also get 14 days of Pro with no card. If you do not pick Comp or a paid plan when the trial ends, the account expires.",
      },
      {
        q: "Does 7shifts include payroll?",
        a: "On Premium, in the United States, yes. You still pay the per-employee payroll fee, published at $6 per employee paid. On Essentials and Pro, payroll is a monthly fee plus that per-employee fee, published at $39.99 per location and $6 per employee paid. 7shifts Payroll is not available outside the US.",
      },
      {
        q: "Does 7shifts work with Toast and Square?",
        a: "Yes. Both are self-serve connections, along with Clover, TouchBistro, Lightspeed, SpotOn, and Shift4. The link can bring in sales and labor. Toast charges $50 per location for Toast integration access. Schedule enforcement depends on the POS and on your 7shifts plan.",
      },
      {
        q: "Can one 7shifts account cover several restaurants?",
        a: "Each location is priced on its own. Comp is limited to one location. Groups and franchises are told to contact sales for a quote. The plans page does not publish a volume discount.",
      },
      {
        q: "Is 7shifts a restaurant POS?",
        a: "No. It schedules staff, clocks time, and, on higher plans, compares labor with POS sales. Orders, payments, and the guest check stay in the POS.",
      },
    ],
    methodology: SCHEDULING_METHODOLOGY,
    compareLinks: [
      { label: "Square Appointments vs Acuity", href: getSchedulingCompareUrl("square-appointments-vs-acuity-scheduling") },
      { label: "Acuity vs Setmore", href: getSchedulingCompareUrl("acuity-scheduling-vs-setmore") },
      { label: "SimplyBook.me vs Setmore", href: getSchedulingCompareUrl("simplybookme-vs-setmore") },
    ],
    compareSectionTitle: "Compare 7shifts with other scheduling software",
    bestPayrollSoftwareHref: SCHEDULING_BEST_SOFTWARE,
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestRoundupLabel: "Best scheduling software (2026) — full roundup",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "Scheduling software hub", href: SCHEDULING_HUB },
      { label: "Best scheduling software", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Best for teams", href: getSchedulingBestForUrl("teams") },
      { label: "Scheduling for restaurants", href: "/scheduling/guides/how-scheduling-software-helps-restaurants" },
      { label: "How shift scheduling works", href: "/scheduling/guides/how-shift-scheduling-software-works" },
      { label: "Appointments vs employee scheduling", href: "/scheduling/guides/appointment-scheduling-vs-employee-scheduling" },
      { label: "How scheduling affects labor cost", href: "/scheduling/guides/how-scheduling-software-affects-labor-costs" },
      { label: "Employee scheduling laws", href: "/scheduling/guides/employee-scheduling-laws-businesses-should-know" },
      { label: "Time clocks and POS", href: "/pos/guides/employee-time-clocks-and-labor-with-pos" },
      { label: "POS software hub", href: "/pos" },
    ],
  },
  hotschedules: {
    toolName: "HotSchedules by Fourth",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "3.9",
    startingPrice: "Custom quote",
    bestFor:
      "multi-unit restaurants and hospitality groups that want sales-based scheduling and will read Fourth's quote before adding payroll, hiring, or inventory",
    visitUrl: "https://www.fourth.com/product/hotschedules",
    quickVerdict:
      "HotSchedules is Fourth's workforce scheduling and labor product for restaurants and hospitality. Fourth sells it by quote. Schedules, demand forecasts, and labor rules are the product this review covers. Payroll, hiring, inventory, and the Restaurant Operations Suite are separate Fourth products.",
    quickVerdictParagraphs: [
      "HotSchedules is the workforce scheduling and labor management product offered by Fourth. A HotSchedules review is a review of that product. Fourth's HotSchedules page describes schedules built from sales and labor data, staffing matched to demand, mobile updates, labor-law alerts, and POS connections that include PAR POS, Toast, Oracle Micros, and NCR Aloha. The same page also talks about hiring, payroll, tip payouts, and earned wages. Those jobs live on other Fourth products. This page keeps them on their own lines.",
      "Fourth's scheduling page describes the restaurant workflow in three steps. Implementation sets labor rules, such as how many servers and bartenders a sales level requires. A forecast then builds house shifts from that demand. Auto-schedule assigns people using availability, skill, and labor laws. Employees can request a swap, a release, or a pickup, and ask for time off, from the HotSchedules app. The US App Store lists that app at $2.99 and says it requires an employer account. Fourth does not publish a HotSchedules subscription price. The product page invites a demo.",
      "The fit is a restaurant group, a franchise, or a multi-unit hospitality operator that wants those labor rules, a POS-fed forecast, and above-store labor reports, and that will read the order. A single independent restaurant can ask for the same quote. A buyer who needs a monthly fee before the first call can price that decision on a vendor that prints a plan card. Fourth's published savings figures, including a 5% labor-cost reduction and a 75% cut in scheduling time, are Fourth's figures. They are not a promise that a new schedule will hit those numbers.",
    ],
    ratingBreakdown: [
      {
        category: "Features",
        score: "4.4",
        explanation:
          "Fourth's scheduling and forecasting pages describe drag-and-drop schedules, availability, time off, shift swaps, auto-schedule, sales forecasts, labor rules, overtime and Fair Workweek alerts, messaging, and above-store labor reports. LogBook and time and attendance are described on their own Fourth pages as part of the HotSchedules workforce platform. Payroll, PeopleMatter, and inventory have separate product pages.",
      },
      {
        category: "Pricing",
        score: "3.2",
        explanation:
          "The HotSchedules pages checked in December 2026 list a demo and no subscription fee, no per-location card, and no employee cap. The US App Store lists the employee app at $2.99, which is separate from the business quote. Tip-transfer fees and Fourth's other products are additional lines when the order includes them.",
      },
      {
        category: "Ease of Use",
        score: "3.7",
        explanation:
          "The App Store listing describes schedule viewing, swaps, pickups, releases, time off, calendar sync, and messaging for people who already have an employer account. Fourth's scheduling page says labor rules are configured during implementation. This score follows that published path.",
      },
      {
        category: "Support",
        score: "4.0",
        explanation:
          "Fourth publishes a US sales line, 877-539-5156, and a US support line, 877-720-8578, on its product pages. The App Store listing says HotSchedules customer care is available 24 hours a day. The score reflects that published coverage.",
      },
      {
        category: "Integrations",
        score: "4.1",
        explanation:
          "The HotSchedules page names PAR POS, Toast, Oracle Micros, and NCR Aloha for sales and labor sync. The LogBook page says more than 30 restaurant POS integrations are available. Fourth's scheduling page says data can move both ways and that clock times can follow the schedule. Each connector still belongs on the order. PeopleMatter's marketplace is a separate hiring product.",
      },
    ],
    pros: [
      "Fourth's scheduling page describes labor rules, a demand forecast, and auto-schedule that assigns shifts from availability, skill, and labor laws",
      "Forecast pages describe up to seven years of POS history, weather, local events, and a manager's manual adjustment before the schedule is built",
      "The employee app covers swaps, pickups, releases, time off, and messaging, and the scheduling page adds department, store, and company-wide messages plus Google Calendar sync",
      "Named POS connections include PAR POS, Toast, Oracle Micros, and NCR Aloha, with two-way schedule sync described on the scheduling page",
      "LogBook shift notes, tasks, and incident records are described as a HotSchedules solution, and labor reports are described at store, regional, and national level",
      "Fourth publishes sales and support phone numbers, and the app listing says customer care runs 24 hours a day",
    ],
    cons: [
      "Fourth does not publish a HotSchedules subscription price, a location cap, or an employee cap, so the business fee arrives in a quote",
      "The US App Store lists the HotSchedules employee app at $2.99, and the listing requires an employer account",
      "Fourth HR & Payroll, PeopleMatter, MacromatiX, and the Restaurant Operations Suite are separate products, even when a HotSchedules page mentions pay or hiring",
      "Digital tip payout and earned wage access run through Fuego. Fourth's tip page lists employee transfer fees and says the employer subscription for those payouts is $0",
      "Labor rules are set during implementation, so the first schedule is a vendor setup rather than a card checkout",
      "Compliance alerts for overtime, breaks, minors, and Fair Workweek are operational warnings. They do not make a schedule legal",
    ],
    bestForEditorial:
      "HotSchedules fits a full-service restaurant, a quick-service brand, a bar, a cafe group, or a franchise that builds the weekly roster from sales and wants that roster, the forecast, and the labor rules shared across locations. Fourth's forecasting page names quick service, full service, cafes, bars, pizzerias, pubs, bakeries, and catering as the restaurants it is built for. A regional operator who wants store-level labor next to a national view is the buyer the scheduling page describes, with reports for sales and labor, labor variance, and a proforma. A growing group that already plans to buy Fourth payroll or PeopleMatter can still buy HotSchedules as its own line and add those products when the order says so. A single restaurant can request the same demo. The quote should name the location count, the forecast, the clock, LogBook, and any POS connector before the signature.",
    whoShouldAvoid:
      "Choose a published-price scheduler when the business needs a monthly number before it will take a demo. 7shifts prints a per-location card. Homebase, Deputy, and When I Work print plan cards too. HotSchedules answers that question with a quote. Skip HotSchedules when the business is not a restaurant or a hospitality operation. The labor rules, the forecast, and the POS list assume shifts, guest demand, and a restaurant register. Skip it when the purchase is meant to replace the POS, the books, or the inventory system. Orders and payments stay in the POS. Inventory is MacromatiX, a separate Fourth product. Skip Fourth HR & Payroll on this review's recommendation when the only open question is the schedule. Payroll filing, tax, benefits, and PeopleMatter hiring are a second purchase.",
    pricingSummary:
      "As of December 2026, Fourth does not publish a HotSchedules subscription price. The product page at fourth.com/product/hotschedules invites a demo and says try it free. It does not list a trial length, a free location, a per-location fee, a per-employee fee, or a monthly and annual toggle. The business price, the term, and any implementation fee are in the order Fourth sends. A blog estimate is not that price. The starting price on this review is a custom quote for that reason.",
    pricingTiers:
      "Budget the HotSchedules scheduling and labor line first. Then read the rest of the quote as separate lines. Fourth's time-and-attendance page describes punches, WebClock, geofencing, break and late-clock alerts, punch-edit acknowledgment, and a payroll export, and its FAQ places that clocking inside the HotSchedules platform. The HR and payroll page still names WebClock as the time product payroll connects to, so the order should say whether the clock is included. LogBook is described as a solution within HotSchedules. The paper Manager's RedBook on the same page is a physical logbook, a different item. Fourth's tip pages describe pooling and digital payout that managers approve in HotSchedules. The employer side of those payouts is listed at no implementation fee, no subscription fee, and no tip-payment fee. Employee transfers are listed at $0.50 for ACH, $1 for same-day ACH, $2 to a card, and $0 to the Fuego Visa card. The US App Store lists the HotSchedules app at $2.99 and requires an employer account. Fourth Enterprises, LLC publishes the Android app, which also requires an employer account. Confirm the Play price at download. Fourth HR & Payroll, PeopleMatter, MacromatiX, Fourth iQ, and the Restaurant Operations Suite are additional Fourth products when the order includes them.",
    costVsCompetitors:
      "A buyer can model 7shifts from a public card before anyone picks up the phone. Comp is $0 for one location and up to 15 employees. Essentials is $44.99 per location each month, or $39.99 billed annually, up to 30 employees. Pro is $89.99, or $79.99 annually, up to 60. Premium is $149.99, or $134.99 annually. Homebase, Deputy, and When I Work also print plan prices. HotSchedules does not, so a 10-person or 25-person HotSchedules total does not exist until Fourth quotes it. That gap matters most for one restaurant. It matters less for a group that already expects a vendor rollout, shared labor rules, and a forecast tied to the register. Put Fourth's quote next to the 7shifts plan that contains the same jobs. Scheduling alone is a different bill from scheduling plus a clock, a forecast, tips, and payroll. Our 7shifts review covers that card in full, and the 7shifts vs HotSchedules comparison is the head-to-head page.",
    features: [],
    keyFeatures: [
      {
        name: "Employee scheduling",
        description:
          "Fourth's scheduling page describes a drag-and-drop schedule, availability, time off, PTO, and hours in one place, plus overtime alerts and weather alerts. After the schedule is posted, employees request a swap, a release, or a pickup, and managers approve from the phone. Approved changes update the roster. The employee app, which requires an employer account, is where Fourth says those requests, calendar sync, and notifications live. The US listing also describes broadcast and one-to-one messages. A restaurant uses this to cover a Friday night without a group text and a paper roster that disagree.",
      },
      {
        name: "Labor forecasting and cost",
        description:
          "This is the part of HotSchedules that general employee schedulers usually leave out. Fourth says implementation sets the labor rule, for example two servers and one bartender for every $2,000 in Friday sales. The forecast reads POS history, up to seven years on the forecasting page, plus weather and local events. Managers can adjust the forecast for a game, a holiday, or a promotion. Auto-schedule then creates house shifts and assigns people against availability, skill, and labor laws. The forecasting page also describes minimum and maximum shift lengths, minimum staffing, and variable workload rules. Reports named on the scheduling page include sales and labor, labor variance, and a proforma. Fourth says this can cut labor cost. The pages do not guarantee a savings figure for a given restaurant. The forecast is only as current as the POS feed.",
      },
      {
        name: "Time and attendance",
        description:
          "Fourth's time-and-attendance page describes a cloud clock that compares scheduled hours with actual hours, flags approaching overtime, and exports punches in a payroll file's format. WebClock is the browser clock on that page. Employees punch with a POS ID or HotSchedules credentials from a phone, a tablet, or a store computer. Geofencing can limit where a punch is accepted. Managers get alerts for late punches and missed meals or breaks. An edited punch waits for the employee to acknowledge it at the next login. The FAQ on that page says this clocking sits in the HotSchedules platform. Fourth's payroll page describes payroll as a separate solution that connects to HotSchedules and to WebClock. Confirm the clock is on the HotSchedules order before you treat punches as included.",
      },
      {
        name: "Team communication and LogBook",
        description:
          "The scheduling page describes texts and messages by department, by company, or to one person, including a broadcast that can go out before employees open the new schedule. Shift-change requests stay in the same app. LogBook, on Fourth's restaurant manager logbook page, is where managers write shift notes, attach photos, assign tasks, and record incidents, temperature checks, and other shift detail. Fourth says tasks store a date, a time, and an IP stamp, and that entries are archived. The FAQ on that page calls LogBook a solution within HotSchedules. The paper Manager's RedBook sold beside it is a printed book. Ask which one the quote includes. Messaging here is for the crew that is already hired. Applicant texting is a PeopleMatter feature.",
      },
      {
        name: "Multi-location restaurants and labor alerts",
        description:
          "A single dining room can run one roster. A group has to keep the same labor rule, the same minor-worker limits, and a view above the store. Fourth's scheduling page describes workforce data at the individual, regional, and national level, and it says an in-house compliance team configures federal, state, and local rules so managers see alerts for overtime, Fair Workweek, and minor labor while they schedule. Late clocks, missed breaks, and overtime can alert again once time and attendance is connected. Those alerts are a reason a franchise operator looks at HotSchedules. They are warnings inside the rules someone configured. They are not a legal opinion, and they do not replace the operator's own wage-and-hour review. Fourth's headline location count on that page is 150,000, and the FAQ plus the HotSchedules product page say 120,000. Both numbers are Fourth's. The scheduling page also says more than 2 million users.",
      },
      {
        name: "Where HotSchedules stops and Fourth continues",
        description:
          "Fourth HR & Payroll is the payroll, tax, direct deposit, garnishment, and benefits product. Its page says it integrates with HotSchedules scheduling and WebClock, and it names Fuego for on-demand pay. PeopleMatter is the applicant-tracking and onboarding product, with career pages, texts to candidates, and E-Verify. MacromatiX is Fourth's separate QSR inventory and back-office product. The Restaurant Operations Suite page describes HotSchedules Workforce Management and Fourth Payroll together, with Fourth iQ as the AI layer. The HotSchedules scheduling and forecasting pages already describe AI forecasts inside the scheduling workflow. Ask whether the quote's forecast is that HotSchedules forecast, Fourth iQ, or both. Digital tip payout is a Fourth tip product that can feed HotSchedules and uses Fuego for the card. Each of those lines belongs on the order before it is treated as part of a HotSchedules subscription.",
      },
    ],
    integrations: [
      "PAR POS",
      "Toast",
      "Oracle Micros",
      "NCR Aloha",
      "Google Calendar",
      "WebClock",
      "Fourth HR & Payroll",
      "PeopleMatter",
      "Fuego",
    ],
    integrationsIntro:
      "A restaurant schedule gets useful when yesterday's sales and today's punches sit next to tomorrow's shifts. Fourth's HotSchedules page names PAR POS, Toast, Oracle Micros, and NCR Aloha for real-time sales and labor. The scheduling page adds guest and historical data, a push of the schedule to the POS and back, and clock-in enforcement through the employee clock. The LogBook page says more than 30 restaurant POS integrations are available. Fourth does not publish a matrix of which fields each register syncs, so the order should name the connector and the fields. Google Calendar sync is listed for the employee schedule. WebClock is Fourth's browser clock. Fourth HR & Payroll, PeopleMatter, and Fuego are separate Fourth products that can connect to the schedule. They are listed here so a buyer can see the path. A POS connection leaves those products on their own orders. Inventory stays with MacromatiX.",
    alternatives: [
      {
        name: "7shifts",
        href: getSchedulingReviewUrl("7shifts"),
        description:
          "Restaurant scheduling, a time clock, and labor tools with a published per-location price. The closest reviewed alternative when you want the fee before the demo.",
        logoSrc: LOGOS.sevenShifts,
      },
      {
        name: "Square Appointments",
        href: getSchedulingReviewUrl("square-appointments"),
        description:
          "Guest booking inside Square. Useful for a shop that books appointments. It is a different job from a restaurant labor schedule.",
        logoSrc: LOGOS.square,
      },
      {
        name: "Toast",
        href: getPosReviewUrl("toast-pos"),
        description:
          "A restaurant POS HotSchedules can use for sales and labor. Toast still runs the register and the guest check.",
        logoSrc: "/Logos/toast.png",
      },
    ],
    faqs: [
      {
        q: "What is HotSchedules?",
        a: "HotSchedules is Fourth's workforce scheduling and labor product for restaurants and hospitality. Managers build schedules from sales and labor rules, employees use the mobile app for shifts and messages, and a connected POS can feed the forecast. It is the product at fourth.com/product/hotschedules.",
      },
      {
        q: "What is the difference between Fourth and HotSchedules?",
        a: "Fourth is the provider. HotSchedules is its scheduling and labor product. Fourth also sells HR & Payroll, PeopleMatter for hiring and onboarding, MacromatiX for inventory, Fuego for pay access and tip cards, and the Restaurant Operations Suite that packages several of those products with Fourth iQ. A search for a Fourth HotSchedules review belongs on this page. A review of that wider suite would be a different product.",
      },
      {
        q: "How much does HotSchedules cost?",
        a: "Fourth does not publish a subscription price. The pages checked in December 2026 offer a demo and do not list a monthly fee, an annual discount, a free plan, or a location cap. Ask Fourth to quote HotSchedules on its own line, then list WebClock, LogBook, the POS connector, Fourth iQ, payroll, PeopleMatter, MacromatiX, and Fuego only if you intend to buy them. The US App Store lists the employee app at $2.99, separate from that quote.",
      },
      {
        q: "Does HotSchedules include payroll?",
        a: "Fourth sells payroll as Fourth HR & Payroll, a separate solution. That page says payroll connects to HotSchedules scheduling and to WebClock, and it includes tax filing, direct deposit, and Fuego on-demand pay. The HotSchedules marketing page discusses pay. The scheduling subscription and the payroll service are still different lines on the order.",
      },
      {
        q: "Does HotSchedules support multiple restaurant locations?",
        a: "Yes. Fourth's scheduling page describes labor data at the individual, regional, and national level, and the forecasting tools are built around store-specific rules. The price for a group is part of the quote. There is no published per-location card to multiply.",
      },
      {
        q: "Does HotSchedules integrate with restaurant POS systems?",
        a: "Fourth names PAR POS, Toast, Oracle Micros, and NCR Aloha on the HotSchedules page, and the LogBook page refers to more than 30 POS integrations. The scheduling page says sales, guest, and historical data can inform the forecast and that schedules can sync both ways. Confirm your register and which fields move before you count on it.",
      },
      {
        q: "What is the difference between HotSchedules and 7shifts?",
        a: "Both are restaurant workforce tools. 7shifts publishes location prices from $0 to $149.99 a month and sells US payroll as its own add-on, included in the Premium subscription aside from the per-employee fee. HotSchedules is quoted, and Fourth's payroll, hiring, and inventory products sit beside it. Read the 7shifts review for the card, and the 7shifts vs HotSchedules page for the direct comparison. Homebase, Deputy, and When I Work are broader hourly schedulers with public plan prices and their own payroll limits.",
      },
      {
        q: "Does HotSchedules have a mobile app?",
        a: "Yes. The US App Store lists HotSchedules at $2.99 for iPhone and iPad, requires iOS 17.1 or later, and says the app needs a HotSchedules account from the employer. The listing describes swaps, pickups, releases, time off, calendar sync, notifications, and messaging. Fourth Enterprises, LLC publishes the Android app under the same account requirement. Confirm the Play price at download. Customer care on the store listing is 24 hours a day.",
      },
    ],
    methodology: {
      title: "How we review scheduling software",
      sub: "Published product, price, and restaurant labor fit.",
      introParagraph:
        "This HotSchedules review scores the scheduling and labor product Fourth sells, using Fourth's product pages, the US App Store listing, and the packaging of the surrounding Fourth products. The scores follow that public record. Savings percentages on Fourth's pages stay labeled as Fourth's.",
      bullets: [
        "We separate HotSchedules scheduling, forecasting, and labor alerts from Fourth HR & Payroll, PeopleMatter, MacromatiX, Fuego, and the Restaurant Operations Suite.",
        "We treat a missing subscription card as a pricing fact. We do not fill it with a third-party estimate.",
        "We look at how a restaurant would staff to sales, move punches toward payroll, and run more than one location, and we say when a published-price scheduler is the clearer buy.",
      ],
    },
    compareLinks: [
      { label: "7shifts vs HotSchedules", href: getSchedulingCompareUrl("7shifts-vs-hotschedules") },
    ],
    compareSectionTitle: "Compare HotSchedules with other scheduling software",
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "Best scheduling software", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Scheduling for restaurants", href: "/scheduling/guides/how-scheduling-software-helps-restaurants" },
      { label: "How shift scheduling works", href: "/scheduling/guides/how-shift-scheduling-software-works" },
      { label: "Multi-location scheduling", href: "/scheduling/guides/multi-location-scheduling-explained" },
      { label: "What workforce scheduling is", href: "/scheduling/guides/what-is-workforce-scheduling" },
      { label: "How scheduling affects labor cost", href: "/scheduling/guides/how-scheduling-software-affects-labor-costs" },
      { label: "Scheduling and payroll", href: "/scheduling/guides/how-scheduling-software-integrates-with-payroll" },
      { label: "Employee scheduling laws", href: "/scheduling/guides/employee-scheduling-laws-businesses-should-know" },
      { label: "Payroll for restaurants", href: "/payroll/best-for/restaurants" },
      { label: "Time tracking software", href: "/time-tracking" },
      { label: "POS software hub", href: "/pos" },
    ],
  },
  deputy: {
    toolName: "Deputy",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.1",
    startingPrice: "$5/user/mo, or a $30 monthly minimum",
    bestFor:
      "hourly and shift-based teams that want a published per-user price for scheduling, a time clock, and labor rules, and will add payroll only on an annual Core or Pro plan in the US",
    visitUrl: "https://www.deputy.com/pricing",
    logoSrc: LOGOS.deputy,
    quickVerdict:
      "Deputy is workforce software for hourly shifts: schedules, a time clock, labor rules, and, on Core and Pro, auto-scheduling and demand forecasting. The US cards are $5, $6.50, and $9 per user each month. Payroll and HR are add-ons. This Deputy software review prices the workforce plans first.",
    quickVerdictParagraphs: [
      "Deputy is built for shift work across restaurants, retail, hospitality, healthcare, manufacturing, and job sites, not for booking a guest an appointment. Managers publish shifts. Employees set availability, request leave, swap or offer a shift, and clock in from a phone, a tablet, a watch, the web, or a shared kiosk. Lite is the scheduling and time-clock plan. Core adds auto-scheduling, demand forecasting, labor budgets, and a biometric kiosk. Pro adds location hierarchies, pay centers, and single sign-on. Deputy says more than 390,000 workplaces use it. That count is Deputy's.",
      "The US pricing page, checked in December 2026, lists Lite at $5, Core at $6.50, and Pro at $9 per user each month, before tax, billed upfront or in monthly installments. Managers and admins count as users. A monthly Lite, Core, or Pro invoice has a $30 minimum. A new user and an archived user are billed for the full month. There is no free plan. A new account starts on a Core trial of up to 31 days with no card. The help center says the default trial package is Core, and that completing setup tasks can add days. After the trial, the data stays frozen until a paid plan is chosen. The plan comparison offers a self-serve trial on Lite and Core, and it sends Pro through a contact form.",
      "Deputy Payroll enabled by Paycor is a separate US product on annual Core and Pro: the card lists $8 per user each month plus a $49 base, and it says that base and the per-employee fee vary by business size. Deputy HR is $2 per user each month in the US, UK, and Australia, with its own 30-day trial. A restaurant that wants sales, tips, and a named restaurant POS in one labor product should read the 7shifts review beside this one. A crew that needs estimates, dispatch, and invoices is looking at field service software. Deputy schedules the people and records the hours.",
    ],
    ratingBreakdown: [
      {
        category: "Features",
        score: "4.4",
        explanation:
          "Lite covers schedules, shift swaps, leave, availability, a time clock, messaging, and labor-law tools. Core adds auto-scheduling, demand forecasting, labor budgets, micro-scheduling, and a biometric kiosk. Payroll and HR are add-ons. Fair Workweek consent and geofencing are documented in the help center.",
      },
      {
        category: "Pricing",
        score: "3.9",
        explanation:
          "The US cards are public: $5, $6.50, and $9 per user each month before tax, with a $30 minimum on a monthly invoice. Headcount, including managers, sets the bill, and a user added or archived mid-month is billed for the whole month. Payroll and HR are extra.",
      },
      {
        category: "Ease of Use",
        score: "4.2",
        explanation:
          "The homepage offers a trial of up to 31 days with no card, and the help center says a new account opens on Core. Employees use the phone for the schedule, swaps, leave, and mobile clock-in. Wage rules, locations, and a POS feed are configuration, not a timed setup test.",
      },
      {
        category: "Support",
        score: "4.0",
        explanation:
          "The pricing FAQ says the $30 monthly minimum covers demonstrations, training, and 24/7 help. The Pro card lists 24/7 live chat, a dedicated customer success manager, and a sandbox. Core lists a customer success manager. Lite lists self-serve onboarding.",
      },
      {
        category: "Integrations",
        score: "4.2",
        explanation:
          "Deputy's integration pages name Square and Lightspeed for sales, QuickBooks and Xero for timesheets, and Gusto, ADP, and Paycor for payroll. Zapier is listed for other connections. A POS feed is what makes the Core forecast a sales forecast. Each connector still has to be turned on.",
      },
    ],
    pros: [
      "Lite includes scheduling, shift swaps, leave, availability, a time clock on phone, tablet, web, and watch, messaging, and labor-law tools at a published $5 per user",
      "Core adds auto-scheduling, demand forecasting, labor optimization, wage budgets, micro-scheduling, timesheet auto-approval, and a biometric kiosk",
      "The help center documents Fair Workweek consent warnings for named US jurisdictions, and a mobile geofence that can block a clock-in outside a set radius",
      "Square and Lightspeed can feed sales into the forecast, and Gusto, ADP, QuickBooks, Xero, and Paycor can take employee or timesheet data",
      "A Core trial of up to 31 days does not ask for a card, and a monthly plan can be changed without a penalty",
      "Deputy HR and Deputy Payroll are priced on their own cards, so a business can keep an outside payroll provider",
    ],
    cons: [
      "Every billed person, including managers and admins, is a user, and a monthly invoice has a $30 floor even when the per-user math is lower",
      "A user added or archived during the month is billed for the full month, so a seasonal roster does not prorate",
      "Auto-scheduling, demand forecasting, and labor budgets start on Core, not on the $5 Lite plan",
      "Deputy Payroll enabled by Paycor is US-only, requires annual Core or Pro, and the published $8 plus $49 card says the fee varies by business size",
      "Deputy HR is a separate $2 per user subscription in the US, UK, and Australia",
      "SMS sent from Deputy is extra. In the US the pricing FAQ lists 1 cent per 160 characters, before tax",
    ],
    bestForEditorial:
      "Deputy fits an hourly team that publishes a weekly roster and needs the same system to collect punches. A cafe, a retail shop, a clinic, a hotel, a plant, or a cleaning or construction crew can start on Lite when the job is the schedule, the clock, swaps, and leave. Core is the plan when the roster should be built from a forecast, a labor budget, and staff availability, which is the usual step for a restaurant or store whose sales swing by daypart, or a service business whose workload is lumpy. Pro is the plan when several sites need a location hierarchy, pay centers, and single sign-on. A franchise can standardize the schedule and the clock across sites. The homepage describes that use. A five-person shop still pays the $30 monthly floor on Lite. A 30-person service business on Core is a different bill, and a 75-person group should price Core and Pro before assuming the $5 card still describes the account.",
    whoShouldAvoid:
      "Choose a location-priced restaurant product when the decision is tips, a restaurant-specific labor target, and a named restaurant POS. 7shifts publishes that card, and HotSchedules is the quoted restaurant labor product. Choose a simpler hourly scheduler when the only job is a rota and a clock and the per-user total, once managers are counted, is more than that job is worth. Choose field service software when a cleaning company or a contractor needs estimates, dispatch, job costing, and invoices. Deputy can staff the crew and record the hours. It does not replace that operating system. Skip Deputy Payroll outside the United States, and skip it on a monthly Lite plan. The payroll card is annual Core and Pro in the US.",
    pricingSummary:
      "As of December 2026, Deputy's US pricing page lists three workforce plans, before tax. Lite is $5 per user each month. Core is $6.50. Pro is $9. The cards say the price is billed upfront or in monthly installments. The FAQ says an annual plan is charged upfront for the year, and that extra users added during the year are billed at the monthly rate. A monthly Lite, Core, or Pro invoice has a minimum of $30, in place since September 1, 2025. The US page does not publish a cheaper annual percentage. Currency follows the country chosen at signup: US accounts are billed in US dollars. There is no free plan. The homepage offers a trial of up to 31 days with no card.",
    pricingTiers:
      "Count every manager and admin as a user. These totals use the monthly card rates before tax, and they apply the $30 floor where the per-user math is lower. Five people on Lite are $25 of usage and a $30 invoice. Five on Core are $32.50. Five on Pro are $45. Fifteen people, a single restaurant roster, are $75 on Lite, $97.50 on Core, and $135 on Pro. Thirty people, a service crew, are $150 on Lite, $195 on Core, and $270 on Pro. Seventy-five people across sites are $375 on Lite, $487.50 on Core, and $675 on Pro. Deputy Payroll's published US card is $8 per user each month plus a $49 base, on annual Core and Pro only, and the page says that fee varies by business size. Fifteen people on Core plus that published payroll card are $97.50 plus $49 plus $120, or $266.50, before tax. Deputy HR is $2 per user each month, so those same fifteen people add $30 if HR is subscribed. Messaging+ is $1.95 per user and Analytics+ is $1.50 per user. The Pro card says Pro includes Analytics+ and Messaging+. US SMS is 1 cent per 160 characters. A homepage offer of free months on Pro and Payroll is a promotion. These examples use the plan cards.",
    costVsCompetitors:
      "7shifts prices a restaurant location, not each person. Comp is $0 for one location and up to 15 employees. Essentials is $44.99 a month, or $39.99 billed annually, up to 30. Pro is $89.99, or $79.99 annually, up to 60. Premium is $149.99, or $134.99 annually. Fifteen people on one site are $97.50 on Deputy Core and $44.99 on 7shifts Essentials if the clock is the job, before payroll. Seventy-five people are $487.50 on Deputy Core. Three 7shifts Essentials locations are three location fees. The products match only when the forecast, the clock, and the payroll line are the same jobs. HotSchedules is quoted and is aimed at multi-unit restaurant labor. Homebase and When I Work also print plan cards. Deputy is the cross-industry per-user card. 7shifts is the restaurant location card. The 7shifts review and the 7shifts vs Deputy page carry that comparison. This page prices Deputy.",
    features: [],
    keyFeatures: [
      {
        name: "Employee scheduling",
        description:
          "Lite includes building shifts, open shifts, swaps, offering a shift, finding a replacement, leave, and availability. The plan comparison also lists paid and unpaid breaks by time and duration, shift templates for weeks or months, and a view of wages against scheduled hours. Employees confirm a published shift when that setting is on. Core adds micro-scheduling, which puts more than one area inside a single shift, and auto-scheduling, which builds and fills shifts from business needs and availability. A manager uses this to cover a Saturday without a group text. The phone is where employees see the change. A second site does not require a second subscription the way a per-location product does. It does add the people who work there, and Pro is the plan that names location hierarchies.",
      },
      {
        name: "Auto-scheduling, forecasting, and labor cost",
        description:
          "This is the Core and Pro difference. The pricing page puts demand forecasting, labor optimization, and wage and labor budgets on Core, and it says Deputy AI is included on every plan at an introductory price of zero, with the note that the price and availability may change. The help center describes auto-scheduling as a click that builds a shift structure and fills it from scheduling priorities. Labor modeling can add a repeating task, such as a weekly truck unload or a stocktake that takes a fixed number of hours, and it can staff more than one person when the task hours exceed the window. A manager forecast can be typed in, or Deputy can refresh the next seven days from recent sales when a POS integration or a manual metric is connected. An optional setting reruns the labor model within about five minutes after the forecast changes. Business insights compare forecast to actual sales and wages. None of this guarantees a lower labor bill. It shows required staff against the metric you connected. Lite does not list these tools.",
      },
      {
        name: "Time clock and attendance",
        description:
          "Lite includes a basic time clock and basic timesheets. The plan comparison lists clock-in on tablet, mobile, web, and watch. Core adds timesheet auto-approval and a biometric kiosk that uses face unlock to reduce buddy punching. The help center documents a geofence that can block a phone clock-in outside a radius the manager sets for the location or the area. That block does not apply to a computer browser, the iPad kiosk, the Android time clock, or the web time clock, and Deputy says it does not track location between punches. Managers can still be notified of a far punch without blocking it. Edited punches and custom timesheet questions sit with the timesheet tools. Core lists custom timesheet fields. Approved hours are what payroll and the Gusto, ADP, QuickBooks, Xero, and Paycor connections use. The clock prepares the hours. It does not file the payroll.",
      },
      {
        name: "Labor rules and Fair Workweek",
        description:
          "Lite lists labor-law compliance. Core lists advanced labor-law compliance. The homepage describes automatic pay rates, overtime, breaks, premium pay, and Fair Workweek tools. The help center's Fair Workweek article tells a manager to pick the consent setting for each covered location, then warns on schedule changes an employee can decline. The jurisdictions named there include New York fast food and retail, Los Angeles, Oregon, Chicago, Seattle, Philadelphia, Berkeley, Emeryville, and Evanston, and the rules differ by city. Clopening shifts and late changes can trigger consent or predictability pay. Publishing further ahead, the article uses 14 days as the working target in those regions, is how a manager stays out of those warnings. The warnings follow the rules someone configured. They do not make a schedule legal, and the employer still owns the wage-and-hour review.",
      },
      {
        name: "Payroll, HR, and the messages around a shift",
        description:
          "Deputy Payroll enabled by Paycor sends approved timesheets, pay rates, and leave into Paycor. It is available on annual Core and Pro in the United States. The card is $8 per user each month plus a $49 base, and the page says the fee varies by business size. A business that already runs Gusto, ADP, QuickBooks, or Xero can send timesheets there instead and skip Deputy Payroll. Deputy HR is the hiring, onboarding, documents, engagement, and, in the US and UK, leave-balances add-on, at $2 per user each month, with a 30-day trial. The help center says an All-in-One bundle includes HR. The US pricing page sells HR as the add-on, so a bundle price belongs in the quote, not on this card. Lite includes messaging and a news feed. Messaging+ at $1.95 per user adds shift-aware actions and role permissions. Tasks in Deputy's help center are labor-model tasks that reserve hours on the schedule, such as an opening stocktake. They are a staffing input. They are not a project plan.",
      },
      {
        name: "Several sites, and where Deputy stops",
        description:
          "Core is described for one site or several. Pro adds location hierarchies, pay centers, custom access levels, SSO, and a sandbox. A regional manager can look across sites because the people and the punches live in one account, and the bill follows the user count rather than a fee per address. That is useful for a franchise that wants the same clock and the same labor rules in every store. It is a different purchase from a field service system. Deputy's construction and cleaning stories on the homepage are about staffing the shift. Estimates, dispatch boards, invoices, and job costing are not the product on the pricing page. A restaurant comparison is similar: Deputy will forecast from Square or Lightspeed sales on Core. It does not take the guest order, and it does not pool tips on the plan cards reviewed here.",
      },
    ],
    integrations: [
      "Square",
      "Lightspeed",
      "QuickBooks",
      "Xero",
      "Gusto",
      "ADP",
      "Paycor",
      "Zapier",
    ],
    integrationsIntro:
      "A forecast needs a metric, and a payroll file needs approved hours. Deputy's Square page says sales flow into a sales-versus-wage view so the schedule can follow the register. Lightspeed is listed on the integrations page for retail and restaurant POS. QuickBooks and Xero take employees and timesheets. Gusto and ADP sync employee records and approved hours, including overtime and leave, so a business can keep the payroll system it already runs. Paycor is both an integration and the engine of Deputy Payroll. Zapier connects other tools. The integrations page does not list Toast. Confirm the register and the fields before you treat a POS connection as a labor forecast. Payroll integrations move hours. They are not Deputy Payroll unless the Paycor payroll add-on is on the order.",
    alternatives: [
      {
        name: "7shifts",
        href: getSchedulingReviewUrl("7shifts"),
        description:
          "Restaurant scheduling, a time clock, and labor tools priced per location. The closest reviewed alternative when the workforce is a dining room and the fee should not rise with every manager.",
        logoSrc: LOGOS.sevenShifts,
      },
      {
        name: "HotSchedules by Fourth",
        href: getSchedulingReviewUrl("hotschedules"),
        description:
          "Fourth's quoted scheduling and labor product for multi-unit restaurants. A different buying motion from Deputy's published per-user cards.",
        logoSrc: "/Logos/fourth.jpeg",
      },
      {
        name: "Square Appointments",
        href: getSchedulingReviewUrl("square-appointments"),
        description:
          "Guest booking inside Square. Useful when the job is an appointment. It is a different job from an hourly shift roster.",
        logoSrc: LOGOS.square,
      },
    ],
    faqs: [
      {
        q: "What is Deputy software?",
        a: "Deputy is workforce software for hourly and shift-based teams. It publishes schedules, records time, and, on Core and Pro, builds schedules from demand and labor budgets. HR and payroll are add-ons. It is the product at deputy.com.",
      },
      {
        q: "How much does Deputy cost?",
        a: "The US pricing page, checked in December 2026, lists Lite at $5, Core at $6.50, and Pro at $9 per user each month, before tax. Managers count as users. A monthly invoice has a $30 minimum. Five people on Lite pay $30 because of that floor. Fifteen people on Core pay $97.50. Thirty on Core pay $195. Seventy-five on Core pay $487.50. Deputy HR is $2 per user. Deputy Payroll's published US card is $8 per user plus a $49 base, and the page says that fee varies by business size.",
      },
      {
        q: "Does Deputy have a free plan or a free trial?",
        a: "There is no free plan. The homepage offers a trial of up to 31 days with no credit card. The help center says a new account opens on the Core plan, and that completing setup tasks can add trial days. When the trial ends, the account's data is frozen until you choose a paid plan. Lite and Core offer the self-serve trial. The plan comparison sends Pro through a contact step.",
      },
      {
        q: "Does Deputy include automated scheduling and a time clock?",
        a: "The time clock starts on Lite, including phone, tablet, web, and watch. Auto-scheduling, demand forecasting, and labor budgets start on Core. Deputy AI is listed on every plan at an introductory price of zero, and the pricing page says that price and availability may change. A labor model can include fixed tasks, such as a stocktake, so the schedule covers that work. A manager still reviews and publishes the schedule.",
      },
      {
        q: "Does Deputy process payroll?",
        a: "The workforce plans prepare timesheets and can send them to Gusto, ADP, QuickBooks, Xero, or Paycor. Deputy Payroll enabled by Paycor is the processing product. It is available on annual Core and Pro plans in the United States. The card lists $8 per user each month plus a $49 base, and says the fee varies by business size. A monthly Lite subscription does not include it. Australian payroll on Deputy's Australia page is a different product and a different price.",
      },
      {
        q: "Is Deputy HR included?",
        a: "On the US pricing page, no. Deputy HR is $2 per user each month, available on all plans in the US, UK, and Australia, with a 30-day trial. It covers hiring, onboarding, documents, and engagement, plus leave balances in the US and UK. The help center says an All-in-One bundle includes HR. Use the US card unless your quote names that bundle.",
      },
      {
        q: "Is Deputy a fit for restaurants, and how does it compare with 7shifts?",
        a: "Deputy can schedule a restaurant and, on Core, forecast from Square or Lightspeed sales. 7shifts prices the location and is built around restaurant roles, tips, and a longer list of restaurant POS connections. Fifteen people on Deputy Core are $97.50 before payroll. One 7shifts Essentials location is $44.99 if the clock is the requirement. Read the 7shifts review and the 7shifts vs Deputy page before treating those totals as the same product. HotSchedules is the quoted multi-unit restaurant alternative.",
      },
      {
        q: "Does Deputy work for a construction or cleaning crew?",
        a: "Yes, for the roster and the clock. The homepage includes construction and other hourly industries, and a crew can be scheduled by location, with a mobile clock and a geofence on the phone. Estimating, dispatch, invoicing, and job costing are a field service purchase. Deputy does not replace that system.",
      },
    ],
    methodology: {
      title: "How we review scheduling software",
      sub: "Published plans, hourly labor fit, and the payroll add-on.",
      introParagraph:
        "This Deputy software review scores the workforce plans on Deputy's US pricing page and the help-center articles for forecasting, geofencing, and Fair Workweek. Payroll and HR stay on their own cards. Customer percentages on Deputy's homepage stay labeled as customer-reported.",
      bullets: [
        "We price Lite, Core, and Pro from the US per-user cards and the $30 monthly minimum, and we count managers as users.",
        "We keep Deputy Payroll enabled by Paycor and Deputy HR off the workforce subscription unless the order adds them.",
        "We look at how an hourly team would publish a roster, clock in, and see labor against demand, and we say when a location-priced restaurant product or a field service system is the clearer buy.",
      ],
    },
    compareLinks: [
      { label: "7shifts vs Deputy", href: getSchedulingCompareUrl("7shifts-vs-deputy") },
    ],
    compareSectionTitle: "Compare Deputy with other scheduling software",
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "7shifts review", href: getSchedulingReviewUrl("7shifts") },
      { label: "HotSchedules by Fourth review", href: getSchedulingReviewUrl("hotschedules") },
      { label: "Best scheduling software", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Scheduling for restaurants", href: "/scheduling/guides/how-scheduling-software-helps-restaurants" },
      { label: "How shift scheduling works", href: "/scheduling/guides/how-shift-scheduling-software-works" },
      { label: "Multi-location scheduling", href: "/scheduling/guides/multi-location-scheduling-explained" },
      { label: "What workforce scheduling is", href: "/scheduling/guides/what-is-workforce-scheduling" },
      { label: "How scheduling affects labor cost", href: "/scheduling/guides/how-scheduling-software-affects-labor-costs" },
      { label: "Scheduling and payroll", href: "/scheduling/guides/how-scheduling-software-integrates-with-payroll" },
      { label: "Employee scheduling laws", href: "/scheduling/guides/employee-scheduling-laws-businesses-should-know" },
      { label: "Payroll for restaurants", href: "/payroll/best-for/restaurants" },
      { label: "Scheduling for construction", href: getSchedulingBestForUrl("construction") },
      { label: "Time tracking software", href: "/time-tracking" },
      { label: "HR software", href: "/hr" },
      { label: "Field service software", href: "/field-service" },
    ],
  },
  homebase: {
    toolName: "Homebase",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.2",
    startingPrice: "Free for 1 location, up to 10 employees",
    bestFor:
      "small hourly teams that want a free schedule and time clock for one site of up to 10 people, or a per-location paid plan as the roster grows, with US payroll added only when Homebase should file the pay",
    visitUrl: "https://www.joinhomebase.com/pricing",
    logoSrc: LOGOS.homebase,
    quickVerdict:
      "Homebase is hourly workforce software for a small business: a schedule, a time clock, team messages, and, as add-ons, US payroll and a hiring assistant. Basic is $0 for one location and up to 10 employees. Paid plans are $30, $70, and $120 per location each month. This Homebase software review prices the location card first.",
    quickVerdictParagraphs: [
      "Homebase is built for shift work at independent restaurants, cafes, bars, retail counters, salons, fitness studios, hotels, and local service crews. Managers publish a weekly schedule. Employees see it on the phone, trade or claim a shift, and clock in with a PIN on a shared tablet, computer, or POS, or from their own phone. Basic keeps that loop for one address and up to 10 employees, and it keeps timesheets for 90 days. Essentials, at $30 per location, adds availability management, GPS clock-in, photo capture on a shared device, and timesheet storage of four years or more. Plus, at $70, adds Scheduling Assistant, a sales forecast in the schedule builder, overtime alerts, PTO policies, and departments. All-in-One, at $120, adds HR advisors, a handbook review, and labor-law change notices. Homebase says managers in its customer base save about 20 hours a month when scheduling, time tracking, and payroll run together, and that 3.5 million small-business employees used it in 2025. Those figures are Homebase's.",
      "The US pricing page, checked in December 2026, bills the paid plans per location, with no employee cap on Essentials, Plus, or All-in-One. Annual billing is 20 percent less: $24, $56, and $96 per location. A second street address is a second location, including two sites in the same city. A new account gets 14 days of All-in-One with no card. If no paid plan is chosen, an account that still has one location and 10 or fewer employees drops to Basic. A larger team, or a second location, has to pick Essentials, Plus, or All-in-One. Plan changes take effect on the next billing cycle.",
      "Homebase Payroll is a separate US add-on on any plan, including Basic. The standard card is $49 a month plus $6 for each employee paid, with unlimited runs, tax filing, direct deposit, and W-2s and 1099s. A business that already runs Gusto, ADP, QuickBooks, or Paychex can send hours there instead. Hiring Manual Mode, including posts to Indeed, ZipRecruiter, Google, Facebook, and Craigslist, is on every plan. Hiring Assistant, the AI screener, is $99 a month billed annually or $199 month to month. A cafe that wants restaurant labor targets, tip pools, and a longer restaurant POS list in one plan should read the 7shifts review beside this one. A cleaning or landscaping crew can run the roster and the clock here. Estimates, routes, and invoices stay in field service software.",
    ],
    ratingBreakdown: [
      {
        category: "Features",
        score: "4.2",
        explanation:
          "Basic covers a weekly schedule, shift trades, messaging, and a PIN time clock. Essentials adds GPS, shared-device photos, and longer timesheet storage. Plus adds Scheduling Assistant, a sales forecast, overtime alerts, and PTO policies. Payroll, Tip Manager, and Hiring Assistant are add-ons. HR advisors sit on All-in-One.",
      },
      {
        category: "Pricing",
        score: "4.4",
        explanation:
          "Basic is $0 for one location and up to 10 employees. Essentials is $30 per location, Plus is $70, and All-in-One is $120, or 20 percent less on annual billing, and the paid plans leave the employee count uncapped. Payroll is $49 plus $6 per person paid in the US. The $29 small-team payroll price is a dated promotion.",
      },
      {
        category: "Ease of Use",
        score: "4.3",
        explanation:
          "The scheduling page describes a start of adding the team, turning a paper rota into a digital schedule, and publishing to phones. Employees join from a text code and clock in with a PIN or the app. This score follows that published path. Wage rules, a POS feed, and payroll setup are configuration.",
      },
      {
        category: "Support",
        score: "4.0",
        explanation:
          "The plan comparison includes 24/7 AI chat and the help center on every plan. Live chat and phone start on Essentials. Payroll customers get human support from 7am to 7pm Central, and the payroll page says setup and a data transfer are free. Certified HR advisors are on All-in-One.",
      },
      {
        category: "Integrations",
        score: "4.2",
        explanation:
          "The integrations directory names Square, Toast, Clover, Shopify, Lightspeed, and PAR POS for sales, and QuickBooks Online Plus, Gusto, ADP, Paychex, and Square Payroll for hours. POS connections are on Basic. The time-clock FAQ says other payroll providers start on Essentials. The API is on All-in-One.",
      },
    ],
    pros: [
      "Basic is $0 for one location and up to 10 employees and includes drag-and-drop scheduling, shift trades, team messaging, a PIN time clock, and a POS connection",
      "Essentials, Plus, and All-in-One bill per location and do not cap the employee count, so a 30-person site stays on the location price",
      "Plus adds Scheduling Assistant, labor cost against a sales forecast, overtime alerts, early clock-in controls, PTO policies, and departments",
      "US payroll can be added to any plan at a published $49 plus $6 per person paid, and hours can go to Gusto, ADP, QuickBooks, or Paychex instead",
      "Manual hiring, with posts to Indeed, ZipRecruiter, Google, Facebook, and Craigslist, is included on every plan",
      "A 14-day All-in-One trial does not ask for a card, and an eligible account returns to Basic when the trial ends",
    ],
    cons: [
      "Basic stops at one location and 10 employees, stores timesheets for 90 days, and leaves GPS, photo capture, and availability management for Essentials",
      "Scheduling Assistant, forecasted sales in the schedule builder, overtime alerts, and PTO policies start on Plus at $70 per location",
      "Certified HR advisors, a handbook review, and labor-law change notices are on All-in-One at $120 per location",
      "Payroll is a separate US subscription, and the $29 price for teams of five or fewer is a promotion with a setup deadline, not the standard card",
      "Tip Manager is $25 per location, and the Plus forecast uses the last two weeks of sales or numbers someone types in",
      "Each additional address is another location fee, and estimates, routes, and customer invoices sit outside this product",
    ],
    bestForEditorial:
      "Homebase fits a small hourly team that is replacing a paper rota, a group text, and a spreadsheet of hours. A cafe, a retail counter, a salon, a fitness studio, or a cleaning crew of 10 or fewer at one site can stay on Basic and still publish shifts, trade coverage, message the team, and collect punches. Essentials is the step when the team passes 10 people, a second address opens, or the owner wants GPS clock-in, a photo on the shared tablet, and timesheets kept for years. Plus is the step when the schedule should show a labor percentage against recent sales, which is the usual restaurant or retail question on a busy weekend, or when PTO balances and departments matter. All-in-One is the step when the owner wants an HR advisor and a handbook review in the same subscription. A franchise or a three-site group can run every address from one account, and the bill is the location count plus any payroll. A five-person shop that only needs the rota and the clock can stay at $0. A 30-person service business should price Essentials for the clock and Plus if the forecast is the reason for the purchase.",
    whoShouldAvoid:
      "Choose a restaurant labor product when the decision is a deeper sales forecast, tip pools inside the restaurant plan, and a location price that already assumes a dining room. 7shifts publishes that card, and HotSchedules is the quoted multi-unit restaurant product. Choose Deputy when the team wants per-user auto-scheduling, demand forecasting, and the Fair Workweek consent tools documented on Deputy's help center, and the headcount is still small enough that a per-user Core bill is lower than Plus. Choose field service software when a cleaning, landscaping, or construction company needs estimates, dispatch, routes, and invoices. Homebase can staff the crew and record the hours. Skip Homebase Payroll outside the United States. The payroll page limits it to US customers in all 50 states and Washington, D.C.",
    pricingSummary:
      "As of December 2026, Homebase's pricing page lists four plans in US dollars. Basic is $0 for one location and up to 10 employees. Essentials is $30 per location each month. Plus is $70. All-in-One is $120. Paid plans do not cap the employee count. Annual billing is 20 percent off, so those paid plans are $24, $56, and $96 per location, and the page schema lists those annual amounts. A new account gets 14 days of All-in-One with no card. There is a permanently free Basic plan inside its limits, and there is a separate 14-day look at All-in-One. A banner offers six months of Payroll and Plus at no charge. The worked totals below use the list prices.",
    pricingTiers:
      "These totals use monthly list prices. Five people at one site fit on Basic at $0. The same five on Essentials are $30, on Plus $70, and on All-in-One $120. Annual Essentials for that site is $24. Fifteen people at one restaurant no longer fit on Basic. Essentials is $30, Plus is $70, and All-in-One is $120. Thirty people at one site are the same location prices, because the paid plans do not add a per-employee workforce fee. Three locations with 25 people each are three Essentials fees, or $90, three Plus fees, or $210, and three All-in-One fees, or $360. Annual Essentials for those three sites is $72. Standard payroll, if every listed person is paid that month, is $49 plus $6 each: $79 for five people, $139 for 15, $229 for 30, and $499 for 75. Basic plus payroll for five people is $79. Essentials plus payroll is $109 for five, $169 for 15, $259 for 30, and $589 for three sites of 25. Plus plus payroll for the 15-person restaurant is $209. Tip Manager adds $25 per location. The pricing page also shows $29 a month for payroll teams of up to five. The terms page ties that price to a promotion: setup by December 15, 2026, a first payroll between September 15, 2026 and January 20, 2027, then six months at no payroll charge, then $29 plus $6 only while five or fewer people are paid. These examples leave that offer out.",
    costVsCompetitors:
      "7shifts prices a restaurant location. Comp is $0 for one location and up to 15 employees, and the clock is on Essentials at $44.99 a month, or $39.99 billed annually, up to 30. Pro is $89.99, or $79.99 annually, up to 60. Premium is $149.99, or $134.99 annually. Five people who need a clock are $0 on Homebase Basic and $44.99 on 7shifts Essentials. Fifteen people are $30 on Homebase Essentials and $44.99 on 7shifts Essentials. The forecast comparison is Plus at $70 against 7shifts Premium at $149.99. Plus is the forecast and PTO plan. Premium is the restaurant labor plan. Deputy prices the user. Fifteen people on Deputy Core are $97.50. Five people on Deputy Core are $32.50, which is less than Homebase Plus at $70. Thirty people on Deputy Core are $195, which is more than Homebase Plus at one site. HotSchedules is quoted. When I Work also prints a plan card for hourly scheduling. Homebase is the small-business location card with a free clock. 7shifts is the restaurant location card. Deputy is the cross-industry per-user card. The 7shifts review, the Deputy review, and the 7shifts vs Homebase page carry those comparisons. This page prices Homebase.",
    features: [],
    keyFeatures: [
      {
        name: "Employee scheduling",
        description:
          "Basic includes a drag-and-drop weekly schedule, saved templates, shift trades, open shifts, and a claim-a-shift flow. The scheduling FAQ says conflicting shifts are flagged while a manager builds the week, and that text, email, and app notices go out when the schedule is published. Employees trade and cover shifts from the iPhone or Android app, and a manager approves the change. Availability management, including approving when someone can work, starts on Essentials. Departments, a limit on time-off requests for specific dates, required notice, and PTO policies that track accruals start on Plus. A manager uses this to cover a Saturday without a group text. A second address adds a location fee. The workforce price stays on the location.",
      },
      {
        name: "Scheduling Assistant and labor cost",
        description:
          "Plus is where the schedule starts from a draft. The scheduling FAQ says Scheduling Assistant builds a schedule from availability, roles, and past patterns, and the manager reviews it before anyone sees it. The same page says a photo or an upload of the current paper schedule can become the digital rota. In the schedule builder, Plus shows labor cost and a sales forecast so a manager can check a labor percentage before publishing. The forecast uses the last two weeks of sales or numbers entered by hand, and the manager can set a daily labor percentage target. Square, Toast, Clover, Shopify, Lightspeed, and PAR POS can supply the sales. Essentials already includes detailed reports on activity, sales, and labor. The forecast inside the builder is the Plus feature. None of this guarantees a lower labor bill. It shows the hours you are about to publish against recent or typed sales. A restaurant that wants a deeper demand model and tip math in the restaurant product should compare 7shifts and HotSchedules. Homebase's forecast is two weeks of sales, a target percentage, and a draft a person still approves.",
      },
      {
        name: "Time clock and attendance",
        description:
          "Basic includes clock-in on a phone, a tablet, a computer, or a POS, with a PIN for the shared device, and it stores timesheets for 90 days. The time-clock FAQ says Essentials adds location-based mobile clock-in and a photo when someone punches on a tablet, computer, or POS. The photo does not run on a personal-phone punch. The GPS page offers a boundary of 150 feet, one block, or five blocks, and it can block a punch outside that boundary. Homebase records location at clock-in, clock-out, and breaks, and it says it does not track people during the shift. State rules on notice and consent still belong to the employer. Plus adds overtime alerts, a block on early clock-in and early return from a break, paid and unpaid break rules, missed-break notices, meal-break waivers where the state allows them, clock-out reminders, and an automatic clock-out at the end of the shift. Owners and managers with permission edit a missed punch. Time-card corrections stay with those roles. Approved hours are what payroll, or a CSV for another provider, uses. The clock prepares the hours. A missed punch still needs that correction before payday.",
      },
      {
        name: "Messages, tasks, and hiring",
        description:
          "The scheduling FAQ says team messaging is on every plan, so the crew can coordinate a call-out without trading personal numbers. Essentials adds custom channels, announcements, shift notes, and a confirmation when someone has viewed the schedule or read a message. Automatic reminders before a shift start on Plus. Task Manager is a $13 per location add-on for checklists and completion tracking, which is the opening, closing, or cleaning list. It is a shift checklist. It is not a project plan. Hiring Manual Mode is on every plan: a dashboard, a job description with role and pay suggestions, a careers page, applicant tracking, and posts to Indeed, ZipRecruiter, Google, Facebook, and Craigslist. Posts stay up for about 30 days. Hiring Assistant, sold as Unlimited, screens applicants with the questions you set, summarizes matches, and helps book interviews. It is $99 a month billed annually or $199 month to month, after 30 days of Unlimited that start when the first job is posted. Job-post boosts on the pricing page start at $50 a post. Background checks are $30 each. The hire can then land on the roster.",
      },
      {
        name: "Payroll, tips, Cash Out, and HR",
        description:
          "Homebase Payroll runs from approved timesheets. The payroll page lists wage and overtime calculations, blended overtime, multiple rates, bonuses, deductions, garnishments, tip amounts on the pay run, direct deposit for qualified companies, printable checks, tax payments and filings, new-hire reporting, W-2s, and 1099s. It is $49 a month plus $6 for each employee who is paid, on any Homebase plan, in all 50 states and Washington, D.C. The page says setup and the transfer of prior pay data are free, that a dedicated specialist is part of onboarding, and that human payroll support runs from 7am to 7pm Central. Onboarding packets, including W-4, W-9, I-9, and direct deposit forms, come with payroll on any plan. The All-in-One card includes employee onboarding without buying payroll. Custom documents and stored identification require All-in-One. Tip Manager, at $25 per location, pulls tips from the POS, calculates the pool, and adds it to timesheets. Cash Out is Homebase's earned-wage option. Homebase's payroll article says standard transfers are free to the employee, instant transfers are $4.99, amounts are $25 to $100 at a time up to $700 in a pay period, repayment comes from the employee's bank on payday, and it is not a loan. The same article says Cash Out is unavailable in Connecticut, Washington, D.C., Indiana, Maine, Nevada, and Wisconsin, and that eligibility depends on hours and account history. All-in-One adds certified HR advisors, a professional review of policies, a custom handbook, and notices when federal or state labor laws change. Those notices support a compliance workflow. They do not make a schedule or a paycheck lawful. The employer still sets the rules and reviews the records.",
      },
      {
        name: "Several sites, and where Homebase stops",
        description:
          "A location is a physical address. Two restaurants on two streets are two locations even when they share a city and an owner. Basic cannot hold the second address. Essentials, Plus, and All-in-One can, at a full location price each, and a general-manager permission on Plus can span the account. The payroll FAQ lists multiple locations in one payroll run. The published payroll price is one $49 base plus the people paid, so three sites of 25 use that reading in the examples above. A company with separate legal entities should confirm the base before it treats $49 as the whole group. The same account can hold a retail shop and a cafe because the product is hourly work, not a single industry. It stops where field service starts. A cleaning, landscaping, or small construction crew can publish the crew schedule and collect GPS punches at a job site. Estimates, dispatch boards, route optimization, and customer invoices are a different system. A 75-person, three-site group that wants location hierarchies, single sign-on, and a per-user forecast should price Deputy Pro beside Homebase Plus. A restaurant group that wants the labor desk built around the dining room should price 7shifts and HotSchedules.",
      },
    ],
    integrations: [
      "Square",
      "Toast",
      "Clover",
      "Shopify",
      "Lightspeed",
      "PAR POS",
      "QuickBooks",
      "Gusto",
      "ADP",
      "Paychex",
      "Square Payroll",
    ],
    integrationsIntro:
      "A labor percentage needs sales, and a payroll file needs approved hours. Homebase's directory says Square, Toast, Clover, Shopify, Lightspeed, and PAR POS connect employees and sales so labor can be read against the register. Toast is connected per location. QuickBooks Online Plus syncs employees and hours. Gusto syncs employees, hours, overtime, wage rates, and PTO. ADP RUN syncs employee IDs, hours, overtime, and tips, and ADP Pay eXpert takes an export. Paychex Flex and Paychex Preview take a formatted timesheet export. Square Payroll syncs employee IDs and time cards. The Basic card includes a point-of-sale integration. The time-clock FAQ says integrations with other payroll providers start on Essentials. The plan comparison puts the Homebase API on All-in-One. These connections move sales or hours. They are not Homebase Payroll unless that add-on is on the order.",
    alternatives: [
      {
        name: "7shifts",
        href: getSchedulingReviewUrl("7shifts"),
        description:
          "Restaurant scheduling, a time clock, and labor tools priced per location. The closest reviewed alternative when the workforce is a dining room and tip and forecast tools should live in the restaurant plan.",
        logoSrc: LOGOS.sevenShifts,
      },
      {
        name: "Deputy",
        href: getSchedulingReviewUrl("deputy"),
        description:
          "Cross-industry scheduling and time clocks priced per user, with auto-scheduling and demand forecasting on Core. A different meter from Homebase's location card.",
        logoSrc: LOGOS.deputy,
      },
      {
        name: "HotSchedules by Fourth",
        href: getSchedulingReviewUrl("hotschedules"),
        description:
          "Fourth's quoted scheduling and labor product for multi-unit restaurants. A different buying motion from Homebase's published location prices.",
        logoSrc: "/Logos/fourth.jpeg",
      },
    ],
    faqs: [
      {
        q: "What is Homebase software?",
        a: "Homebase is workforce software for small businesses with hourly employees. It publishes schedules, records time, and messages the team. US payroll, tip pooling, task lists, and an AI hiring assistant are add-ons. HR advisors are on the All-in-One plan. It is the product at joinhomebase.com.",
      },
      {
        q: "Is Homebase free, and how many employees can use the free plan?",
        a: "Basic is free for one location and up to 10 employees, with no end date and no card. It includes scheduling, shift trades, messaging, a time clock, and a POS connection, and it keeps timesheets for 90 days. A second location, or an 11th employee, requires Essentials or above. A new account also gets 14 days of All-in-One with no card, then returns to Basic if it still fits those limits.",
      },
      {
        q: "How much does Homebase cost?",
        a: "The pricing page, checked in December 2026, lists Essentials at $30 per location each month, Plus at $70, and All-in-One at $120. Annual billing is $24, $56, and $96. Five people at one site can stay on Basic at $0. Fifteen people at one site are $30 on Essentials or $70 on Plus. Three sites are three location fees. Standard US payroll adds $49 plus $6 for each person paid.",
      },
      {
        q: "Does Homebase charge per employee or per location?",
        a: "The workforce plans charge per location. Basic allows one location and 10 employees. Essentials, Plus, and All-in-One leave the employee count uncapped, and each physical address is another location fee. Payroll is the per-person charge: $49 a month plus $6 for each employee paid. A 30-person site on Essentials is still $30 for the software, then $229 of standard payroll if all 30 are paid.",
      },
      {
        q: "Does Homebase process payroll, and what does it cost?",
        a: "Homebase Payroll is a US add-on, available in all 50 states and Washington, D.C., on any plan including Basic. The standard price is $49 a month plus $6 per employee paid, with tax filing, direct deposit, and W-2s and 1099s. A promotion can drop the base to $29 for teams of five or fewer after six free months, if payroll is set up by December 15, 2026 and the first run falls between September 15, 2026 and January 20, 2027. Scheduling and the time clock do not require this add-on.",
      },
      {
        q: "Can I use Homebase without Homebase Payroll?",
        a: "Yes. Basic, Essentials, Plus, and All-in-One all run without the payroll add-on. Approved hours can go to Gusto, ADP, QuickBooks Online Plus, Paychex, or Square Payroll. The time-clock FAQ says those other payroll connections start on Essentials. Onboarding forms such as the W-4 and I-9 come with Homebase Payroll, and the All-in-One plan includes employee onboarding without it.",
      },
      {
        q: "Is Homebase a fit for restaurants, and how does it compare with 7shifts?",
        a: "Homebase can schedule a restaurant, connect Square, Toast, Clover, or Lightspeed, and, on Plus, show a labor percentage against the last two weeks of sales. Tip Manager is $25 per location. 7shifts is built for restaurants, and its clock starts on Essentials at $44.99 for up to 30 people, against $30 for Homebase Essentials with no employee cap. Read the 7shifts review and the 7shifts vs Homebase page before treating a lower location fee as the same product. HotSchedules is the quoted multi-unit restaurant alternative.",
      },
      {
        q: "How does Homebase compare with Deputy, and does it work for a cleaning business?",
        a: "Homebase bills the location and includes a free clock for 10 people. Deputy bills the user, starts at $5 with a $30 monthly minimum, and puts auto-scheduling and demand forecasting on Core. Five people on Deputy Core are $32.50. Thirty people on Deputy Core are $195, against $70 for one Homebase Plus location. A cleaning, landscaping, or small construction crew can use Homebase for the roster, the phone clock, and a GPS boundary. Estimating, dispatch, and invoices are a field service purchase.",
      },
    ],
    methodology: {
      title: "How we review scheduling software",
      sub: "Published plans, the free-plan limits, and the payroll add-on.",
      introParagraph:
        "This Homebase software review scores the workforce plans on Homebase's pricing page, the scheduling and time-clock FAQs, and the payroll and hiring pages. Payroll, Tip Manager, Task Manager, and Hiring Assistant stay on their own prices. Customer counts and time-saved figures stay labeled as Homebase's.",
      bullets: [
        "We price Basic, Essentials, Plus, and All-in-One from the US location cards, including the 20 percent annual prices, and we keep the 10-employee Basic cap in every example.",
        "We keep Homebase Payroll, the $29 promotional base, and Hiring Assistant off the workforce subscription unless the order adds them.",
        "We look at how a small hourly team would publish a rota, clock in, and see labor against recent sales, and we say when a restaurant labor product, a per-user workforce product, or a field service system is the clearer buy.",
      ],
    },
    compareLinks: [
      { label: "7shifts vs Homebase", href: getSchedulingCompareUrl("7shifts-vs-homebase") },
    ],
    compareSectionTitle: "Compare Homebase with other scheduling software",
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "7shifts review", href: getSchedulingReviewUrl("7shifts") },
      { label: "Deputy review", href: getSchedulingReviewUrl("deputy") },
      { label: "HotSchedules by Fourth review", href: getSchedulingReviewUrl("hotschedules") },
      { label: "Best scheduling software", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Free vs paid scheduling software", href: "/scheduling/guides/free-vs-paid-scheduling-software" },
      { label: "Scheduling for restaurants", href: "/scheduling/guides/how-scheduling-software-helps-restaurants" },
      { label: "Scheduling for salons and spas", href: "/scheduling/guides/how-scheduling-software-helps-salons-and-spas" },
      { label: "How shift scheduling works", href: "/scheduling/guides/how-shift-scheduling-software-works" },
      { label: "Multi-location scheduling", href: "/scheduling/guides/multi-location-scheduling-explained" },
      { label: "How scheduling affects labor cost", href: "/scheduling/guides/how-scheduling-software-affects-labor-costs" },
      { label: "Scheduling and payroll", href: "/scheduling/guides/how-scheduling-software-integrates-with-payroll" },
      { label: "Scheduling vs field service software", href: "/scheduling/guides/scheduling-software-vs-field-service-software" },
      { label: "Payroll for restaurants", href: "/payroll/best-for/restaurants" },
      { label: "Payroll for cleaning businesses", href: "/payroll/best-for/cleaning-business" },
      { label: "Payroll for landscaping", href: "/payroll/best-for/landscaping" },
      { label: "Time tracking software", href: "/time-tracking" },
      { label: "HR software", href: "/hr" },
      { label: "Field service software", href: "/field-service" },
    ],
  },
  "when-i-work": {
    toolName: "When I Work",
    category: "Scheduling",
    categoryHref: SCHEDULING_HUB,
    rating: "4.1",
    startingPrice: "$2.50/user/mo, billed in tiers of five",
    bestFor:
      "hourly and shift-based teams that want a published per-user price for the schedule, OpenShifts, team messages, and a time clock, and will keep payroll in a separate system",
    visitUrl: "https://wheniwork.com/pricing",
    logoSrc: LOGOS.whenIWork,
    quickVerdict:
      "When I Work is hourly workforce software for the schedule, the clock, and the team chat. The public cards are $2.50, $5, and $8 per user each month, and the homepage bills seats in tiers of five. It prepares hours for another payroll system. This When I Work review prices those cards first.",
    quickVerdictParagraphs: [
      "When I Work is built for shift work at restaurants, retailers, clinics, hotels, and crews that move between job sites. Managers publish a week, employees pick up an OpenShift or request a swap, and the same app carries the messages so a call-out does not depend on personal phone numbers. Essentials, at $2.50 per user each month, lists auto scheduling, templates, forecast tools, messaging, OpenShifts, shift swaps, and payroll and POS integrations. Pro, at $5, adds scheduling rules, role permissions, labor sharing, custom-unit forecasting, overlapping OpenShifts, and custom reports. Premium, at $8, adds an API key, webhooks, and single sign-on. The pricing FAQ says every plan includes scheduling, time and attendance, and team messaging. When I Work says more than 200,000 workplaces use it. That count is When I Work's.",
      "The homepage, checked in December 2026, says pricing is billed in user tiers of five, with no long-term contract, and that a team can start at about five people and run past 500. The billing FAQ counts every login, including admins, managers, supervisors, and employees, and it says some plans bill in bundles of five and some in bundles of ten. Its example rounds 23 users on a five-seat plan up to 25 seats. Seats stay on the plan until an admin removes them. There is no free plan. A new account gets 14 days of the product, including the time clock, with no card. Monthly plans can change at any time. Annual billing is labeled a 5 percent discount in the help center, paid for the year in advance, and an annual account cannot hibernate.",
      "When I Work does not file payroll. The integrations directory names Rippling, Gusto, QuickBooks Online, Paychex, and Square Payroll as the places approved hours can go. A Rippling offer of six free months is a partner promotion. A restaurant that wants tips and a labor target tied to the register in one product should read the 7shifts review. A shop that wants a free clock for ten people, or payroll inside the same subscription, should read the Homebase review. A cleaning, plumbing, electrical, or construction crew can publish the roster and collect a punch at a job site. Estimates, dispatch, routes, and invoices stay in field service software.",
    ],
    ratingBreakdown: [
      {
        category: "Features",
        score: "4.2",
        explanation:
          "Essentials covers schedules, templates, auto-assign of OpenShifts, forecast tools, messaging, and, on the pricing FAQ, the time clock. Pro adds scheduling rules, labor sharing, custom-unit forecasts, and overlapping OpenShifts. The forecast is a sales or hours budget a manager enters. Payroll filing and HR sit with other products.",
      },
      {
        category: "Pricing",
        score: "4.2",
        explanation:
          "The cards are $2.50, $5, and $8 per user each month. The homepage bills in tiers of five, and every login counts. Eight people pay for ten seats. The pricing FAQ prices multi-location businesses at $5 even though the Essentials card lists multi-location scheduling. Annual billing is a 5 percent discount. There is no free plan.",
      },
      {
        category: "Ease of Use",
        score: "4.2",
        explanation:
          "The homepage describes setup in minutes and a 14-day trial with no card. Employees use the iOS or Android app for the schedule, OpenShifts, and clock-in. This score follows that published path. Positions, a geofence, and a payroll match are configuration.",
      },
      {
        category: "Support",
        score: "4.0",
        explanation:
          "The Essentials card lists the help center and live chat. The time-clock page describes in-house support, onboarding guidance, and customer success. Enterprise pricing is a conversation. The help center is the source for billing, OpenShifts, forecasting, and payroll matching.",
      },
      {
        category: "Integrations",
        score: "3.9",
        explanation:
          "The directory names Rippling, Gusto, QuickBooks Online, Paychex, Square Payroll, and Zapier. Gusto receives hours and calculates its own overtime. QuickBooks Online Plus with Payroll receives hours as regular time. The help center says the ADP connectors stopped taking new customers after June 2026. The API key is on Premium.",
      },
    ],
    pros: [
      "Essentials is $2.50 per user each month and lists auto scheduling, templates, forecast tools, messaging, OpenShifts, shift swaps, and payroll and POS integrations",
      "The pricing FAQ says every plan includes the time clock, and the help center documents a geofence that records location at the punch",
      "OpenShifts can be first come, first served, or held for a manager's approval, and auto-assign fills unpublished OpenShifts from positions, tags, and availability",
      "A monthly account can be hibernated for at least 30 days, which suspends billing and keeps the users, schedules, and timesheets",
      "Approved hours can go to Rippling, Gusto, QuickBooks Online, Paychex, or Square Payroll, so the business can keep the payroll system it already runs",
      "The trial is 14 days with no card and no required contract, and a monthly plan can add or remove seats",
    ],
    cons: [
      "Seats are sold in bundles, and the homepage uses tiers of five, so eight logins pay for ten seats and 22 logins pay for 25",
      "Every admin, manager, supervisor, and employee with a login counts, and archived users keep their seats until an admin removes them",
      "The pricing FAQ starts multi-location businesses at $5 per user, while the Essentials card also lists multi-location scheduling",
      "The labor forecast uses a sales or hours budget someone types or imports, and the help center says overtime wages are left out of that budget",
      "When I Work prepares timesheets for another payroll system, and the Gusto and QuickBooks articles document gaps in overtime and paid time off",
      "There is no free plan, annual accounts cannot hibernate, and cancellation ends access immediately with no refund",
    ],
    bestForEditorial:
      "When I Work fits an hourly team that publishes a weekly roster and wants the same app for swaps, open shifts, messages, and punches. A cafe, a retail counter, a salon, a clinic, or a cleaning crew can start on Essentials when the job is the schedule and the clock. A restaurant or a store that wants to type a daily sales budget and see the labor percentage while assigning shifts can use the forecast tools on that same card. Pro is the step when several sites share people, overlapping shifts need to be claimable, or the forecast should be a custom unit such as covers or rooms. Premium is the step when the account needs an API key or single sign-on. A landscaping or pool crew that shuts down for the winter can hibernate a monthly account and keep the roster. A five-login shop pays for five seats. An eight-login shop pays for ten. A 22-login cleaning company pays for 25. A 75-login group should price both the $2.50 card and the $5 multi-location rate before it treats the homepage price as the invoice.",
    whoShouldAvoid:
      "Choose a restaurant labor product when the decision is tips, a sales forecast pulled from the register, and payroll inside the restaurant plan. 7shifts publishes that card, and HotSchedules is the quoted multi-unit restaurant product. Choose Homebase when one site of ten or fewer people wants a free clock, or when the same vendor should file US payroll. Choose Deputy when the roster should be built from demand forecasting and the Fair Workweek tools on Deputy's help center, and the headcount still makes a per-user Core bill the right comparison. Choose field service software when a cleaning, plumbing, electrical, or construction company needs estimates, dispatch, routes, and invoices. When I Work can staff the crew and record the hours at the job site.",
    pricingSummary:
      "As of December 2026, When I Work's pricing page lists three plans. Essentials is $2.50 per user each month. Pro is $5. Premium is $8. The pricing FAQ says single-location teams start at $2.50 and multi-location businesses start at $5, and that every plan includes scheduling, time and attendance, and team messaging. The homepage says billing uses user tiers of five. The billing FAQ says a user is any login, including admins and managers, and that plans bill in bundles of five or ten. There is no free plan. The trial is 14 days with no card. The help center labels annual billing as a 5 percent discount, paid upfront for the year. The public cards show the monthly rates. Enterprise pricing is a quote.",
    pricingTiers:
      "These totals use the monthly cards and the five-seat tier the homepage describes. Every login counts, and a count that is not a multiple of five rounds up. Five logins on Essentials are $12.50. Eight logins pay for ten seats, or $25 on Essentials and $50 on Pro. Fifteen logins, a single restaurant roster, are $37.50 on Essentials, $75 on Pro, and $120 on Premium. Twenty-two logins, a cleaning crew plus the managers who also have accounts, pay for 25 seats: $62.50 on Essentials and $125 on Pro. Seventy-five logins are $187.50 on the $2.50 card and $375 on the $5 card. Use $375 when the account is the multi-location rate in the pricing FAQ. A plan that bills in tens, which the billing FAQ also allows, would round a 22-login account to 30 seats, so the seat stepper at checkout is the confirmation. Annual billing takes 5 percent off these rates and is paid for the year. Seats do not drop when someone is archived. A monthly account can hibernate instead of paying through a slow season. The examples leave out the Rippling promotion.",
    costVsCompetitors:
      "Homebase prices the location. Basic is $0 for one location and up to 10 employees, with a clock. Essentials is $30 per location with no employee cap. Fifteen people are $30 on Homebase Essentials and $37.50 on When I Work Essentials. Eight people are $0 on Homebase Basic if they fit the free cap, and $25 on When I Work because eight logins buy ten seats. Seventy-five people on three Homebase Essentials locations are $90 before payroll. Homebase Payroll is a separate US bill of $49 plus $6 per person paid. When I Work has no payroll line because the pay run stays in Rippling, Gusto, QuickBooks, or Paychex. 7shifts prices a restaurant location. The clock is on Essentials at $44.99 a month, or $39.99 billed annually, up to 30 people. Ten When I Work users are $25. One 7shifts Essentials location is $44.99 until the restaurant needs the labor tools on a higher plan. Three 7shifts Essentials locations are $134.97. Deputy prices the user, with a $30 monthly floor. Fifteen people on Deputy Core are $97.50. HotSchedules is quoted. When I Work is the cross-industry per-user card with a five-seat step. Homebase is the location card with a free clock. 7shifts is the restaurant location card. The 7shifts, Homebase, and Deputy reviews, and the 7shifts vs When I Work page, carry those comparisons. This page prices When I Work.",
    features: [],
    keyFeatures: [
      {
        name: "Schedules, swaps, and OpenShifts",
        description:
          "Essentials includes building shifts, templates, copying a week, color-coded positions, and schedules across locations. Employees set availability, request time off, and swap or cover a shift from the iOS or Android app. An OpenShift is a published shift with no name on it. The help center says a person can take it when they hold the position or tag, are not already on a published shift, are not on approved time off, and are not hidden in the scheduler. The first eligible person to accept it gets the shift, unless the shift requires pickup approval. With approval on, people bid and a manager chooses. A manager can also limit the offer to specific eligible people. Pro adds overlapping OpenShifts, so someone already working can take a partial shift at the same location if they can cover the percentage the account sets, 75 percent by default, without passing their max hours. That is how a cafe covers a call-out, or a catering crew fills a Saturday, without a group text. The manager still publishes the change.",
      },
      {
        name: "Auto-assign",
        description:
          "Essentials lists auto scheduling. The help center's auto-assign article is more specific than the homepage. A manager creates unpublished OpenShifts, then runs auto-assign in the week view. The tool fills those open shifts from positions, tags, shifts already on the week, and approved time off. Optional rules respect a person's max hours, their unavailable hours, and their preferred hours. A preferred shift has to overlap those preferred hours by 70 percent. Weekend shifts, from 5pm Friday through Sunday night, can be filled first. The manager can exclude people, cap hours per day, and allow or block more than one shift in a day. Save keeps the draft. Revert puts the shifts back in the OpenShifts row. Publish is a separate step. The homepage calls this a one-click scheduler with zero conflicts. The help article is the operating description: it assigns open shifts from data already in the account, and a person reviews the result. It is not a separate artificial-intelligence product, and it does not replace the manager who publishes the week.",
      },
      {
        name: "Forecast tools and labor cost",
        description:
          "Essentials lists forecast tools. In the scheduler, a manager can enter a daily sales budget and a labor-percentage target, and the screen shows assigned labor against that target in dollars. The same tool can budget hours instead of sales, and it can import sales and hours from a spreadsheet. For a past week, the sales budget becomes actual sales. A supervisor can edit the projection and, if wages are visible to that role, see labor cost. The help center says overtime wages are not in the labor budget and have to be calculated separately. Pro adds custom units, so a hotel can forecast rooms or a restaurant can forecast a count of shifts by position, with rounding up, down, or to the nearest. This is a budget beside the schedule. It is a different tool from a forecast that rebuilds the week from a point-of-sale feed. The integrations directory does not list Toast or Square POS as a sales source for that budget. None of this guarantees a lower labor bill. It shows the hours on the draft against the numbers someone entered.",
      },
      {
        name: "Time clock, GPS, and job sites",
        description:
          "The pricing FAQ says the time clock is on every plan, and the trial includes it. The time-clock page lists punches from an iPhone, Android phone, iPad, computer, or POS, photo clock-ins, breaks, overtime alerts, multiple pay rates, and a GPS point on each punch. The help center's location article is the precise version. A manager can require employees and supervisors to be within a radius of the schedule or job-site address. The minimum radius is 100 meters. Inside it, the punch goes through. Outside it, the punch is blocked. The check uses the phone's GPS, or a computer's browser location or a static IP address. It does not apply to a time-clock terminal. Admins and managers can punch from anywhere. People are not clocked in or out automatically when they arrive or leave, and When I Work says it captures location at the punch when the restriction is on, not throughout the shift. A cleaning crew or a construction crew can use a job site with an address so the punch is tied to that site. Early clock-in limits are a separate time-based setting. Managers correct a missed punch. The clock prepares the hours, and a missed punch still needs that correction before payday. The employer still owns the wage rules.",
      },
      {
        name: "Messages, several sites, and a seasonal pause",
        description:
          "Essentials includes in-app messaging, so a schedule change can go to the crew without a personal number. The homepage describes shift reminders and announcements in the same app. Pro adds labor sharing, role permissions, scheduling rules, and a time-zone toggle, which is the practical step when a person works at more than one address or a supervisor should see a narrower slice of the account. The pricing FAQ says a multi-location plan can hold unlimited job sites and departments, and it prices multi-location businesses at $5 per user. Confirm that rate if the Essentials card's multi-location line is the feature you plan to use. A monthly account can hibernate. An admin pauses it for at least 30 days, billing stops, users lose access, and the users, positions, schedules, and timesheets stay. Reactivation confirms the billing details and resumes the normal bill date. An account left hibernated for more than 13 months is deactivated. Annual accounts cannot hibernate. That pause is the fit for a landscaping crew, a pool route, or a seasonal restaurant that should not pay for seats in the off months. It is a pause of the whole account, not a free winter.",
      },
      {
        name: "Payroll exports, and where When I Work stops",
        description:
          "The pay run is someone else's product. The directory lists Rippling, Gusto, QuickBooks Online, Paychex, Square Payroll, OnPay, and, for Canada, SimplePay. A workplace needs time and attendance turned on before those payroll connections. Gusto can sync names, send timesheets, send positions, and send PTO and sick time. It does not receive When I Work's overtime math, pay rates, holiday hours, contractors, or a second pay schedule. QuickBooks Online Plus with Payroll, in the United States, India, and Canada, receives names and hours after the pay period closes, and those hours arrive as regular hours. Overtime, paid time off, and extra pay rates are adjusted in QuickBooks. The help center says the ADP Workforce Now and ADP RUN connectors stopped taking new customers after June 2026. The time-clock marketing page still names ADP. A new account should use the current directory. Rippling is the preferred partner, and the pricing page offers six free months of Rippling. That offer is Rippling's promotion, and the price after month six is Rippling's. Premium is what adds the When I Work API and webhooks. Zapier is on the directory for other connections. Industry pages for cleaning, construction, plumbing, electrical, lawn care, and pest control describe crew schedules, job-site punches, and messages. They do not describe estimates, a dispatch board, route optimization, or customer invoices.",
      },
    ],
    integrations: [
      "Rippling",
      "Gusto",
      "QuickBooks Online",
      "Paychex",
      "Square Payroll",
      "OnPay",
      "Zapier",
    ],
    integrationsIntro:
      "A payroll file needs approved hours, and When I Work's job is to produce them. Rippling is the preferred partner on the integrations page, with a six-month promotion for new When I Work customers. Gusto receives employee names, timesheets, positions, and PTO or sick time, then calculates overtime itself. QuickBooks Online Plus with Payroll receives closed pay-period hours as regular time. Paychex, Square Payroll, and OnPay are on the same directory. The Essentials card also says POS integrations. The directory page reviewed here names Square Payroll, not a Square or Toast sales feed for the forecast, so confirm the register before treating that card line as a labor forecast. The help articles for Gusto and QuickBooks both require time and attendance, one company, and matching pay dates. The When I Work API key and webhooks are on Premium. Zapier is the directory's connection for other apps. These transfers prepare payroll. They are not a When I Work payroll service, and they do not file taxes.",
    alternatives: [
      {
        name: "7shifts",
        href: getSchedulingReviewUrl("7shifts"),
        description:
          "Restaurant scheduling, a time clock, and labor tools priced per location. The closest reviewed alternative when the workforce is a dining room and the forecast should follow the register.",
        logoSrc: LOGOS.sevenShifts,
      },
      {
        name: "Homebase",
        href: getSchedulingReviewUrl("homebase"),
        description:
          "Small-business scheduling and a time clock priced per location, with a free plan for one site of up to 10 people and US payroll as an add-on.",
        logoSrc: LOGOS.homebase,
      },
      {
        name: "Deputy",
        href: getSchedulingReviewUrl("deputy"),
        description:
          "Cross-industry scheduling and time clocks priced per user, with auto-scheduling and demand forecasting on Core. A different forecast from a typed sales budget.",
        logoSrc: LOGOS.deputy,
      },
      {
        name: "HotSchedules by Fourth",
        href: getSchedulingReviewUrl("hotschedules"),
        description:
          "Fourth's quoted scheduling and labor product for multi-unit restaurants. A different buying motion from When I Work's published per-user cards.",
        logoSrc: "/Logos/fourth.jpeg",
      },
    ],
    faqs: [
      {
        q: "What is When I Work?",
        a: "When I Work is workforce software for hourly and shift-based teams. It publishes schedules, fills OpenShifts, records time, and messages the team. Payroll stays in a connected system such as Rippling, Gusto, or QuickBooks. It is the product at wheniwork.com.",
      },
      {
        q: "How much does When I Work cost, and how do the five-user tiers work?",
        a: "The pricing page, checked in December 2026, lists Essentials at $2.50, Pro at $5, and Premium at $8 per user each month. The homepage bills seats in tiers of five. Every login counts, including managers. Five logins on Essentials are $12.50. Eight logins pay for ten seats, or $25. Fifteen are $37.50. Twenty-two pay for 25 seats, or $62.50. Seventy-five are $187.50 on the $2.50 card. The pricing FAQ starts multi-location businesses at $5, which is $375 for those 75 logins. The billing FAQ also says some plans use bundles of ten, so confirm the stepper at checkout. Annual billing is a 5 percent discount.",
      },
      {
        q: "Is When I Work free, and is there a contract?",
        a: "There is no free plan. The trial is 14 days, includes the time clock, and does not ask for a card. The pricing FAQ says you can change plans, add or remove seats, or cancel with no required contract. Cancellation ends access immediately, and the billing FAQ says unused time is not refunded. A monthly account can hibernate for at least 30 days instead of canceling.",
      },
      {
        q: "Does When I Work include automated scheduling and a time clock?",
        a: "Auto scheduling is on the Essentials card. The help center describes it as auto-assign: it fills unpublished OpenShifts from positions, tags, availability, and time off, and a manager saves or reverts the draft before publishing. The pricing FAQ says the time clock is on every plan. GPS restrictions can block a phone punch outside a radius of at least 100 meters, and location is captured at the punch.",
      },
      {
        q: "What is an OpenShift?",
        a: "An OpenShift is a published shift without an assigned person. Eligible employees, based on position, tags, existing shifts, and approved time off, are notified and can take it. The first to accept it gets the shift unless the shift requires a manager's approval. Pro adds overlapping OpenShifts at the same location. Auto-assign can fill unpublished OpenShifts before anyone claims them.",
      },
      {
        q: "Does When I Work process payroll?",
        a: "No. It prepares timesheets and can send hours to Rippling, Gusto, QuickBooks Online Plus with Payroll, Paychex, or Square Payroll. Gusto calculates its own overtime from the exported hours. QuickBooks receives the hours as regular time, and overtime is adjusted there. The help center says the ADP connectors stopped taking new customers after June 2026. A six-month Rippling offer on the pricing page is a partner promotion.",
      },
      {
        q: "Is When I Work a fit for restaurants, and how does it compare with 7shifts?",
        a: "When I Work can schedule a restaurant, offer OpenShifts, and show a labor percentage against a sales budget someone enters. Fifteen people on Essentials are $37.50. 7shifts prices the location, starts the clock on Essentials at $44.99 for up to 30 people, and is built around restaurant roles, tips, and sales from the register. Read the 7shifts review and the 7shifts vs When I Work page before treating the lower user price as the same product. HotSchedules is the quoted multi-unit restaurant alternative.",
      },
      {
        q: "Does When I Work work for a cleaning crew or several job sites, and how does it compare with Homebase?",
        a: "Yes, for the roster, the messages, and a punch at a job site with an address. When I Work's cleaning, construction, plumbing, and electrical pages describe that crew schedule. Estimates, dispatch, and invoices are a field service purchase. Homebase is $0 for one location and up to 10 people, then $30 per location, and it sells US payroll. When I Work bills the user, so a small single site can cost more than Homebase Basic, and a large single site can cost more than one Homebase location before either product's payroll path is added.",
      },
    ],
    methodology: {
      title: "How we review scheduling software",
      sub: "Published per-user cards, the five-seat tier, and the payroll handoff.",
      introParagraph:
        "This When I Work review scores the plans on the pricing page and the help-center articles for billing, OpenShifts, auto-assign, forecasting, geofencing, and payroll matching. Hours that leave for Rippling, Gusto, or QuickBooks stay on those products' bills. Customer time-saved quotes on the homepage stay labeled as vendor-published.",
      bullets: [
        "We price Essentials, Pro, and Premium from the public per-user cards and round seat counts to the five-user tier the homepage describes.",
        "We keep payroll filing, the Rippling promotion, and the API off the Essentials card unless the order adds them.",
        "We look at how an hourly team would publish a roster, fill an open shift, clock in at a job site, and send hours to a payroll system, and we say when a location-priced product or a field service system is the clearer buy.",
      ],
    },
    compareLinks: [
      { label: "7shifts vs When I Work", href: getSchedulingCompareUrl("7shifts-vs-when-i-work") },
    ],
    compareSectionTitle: "Compare When I Work with other scheduling software",
    compareHubHref: SCHEDULING_COMPARE_HUB,
    compareHubLabel: "Compare scheduling software",
    bestForSectionTitle: "Best scheduling software for different use cases",
    bestForSectionSub: "Find scheduling tools by scenario.",
    scenarioLinks: SCHEDULING_SCENARIO_LINKS,
    guideHubHref: SCHEDULING_GUIDES_HUB,
    guideHubLabel: "Scheduling guides",
    relatedReading: [
      { label: "7shifts review", href: getSchedulingReviewUrl("7shifts") },
      { label: "Homebase review", href: getSchedulingReviewUrl("homebase") },
      { label: "Deputy review", href: getSchedulingReviewUrl("deputy") },
      { label: "HotSchedules by Fourth review", href: getSchedulingReviewUrl("hotschedules") },
      { label: "Best scheduling software", href: SCHEDULING_BEST_SOFTWARE },
      { label: "Scheduling for restaurants", href: "/scheduling/guides/how-scheduling-software-helps-restaurants" },
      { label: "How shift scheduling works", href: "/scheduling/guides/how-shift-scheduling-software-works" },
      { label: "Multi-location scheduling", href: "/scheduling/guides/multi-location-scheduling-explained" },
      { label: "How scheduling affects labor cost", href: "/scheduling/guides/how-scheduling-software-affects-labor-costs" },
      { label: "Scheduling and payroll", href: "/scheduling/guides/how-scheduling-software-integrates-with-payroll" },
      { label: "Scheduling vs field service software", href: "/scheduling/guides/scheduling-software-vs-field-service-software" },
      { label: "Payroll for restaurants", href: "/payroll/best-for/restaurants" },
      { label: "Payroll for cleaning businesses", href: "/payroll/best-for/cleaning-business" },
      { label: "Payroll for landscaping", href: "/payroll/best-for/landscaping" },
      { label: "Payroll for construction", href: "/payroll/best-for/construction" },
      { label: "Payroll for plumbers", href: "/payroll/best-for/plumbing" },
      { label: "Payroll for electricians", href: "/payroll/best-for/electricians" },
      { label: "Time tracking software", href: "/time-tracking" },
      { label: "Field service software", href: "/field-service" },
    ],
  },
};

export function getSchedulingReviewBySlug(slug: string): SchedulingReviewData | null {
  const review = reviews[slug];
  if (!review) return null;
  return {
    ...review,
    startingPrice: overlayVerifiedStartingPrice(slug, review.startingPrice, "scheduling"),
  };
}

export function getSchedulingReviewSlugs(): string[] {
  return Object.keys(reviews);
}
