import type { BestForEditorialBlock, BestForFaqItem } from "@/components/best/BestForTemplate";

/**
 * Explicit editorial for call-tracking best-for pages that previously shared
 * generatedScenario(). Locksmith and excavation already have their own overrides
 * in callTrackingBestForPages.ts and are not included here.
 */
export const CALL_TRACKING_FALLBACK_EDITORIAL: Record<
  string,
  {
    editorialGuidance: BestForEditorialBlock[];
    whyThesePicks: BestForEditorialBlock[];
    faqItems: BestForFaqItem[];
  }
> = {
  hvac: {
    editorialGuidance: [
      {
        heading: "Split no-cool emergencies from replacement estimates",
        body: "A Saturday no-cool call and a two-week system-replacement conversation are different jobs with different close rates. Tag emergency service, maintenance, and replacement separately before you judge a campaign. If those calls share one bucket, a cheap maintenance promo can look like your best replacement channel.",
      },
      {
        heading: "Do not score membership calls as sold systems",
        body: "Agreement renewals, filter reminders, and tune-up scheduling are real revenue, but they are not a system-replacement lead. Keep membership and maintenance outcomes in their own report so paid search is not credited for calls your office already expected.",
      },
      {
        heading: "Check pools on the first hot or cold week",
        body: "HVAC phone volume jumps when the weather breaks, and a number pool sized for a mild Tuesday will mix callers together. Review dynamic number insertion and missed calls after the first heat wave or hard freeze, not only on a quiet week in the trial.",
      },
      {
        heading: "Count booked work, then the type of work",
        body: "The useful outcome is a job on the dispatch board: same-day service, a maintenance visit, or a replacement estimate. Record which of those three the caller wanted. A source that books many tune-ups can still be a poor source for replacement crews.",
      },
    ],
    whyThesePicks: [
      {
        heading: "CallRail",
        body: "CallRail is the practical default when an HVAC company runs local search, ads, and a Google Business Profile at the same time and needs dynamic numbers plus keyword context. Use it to separate emergency, maintenance, and replacement campaigns. Confirm the number pool still attributes calls when several CSRs are on the phone during a weather spike. Published pricing starts at $55/mo ($50 annual).",
      },
      {
        heading: "CallTrackingMetrics",
        body: "CallTrackingMetrics fits HVAC marketers who already spend enough across brand, non-brand, and retargeting that a single first-touch report cannot explain which ads deserve next month's budget. It is the heavier option, from about $120/mo, and it pays off only if someone reviews multi-touch paths against booked job types each week.",
      },
      {
        heading: "WhatConverts",
        body: "WhatConverts is the better fit when homeowners request a replacement quote on a form or chat and then call to ask about financing or install dates. Calls, forms, and chats land in one inbox, from about $30/mo. Your office still matches the form to the later call before counting two leads. It is less about after-hours emergency routing and more about keeping the estimate pipeline honest.",
      },
    ],
    faqItems: [
      {
        q: "How should an HVAC company judge call tracking?",
        a: "Sort calls into emergency service, maintenance or membership, and replacement estimates. Then compare booked jobs in each group by source. Raw call counts hide whether ads are feeding the dispatch board or the sales calendar.",
      },
      {
        q: "What should we watch during a trial?",
        a: "Run the trial across at least one busy weather week. Check that mobile click-to-call still swaps numbers, that after-hours forwards stay on a tracked line, and that CSRs can mark the job type before the call is treated as revenue.",
      },
      {
        q: "Why do maintenance campaigns look better than they are?",
        a: "Tune-up and membership calls are easier to book than replacement estimates. If both count as one conversion, the maintenance campaign will look cheaper even when it never fills the install schedule.",
      },
      {
        q: "When is the deeper analytics tool worth it?",
        a: "CallTrackingMetrics is the step up when you are defending several HVAC campaigns every week and first-touch reports disagree with what the office actually booked. Smaller shops can stay on CallRail or WhatConverts until that argument shows up in the budget meeting.",
      },
    ],
  },
  plumbing: {
    editorialGuidance: [
      {
        heading: "Treat active leaks differently from repipe quotes",
        body: "A caller with water on the floor needs a same-day slot. A caller pricing a bathroom repipe or sewer replacement needs an estimator. Those calls should not share one cost-per-lead. Urgent work closes on speed and arrival window. Project work closes on scope and price.",
      },
      {
        heading: "Write down address, urgency, and whether a tech was booked",
        body: "Plumbing ads attract people comparing trip fees. A call is not a job until someone records the address, what is failing, and whether a technician was actually scheduled. Sources that produce long price conversations and no address will look busy and still leave the board empty.",
      },
      {
        heading: "Keep dispatch lines out of the marketing pool",
        body: "Customers calling back about a technician who is already en route, or suppliers calling the shop, will inflate paid-search totals if they hit the same tracked numbers as new leads. Use a separate line for existing jobs and vendor calls.",
      },
      {
        heading: "Test on a day when several leaks come in at once",
        body: "A plumbing trial on a slow morning will not show whether number pools and call forwarding hold up when two CSRs and an owner are all answering. Include at least one wet-weather or Monday-morning rush before you trust the report.",
      },
    ],
    whyThesePicks: [
      {
        heading: "CallRail",
        body: "CallRail fits plumbing companies that buy local ads and need dynamic numbers and keyword context to see which searches become booked dispatches. It is the right first platform when the office is past a single cell phone but not ready for a custom phone system. Starting price is $55/mo ($50 annual).",
      },
      {
        heading: "WhatConverts",
        body: "WhatConverts helps when leak leads also arrive as form fills and web chats, which is common on emergency landing pages. Calls, forms, and chats land in one inbox, from about $30/mo. Match the form to the later call yourself before you treat them as two jobs. Use it if the estimator and the dispatcher share one queue.",
      },
      {
        heading: "PhoneWagon",
        body: "PhoneWagon is the lighter start for an owner-operator or a small crew that still answers the phone and only needs to prove which ads create booked calls. Setup is meant to be simple, from about $45/mo. Move to CallRail when you add more campaigns than one person can tag by hand.",
      },
    ],
    faqItems: [
      {
        q: "What counts as a good plumbing lead?",
        a: "A new caller with a service address, a described problem, and a technician or estimator actually scheduled. Price-only calls and people outside the service area should stay visible, but they should not be the number you use to raise ad bids.",
      },
      {
        q: "Should drain cleaning and remodel quotes use the same tracking?",
        a: "Use one platform, but tag or number them separately. Drain cleaning is usually won or lost the same day. A remodel quote can sit for weeks. Blended reports make the drain campaign look like it sells bathrooms.",
      },
      {
        q: "What fails first on a plumbing campaign?",
        a: "Forwarding the overflow to a personal cell that is not on a tracked number, and letting vendor or 'where is the tech' callbacks land in the ad report.",
      },
      {
        q: "Which of these tools is enough for a two-truck shop?",
        a: "PhoneWagon or CallRail is enough if the goal is source plus booked job. WhatConverts is the add when forms and chats are a real share of new work. You do not need a heavier analytics suite to see whether ads fill the board.",
      },
    ],
  },
  electricians: {
    editorialGuidance: [
      {
        heading: "Separate a service trip from a project bid",
        body: "A dead outlet, a panel upgrade, an EV charger, and a commercial tenant fit-out do not have the same ticket or the same sales cycle. Tag service calls apart from project estimates. If they share one conversion, a cheap service ad can look more profitable than the remodel work that actually fills the calendar.",
      },
      {
        heading: "Listen for scope before you credit the source",
        body: "Callers who ask about permits, service size, or a specific room remodel are in a different pipeline from callers who need someone today. Have the person answering the phone mark service, residential project, or commercial before the call is treated as a win.",
      },
      {
        heading: "Do not let existing-job status calls dilute new leads",
        body: "Inspectors, supply houses, and customers asking when the electrician will arrive are not new marketing leads. Give those callbacks a direct shop number so paid and map listings are judged on new opportunities only.",
      },
      {
        heading: "Judge sources by booked visits of each type",
        body: "Track whether the call became a same-day troubleshooting visit or an on-site estimate for larger work. A channel that books many small trips can still be the wrong place to spend the project budget.",
      },
    ],
    whyThesePicks: [
      {
        heading: "CallRail",
        body: "CallRail fits electrical contractors who need dynamic numbers and keyword context across residential service ads and project searches. Use separate campaigns or tags for service versus upgrades so a tripped-breaker call is not scored like a panel change. Starting price is $55/mo ($50 annual).",
      },
      {
        heading: "CallTrackingMetrics",
        body: "CallTrackingMetrics is for shops that run brand, non-brand, and remarketing together and need multi-touch reporting when a project caller touches more than one ad before booking an estimate. Plan on about $120/mo and on someone reviewing those paths against estimate appointments, not raw rings.",
      },
      {
        heading: "WhatConverts",
        body: "WhatConverts fits when project leads start as a form, often with photos of a panel or a remodel, and then become a phone call. Calls, forms, and chats land in one inbox, from about $30/mo. You still match that form to the call before you count two leads. It is a weaker fit if almost every job is an immediate service dispatch.",
      },
    ],
    faqItems: [
      {
        q: "How should electricians group inbound calls?",
        a: "At minimum, mark service or troubleshooting, residential project work such as panels and remodels, and commercial or tenant work. Report booked visits inside each group. One blended cost-per-call will favor whichever job is easiest to schedule.",
      },
      {
        q: "What should a trial include?",
        a: "A mix of same-day service calls and at least a few estimate requests. Confirm the person who answers can tag the job type, and that click-to-call on the service pages still shows the right source on a phone.",
      },
      {
        q: "Why can service ads look cheaper than they are?",
        a: "Service calls book faster and cost less to fulfill than a bid that needs a site visit and a written price. If both count as one lead, the service campaign wins the spreadsheet and the project pipeline stays thin.",
      },
      {
        q: "Do we need conversation intelligence to start?",
        a: "No. Most electrical contractors get a usable answer from CallRail or WhatConverts once job type and booked visit are recorded. Add a heavier analytics platform when several campaigns are competing for the same project budget.",
      },
    ],
  },
  painting: {
    editorialGuidance: [
      {
        heading: "The outcome is an estimate appointment, not a dispatch",
        body: "Painting leads are scheduled walkthroughs. Interior repaints, exterior repaints, and cabinet or specialty work have different crew time and different prices. Tag those scopes before you compare campaigns. You are booking an estimate, not sending a crew the same day.",
      },
      {
        heading: "Count the form and the follow-up call as one household",
        body: "Homeowners often send photos or a short form and then call to ask about colors, occupied rooms, or timing. If the form and the call are both conversions, the best-looking channel may just be the one that creates the most duplicate contacts.",
      },
      {
        heading: "Separate exterior season from interior backlog",
        body: "Exterior painting piles up in dry months and stops in bad weather. Interior work can fill the winter. A report that ignores that split will tell you to pause a channel during a rain week even when interior estimates are still booking.",
      },
      {
        heading: "Qualify address, surfaces, and whether someone can walk the job",
        body: "A useful painting lead names the property, what needs paint, and a time for an estimate. Calls that only ask for a price per room, with no address, should stay out of the number you use to buy more ads.",
      },
    ],
    whyThesePicks: [
      {
        heading: "WhatConverts",
        body: "WhatConverts matches how painting leads actually arrive: a form or chat with photos, then a call to schedule the walkthrough. Calls, forms, and chats land in one inbox, from about $30/mo. Match the photos to the follow-up call before you count two estimates. Lead with it when the website, not just the phone, starts the estimate.",
      },
      {
        heading: "CallRail",
        body: "CallRail is the step up when paid search and local listings need dynamic numbers and keyword context, especially if exterior and interior campaigns run at the same time. Starting price is $55/mo ($50 annual). Use tags for scope so a single-room inquiry is not scored like a whole-exterior bid.",
      },
      {
        heading: "PhoneWagon",
        body: "PhoneWagon fits a small painting crew that wants a simple read on which ads produce estimate calls, from about $45/mo, without a reporting project. It is enough while the owner still books the walkthroughs. Switch when forms and several ad channels need one shared queue.",
      },
    ],
    faqItems: [
      {
        q: "What should a painting contractor track besides the call?",
        a: "Whether an estimate was scheduled, and whether the job is interior, exterior, or a smaller specialty scope. Booked walkthroughs by scope tell you which ads deserve more budget.",
      },
      {
        q: "Why do forms matter as much as phone calls?",
        a: "Many painting customers send pictures before they call. If you only look at the phone call, the call gets all the credit. If you count the form and the call separately, the same household becomes two leads. Match them before you compare campaigns.",
      },
      {
        q: "How long should a painting trial run?",
        a: "Long enough to book real estimate appointments, including a stretch of weather that changes exterior demand. A few days of calls will not show which sources turn into walkthroughs.",
      },
      {
        q: "What is a low-quality painting call?",
        a: "Someone asking for a number with no address, no surfaces, and no willingness to schedule a look. Keep those calls in the log so you can see the pattern, and keep them out of the cost figure you use to scale ads.",
      },
    ],
  },
  roofing: {
    editorialGuidance: [
      {
        heading: "Separate active leaks, storm claims, and retail replacements",
        body: "A dripping ceiling, an insurance-adjuster conversation, and a planned replacement are three pipelines. Storm weeks flood the phone with claim questions that may never become your roof. If those calls share one cost-per-lead, you will scale the ads that create the most noise after hail, not the ads that sell planned replacements in a quiet month.",
      },
      {
        heading: "Read a storm week next to a normal week",
        body: "Roofing call volume is not steady. Compare a storm week with a week that has no weather event before you change bids. A channel can look excellent for seven days because every neighbor is calling, then go quiet.",
      },
      {
        heading: "Mark whether an inspection was set",
        body: "The outcome that matters is a scheduled roof inspection or a sold replacement, not the ring. Ask the office to note leak, insurance, or retail, plus whether someone is actually going to the property.",
      },
      {
        heading: "Keep claim-status callbacks off the ad numbers",
        body: "Homeowners calling about a supplement, a deductible, or a crew that is already assigned are not new leads. Give existing claims a direct number so storm reporting stays about new opportunities.",
      },
    ],
    whyThesePicks: [
      {
        heading: "CallRail",
        body: "CallRail is the working default for roofing companies running local search and ads that need dynamic numbers and keyword context. Put storm, repair, and replacement campaigns in separate reports. Starting price is $55/mo ($50 annual). Recheck number pools after the first storm, when many callers hit at once.",
      },
      {
        heading: "WhatConverts",
        body: "WhatConverts fits roofers whose storm or replacement pages collect a form, often with photos, before the homeowner calls. Calls, forms, and chats land in one inbox, from about $30/mo. During a claim week, match the photo form to the follow-up call before that address is counted twice.",
      },
      {
        heading: "Invoca",
        body: "Invoca is the enterprise conversation-intelligence option, priced by quote, for roofing organizations with enough call volume to run real QA across locations or a large storm program. It is a poor default for a single-crew retailer that only needs source and inspection booked. We left it in this list because it is already the third recommendation; most local roofers should pilot CallRail or WhatConverts first.",
      },
    ],
    faqItems: [
      {
        q: "How should roofers tag calls after a storm?",
        a: "Mark active leak, insurance or claim question, and retail replacement, then record whether an inspection was scheduled. Do not treat every storm call as a sold roof.",
      },
      {
        q: "What should we compare before changing ad spend?",
        a: "A storm week and a normal week, side by side, for the same source. Storm volume can make a weak channel look like the best channel you have.",
      },
      {
        q: "Do small roofing companies need conversation intelligence?",
        a: "Usually no. Invoca is built for larger call programs and quote-based pricing. A local roofing company can answer the budget question with CallRail or WhatConverts once inspections are tied to the source.",
      },
      {
        q: "What call should not count toward ad results?",
        a: "Status checks on a claim or a crew that is already scheduled, plus people outside the service area who will not book an inspection. Log them, and keep them out of the figure you use to buy more clicks.",
      },
    ],
  },
  "general-contractors": {
    editorialGuidance: [
      {
        heading: "Ask who is calling before you score the lead",
        body: "A homeowner with a remodel, a sub looking for work, and a developer asking if you bid a job type you do not build are different calls. Tag caller type and whether the project is even in scope. General contractors lose money when every conversation is labeled a lead.",
      },
      {
        heading: "The outcome is a qualified estimate, not a truck today",
        body: "GC sales cycles wait on scope, budget range, timeline, and whether an estimator can visit. Track estimate appointments and projects you decline. A source that creates many calls and few visits is not a cheap source. It is an unqualified one.",
      },
      {
        heading: "Keep residential and commercial programs apart",
        body: "A kitchen addition and a small commercial build do not share close rates or average job size. Use separate tags or numbers. Blended reporting pushes budget toward whichever phone rings more, not toward the work you want.",
      },
      {
        heading: "Review declined jobs, not only wins",
        body: "Calls for trades you do not self-perform, budgets that cannot support the build, or timelines you cannot meet should be visible by source. That is how you stop paying for leads your estimators will never take.",
      },
    ],
    whyThesePicks: [
      {
        heading: "CallTrackingMetrics",
        body: "CallTrackingMetrics leads this list for GCs who already run several lead sources and need multi-touch reporting tied to whether an estimate was qualified. It starts around $120/mo and assumes someone will review the paths. A GC who only needs one tracked number and a booked visit can overbuy it.",
      },
      {
        heading: "WhatConverts",
        body: "WhatConverts fits GCs whose inquiries start on a project form and then turn into a phone call with the estimator. Calls, forms, and chats share one inbox, from about $30/mo. Mark the form and the call as the same project yourself so it is not two leads. It is a strong fit when the website is part of qualification.",
      },
      {
        heading: "CallRail",
        body: "CallRail is the simpler attribution layer, at $55/mo ($50 annual), when the GC's main question is which ads and listings produce calls worth an estimate. Dynamic numbers and keyword context are enough until you are defending several overlapping campaigns every week.",
      },
    ],
    faqItems: [
      {
        q: "What makes a call worth an estimator's time?",
        a: "The caller is a real prospect, the project type is work you take, and there is a budget range and timeline that can support a visit. Record when you decline a job so that source does not look successful.",
      },
      {
        q: "Should homeowner remodels and commercial bids share one report?",
        a: "No. Keep them in one system, but tag or number them separately. They close differently, and a busy residential phone line can hide a thin commercial pipeline.",
      },
      {
        q: "Why is the heavier tool listed first?",
        a: "CallTrackingMetrics is there for GCs comparing several sources against qualified estimates. If you are still proving which single campaign books visits, start the trial on CallRail or WhatConverts and do not pay for multi-touch models you will not read.",
      },
      {
        q: "How long should the trial run?",
        a: "Long enough for estimates to be booked and for a few projects to be declined. A week of ring counts will not show whether the calls match the work you build.",
      },
    ],
  },
  landscaping: {
    editorialGuidance: [
      {
        heading: "Split maintenance routes from design-build estimates",
        body: "A weekly mowing stop and a hardscape or planting install are different sales. Route work is won on price, frequency, and whether the property fits the crew's loop. Install work needs a site visit and a written scope. Tag recurring maintenance apart from one-time project estimates.",
      },
      {
        heading: "Account for weather before you kill a campaign",
        body: "Rain weeks move appointments and create reschedule calls. Those calls are not new leads, and a soaked week is not proof that ads failed. Compare booked route adds and booked design visits on weeks you could actually work.",
      },
      {
        heading: "Ask whether the property fits the route",
        body: "A maintenance lead outside the crew's loop can look cheap and still wreck the day. Record city or neighborhood and whether you added a recurring stop, scheduled a one-time cleanup, or booked a design visit.",
      },
      {
        heading: "Keep neighbor referrals out of the paid total",
        body: "Landscaping still grows by the house next door. If those calls land on an ad number, you will overfund paid search. Ask how they heard about you and tag referrals separately.",
      },
    ],
    whyThesePicks: [
      {
        heading: "WhatConverts",
        body: "WhatConverts fits landscapers who take design leads through forms and then a call to schedule the walkthrough, while maintenance leads may only call. Calls, forms, and chats land in one inbox, from about $30/mo. Match the design form to the walkthrough call before you count two inquiries.",
      },
      {
        heading: "CallRail",
        body: "CallRail is the better fit when you are buying local ads for both mowing and install searches and need dynamic numbers plus keyword context. Starting price is $55/mo ($50 annual). Tag route-fit maintenance separately from project estimates so the cheaper recurring calls do not win the report by default.",
      },
      {
        heading: "Nimbata",
        body: "Nimbata is the privacy-forward option, from about $29/mo, when a landscaper wants baseline call analytics and a privacy-forward way to describe the setup. It does not explain the tracking to the customer for you. It is not a multi-location analytics suite.",
      },
    ],
    faqItems: [
      {
        q: "Should mowing leads and install leads be scored the same way?",
        a: "No. Score a new recurring stop against route fit, and score a design or hardscape lead against a booked site visit. A cheap mowing call is not evidence that the same ad should fund patio projects.",
      },
      {
        q: "What should we ignore during a rain week?",
        a: "Do not treat reschedule calls as new demand, and do not pause a channel only because crews could not get on properties. Look at booked work on weeks you could run the route.",
      },
      {
        q: "How do we keep referrals from looking like ads?",
        a: "Ask how the caller found you and tag neighbor or customer referrals. If those calls use the number printed on the truck or a direct line, they will not be mistaken for paid search.",
      },
      {
        q: "When is a simple tool enough?",
        a: "Nimbata or CallRail is enough while you only need source and booked visit. WhatConverts earns its place when design requests start on the website. You do not need enterprise call analytics to run a local crew.",
      },
    ],
  },
  construction: {
    editorialGuidance: [
      {
        heading: "Map calls to bids, not to anonymous web leads",
        body: "Construction companies often hear from the same GC, owner, or developer more than once across a bid. Write the company and the pursuit on the call record yourself. If every ring is saved as a new lead, a second conversation about the same bid looks like another win.",
      },
      {
        heading: "Separate marketing inbound from RFP traffic",
        body: "An invited bid and a stranger who found an ad are not the same source of work. Tag RFP or invitation calls apart from campaigns you can actually scale. Otherwise the report tells you to spend more on a channel you do not control.",
      },
      {
        heading: "Give the pursuit time to move a stage",
        body: "A first call may only get you on a bid list. Credit should follow the opportunity as it is qualified, priced, or lost weeks later. Judging construction ads on calls from the same week will favor whoever created the most introductions, not the pursuits that moved.",
      },
      {
        heading: "Decide who is allowed to treat a call as pipeline",
        body: "Larger construction teams need one definition of a qualified pursuit before marketing and estimating argue about the dashboard. Write down the fields that matter: project type, rough size, bid date, and whether you are pursuing it.",
      },
    ],
    whyThesePicks: [
      {
        heading: "CallTrackingMetrics",
        body: "CallTrackingMetrics fits construction marketers who must defend several campaigns against pursuits that touch more than one ad. Multi-touch reporting starts around $120/mo and only helps if opportunities in the CRM are updated when the bid moves.",
      },
      {
        heading: "Invoca",
        body: "Invoca is the enterprise conversation-intelligence platform, priced by quote, for construction organizations that need QA and governance across regions or brands. It is more system than a small builder will run. It belongs here for larger programs, not as the starting point for a single office.",
      },
      {
        heading: "CallRail",
        body: "CallRail is the practical layer, at $55/mo ($50 annual), when a construction company still needs reliable dynamic numbers and keyword context before it invests in multi-touch models. Use it to separate scalable campaigns from invited bids, then move up only if that report cannot settle the budget.",
      },
    ],
    faqItems: [
      {
        q: "What should we record on a bid call?",
        a: "The company, the project, and whether this is a new pursuit or a follow-up. A first conversation often only gets you onto a bid list. Update that record when the bid is priced, won, or lost.",
      },
      {
        q: "What should be true before we trust a construction trial?",
        a: "Your office has written the company and the bid on the call, invited bids are marked apart from ads you can buy, and at least one pursuit has moved a stage or been marked lost. Ring volume from a single week is not a result.",
      },
      {
        q: "Do most construction companies need conversation intelligence?",
        a: "No. Invoca fits larger, quote-based programs. CallRail or CallTrackingMetrics covers the question of which controllable campaigns create pursuits you are willing to price.",
      },
      {
        q: "Which calls should never increase ad spend?",
        a: "Invited RFPs, vendor calls, and status checks on a bid you already submitted. They belong in the job record, not in the cost-per-lead you use to buy more ads.",
      },
    ],
  },
  remodeling: {
    editorialGuidance: [
      {
        heading: "Book the consult, not a same-day crew",
        body: "Remodelers sell an in-home or showroom consultation for a kitchen, bath, addition, or whole-home project. The first call is a scope and budget conversation. Tag the project type. A bath inquiry and a whole-home remodel should not share one cost target.",
      },
      {
        heading: "Expect more than one conversation before a contract",
        body: "Households often submit photos, visit a showroom, and call again before they are ready for a price. Last-click call reports will credit whichever number they dialed last and hide the form or ad that started the project. Keep the earlier touch on the same lead.",
      },
      {
        heading: "Disqualify budget and timing on the first call",
        body: "Ask whether they are planning, collecting prices, or ready to schedule a design visit, and whether the budget can support the scope. Polite callers who are a year out will make a campaign look busy.",
      },
      {
        heading: "Protect spend on low-volume, high-ticket work",
        body: "A few wrong leads are expensive because each sold job is large and close rates are modest. Review lost consults by source, including people who wanted a handyman punch list rather than a remodel.",
      },
    ],
    whyThesePicks: [
      {
        heading: "CallRail",
        body: "CallRail fits remodelers buying local search who need dynamic numbers and keyword context for kitchen, bath, and addition campaigns. Starting price is $55/mo ($50 annual). Tag project type so a small bath inquiry is not scored like a whole-home lead.",
      },
      {
        heading: "WhatConverts",
        body: "WhatConverts is the better fit when the lead starts as a form with photos or a project description and becomes a call to book the consult. Calls, forms, and chats share one inbox, from about $30/mo. Keep the form and the later calls on the same project note. The inbox does not do that match for you.",
      },
      {
        heading: "CallTrackingMetrics",
        body: "CallTrackingMetrics is for remodelers running brand, non-brand, and remarketing who need multi-touch paths because the consult is rarely the first touch. Budget about $120/mo and tie those paths to scheduled consultations, not call totals.",
      },
    ],
    faqItems: [
      {
        q: "What is the right outcome for a remodeling call?",
        a: "A scheduled design or in-home consult for a scope you actually take, with at least a rough budget and timing. A call that ends in 'send me a number' is not yet that outcome.",
      },
      {
        q: "How do we avoid double-counting a couple who form-fills and then calls?",
        a: "Write the form and the later call on the same project. WhatConverts puts calls, forms, and chats in one inbox so you can find both. You still match them. If you only look at the phone call, the last conversation gets credit for a project that started online.",
      },
      {
        q: "Should handyman-style punch lists stay in this report?",
        a: "Log them so you can see the waste, and keep them out of the remodel cost figure. Those callers need a different crew and a different offer than a kitchen or addition.",
      },
      {
        q: "How long should a remodel trial last?",
        a: "Long enough to schedule real consults and to see which sources produce projects you decline. A few days of calls will not show close quality on high-ticket work.",
      },
    ],
  },
  handyman: {
    editorialGuidance: [
      {
        heading: "Book a time slot for a described task",
        body: "Handyman work is a list of small jobs: a fixture, drywall, a door, furniture assembly. The useful call names the task, the address, and a time you can actually be there. You are not qualifying a six-week bid.",
      },
      {
        heading: "Turn away work you do not do without calling it a lead",
        body: "Callers ask for plumbing repairs, electrical panels, or roof leaks that are outside a handyman scope. Tag those as declined. If they count as conversions, ads for 'handyman near me' look better than the calendar.",
      },
      {
        heading: "Keep the setup light enough that you will use it",
        body: "Many handyman businesses are the owner and a phone. A tool that needs a weekly analytics meeting will not be maintained. Prefer a setup you can tag between jobs. Missed calls matter more than multi-touch models, because a missed call is a missed slot that day.",
      },
      {
        heading: "Watch repeat customers separately from new ads",
        body: "Past customers calling with the next small job are valuable and are not proof that ads work. Give them your direct number, or tag them as existing, so new-customer campaigns are judged on new addresses.",
      },
    ],
    whyThesePicks: [
      {
        heading: "PhoneWagon",
        body: "PhoneWagon is the right weight for a handyman business that needs a simple read on which ads create booked visits, from about $45/mo, without a reporting stack. It fits while you still answer the phone yourself. Confirm you can see missed calls, because those are lost jobs the same day.",
      },
      {
        heading: "CallRail",
        body: "CallRail is the upgrade, at $55/mo ($50 annual), when you add more than one campaign and want dynamic numbers and keyword context. Use it once the extra detail changes which ads you keep. It is more system than a one-person crew needs on day one.",
      },
      {
        heading: "WhatConverts",
        body: "WhatConverts, from about $30/mo, matters when small jobs also start as a web form or chat before the call. One inbox prevents that person from counting as two leads. Skip it if nearly every job is a phone call straight to the owner.",
      },
    ],
    faqItems: [
      {
        q: "What should a handyman count as a successful call?",
        a: "A new address, a task you actually perform, and a time booked on the calendar. Price questions with no address, and trades you do not offer, should not raise your ad budget.",
      },
      {
        q: "Is a heavier analytics platform worth it?",
        a: "Not until missed calls and booked slots by source are already clear. Multi-touch reporting does not help an owner who needs to know which ad filled tomorrow.",
      },
      {
        q: "How should repeat customers be handled?",
        a: "Tag them as existing or let them call a direct number. They are real work, and they are a bad measure of whether a new ad is paying for itself.",
      },
      {
        q: "What should a short trial prove?",
        a: "That you can tell which source booked a slot, which calls you declined, and which calls you missed. If the log is too much work between jobs, the tool is the wrong weight.",
      },
    ],
  },
  "property-management": {
    editorialGuidance: [
      {
        heading: "Separate leasing calls from maintenance emergencies",
        body: "A tour request and a midnight leak are different teams, different response times, and different definitions of success. Tag leasing, resident maintenance, owner or investor, and vendor. A portfolio that blends them will think ads are working because the maintenance line is busy.",
      },
      {
        heading: "Record the property, not only the campaign",
        body: "Calls have to point at a community or address. A lead for a building you cannot tour, or a maintenance issue at a property you do not manage, is not a win for the listing campaign. Property-level tags matter more than a single company total.",
      },
      {
        heading: "Do not let owner updates look like new leases",
        body: "Owners calling about statements, vendors calling about access, and residents calling about an open work order will swamp a tracked marketing number. Give each of those groups a direct line.",
      },
      {
        heading: "Judge leasing by tours and applications, and maintenance by response",
        body: "A leasing source is working when tours or applications are booked. A maintenance line is working when urgent issues are dispatched and after-hours coverage is answered. Those are not one ROI number.",
      },
    ],
    whyThesePicks: [
      {
        heading: "CallTrackingMetrics",
        body: "CallTrackingMetrics fits when you compare several communities and campaigns and need multi-touch reporting, from about $120/mo. You still tag each call with the property and with leasing versus maintenance. The report does not know the building unless your team records it. A manager with one building can overbuy it.",
      },
      {
        heading: "Invoca",
        body: "Invoca is enterprise conversation intelligence with quote-based pricing. It fits a large management company that will actually review calls for leasing quality or after-hours service. It is a weak fit for a small portfolio that only needs to know which listing produced a tour. It stays in the recommendation order already published for this page.",
      },
      {
        heading: "CallRail",
        body: "CallRail, at $55/mo ($50 annual), is the practical choice for leasing campaigns that need dynamic numbers and keyword context per community. Use separate tags for tour requests and resident issues so the vacancy ads are not credited for maintenance volume.",
      },
    ],
    faqItems: [
      {
        q: "Which property-management calls belong in the marketing report?",
        a: "New leasing inquiries that can become a tour or an application, tagged to a property you actually lease. Resident emergencies, owner accounting calls, and vendors belong on other lines.",
      },
      {
        q: "How should after-hours maintenance be tracked?",
        a: "Keep it on its own number and judge it by whether the urgent issue was answered and dispatched. Do not add those calls to the cost-per-lease figure.",
      },
      {
        q: "Does every management company need conversation intelligence?",
        a: "No. Invoca is for larger programs that will use call review and can accept quote-based pricing. CallRail covers community-level leasing attribution for a smaller portfolio.",
      },
      {
        q: "What should a trial show?",
        a: "That a leasing call names the property and whether a tour was booked, and that a maintenance call did not land in that same report. If property is missing, the dashboard cannot be used to shift spend.",
      },
    ],
  },
  "pest-control": {
    editorialGuidance: [
      {
        heading: "Separate a one-time infestation from a recurring plan",
        body: "A caller who saw activity today and a caller pricing a quarterly plan are both legitimate, and they are not equal. One-time work is won on speed and a clear description of what they found. Recurring revenue depends on whether they accept a schedule. Tag one-time, recurring, and commercial accounts separately.",
      },
      {
        heading: "Capture what they saw and whether you can get inside",
        body: "Pest calls fail when the log only says 'pest.' Note the pest or the area, whether interior access is available, and whether a visit was booked. Commercial accounts should name the business, not get mixed into residential cost-per-lead.",
      },
      {
        heading: "Score the inspection and the treatment decision",
        body: "A useful pest call names what the customer found, whether someone can let you inside, and whether they booked a one-time treatment or a recurring plan. Count inspections that happen and plans that are accepted. A call with no access and no described problem is not a sold visit.",
      },
      {
        heading: "Watch canceled inspections",
        body: "Interior treatments get rescheduled when nobody is home. A source with many booked calls and many same-day cancels is weaker than the first report suggests. Count visits that still happened.",
      },
    ],
    whyThesePicks: [
      {
        heading: "CallRail",
        body: "CallRail fits pest-control companies buying local ads that need dynamic numbers and keyword context for one-time versus recurring offers. Starting price is $55/mo ($50 annual). Tag commercial accounts on their own so a restaurant contract does not disappear into residential call counts.",
      },
      {
        heading: "WhatConverts",
        body: "WhatConverts, from about $30/mo, fits when people submit a form describing what they saw and then call to schedule the inspection. Calls, forms, and chats land in one inbox. Match the form to the call, and write the pest and whether they want a one-time visit or a plan.",
      },
      {
        heading: "PhoneWagon",
        body: "PhoneWagon is the lighter start, from about $45/mo, for a small pest route that needs to see which ads book inspections without a large reporting setup. Move on when you are running separate one-time and plan campaigns and need cleaner keyword context.",
      },
    ],
    faqItems: [
      {
        q: "What should a pest-control company measure?",
        a: "Booked inspections that still happen, split by one-time treatment, recurring plan, and commercial account. Call counts alone favor whichever offer is easiest to inquire about.",
      },
      {
        q: "What should we ask before a pest call counts?",
        a: "What they saw, whether someone can let you inside, and whether they want a one-time visit or a recurring plan. An address you do not serve, or a visit canceled when you arrive, is not a sold plan.",
      },
      {
        q: "What makes a pest lead weak?",
        a: "No access to the property, no description of the problem, an address you do not serve, or a cancel when the technician arrives. Keep those visible by source.",
      },
      {
        q: "Which tool is enough to start?",
        a: "PhoneWagon or CallRail is enough to tie ads to booked inspections. WhatConverts is the one to add when forms are a real share of new accounts. A heavier suite is unnecessary until plan revenue is being defended across many campaigns.",
      },
    ],
  },
  "pool-service": {
    editorialGuidance: [
      {
        heading: "Split weekly service from openings, repairs, and remodels",
        body: "A weekly cleaning route, a green-pool rescue, a pump or leak repair, and a remodel are four different jobs. Route leads are about day of week and chemical service. Repair leads are about equipment and access. Remodel leads need an estimate, not a spot on Tuesday's route. Tag them apart.",
      },
      {
        heading: "Judge route leads by whether they fit the loop",
        body: "A cheap weekly-service call on the wrong side of town is not a win. Record the neighborhood and whether you added a recurring stop. Compare that with one-time openings and equipment repairs, which do not depend on route density.",
      },
      {
        heading: "Read the opening rush separately from mid-season",
        body: "Pool phones spike at opening and closing. A trial that sits only in that rush will overstate demand for weekly service and hide whether repair ads work in a normal month. Look at both periods before you move budget.",
      },
      {
        heading: "Ask about the pool, the equipment, and the service day",
        body: "Write down which pool, whether they want weekly service, an opening or closing, a repair, or a remodel, and which day you can add them. A weekly stop, a pump repair, and a remodel estimate are separate results. Do not score a cleaning signup as if it were an equipment job.",
      },
    ],
    whyThesePicks: [
      {
        heading: "WhatConverts",
        body: "WhatConverts fits pool companies that collect a form for weekly service or a remodel and then take a call about schedule or equipment. Calls, forms, and chats land in one inbox, from about $30/mo. During opening season, match the form to the call before the same pool is counted twice.",
      },
      {
        heading: "CallRail",
        body: "CallRail, at $55/mo ($50 annual), fits when search ads for weekly service, green pools, and repairs need dynamic numbers and keyword context. Tag route-fit service separately from repair and remodel so the opening promotion does not get credit for equipment jobs.",
      },
      {
        heading: "Nimbata",
        body: "Nimbata is the privacy-forward option, from about $29/mo, for baseline call analytics when you want a privacy-forward setup to describe to residential customers. It does not answer their question for you. It is not the tool for defending several markets of repair and remodel ads every week.",
      },
    ],
    faqItems: [
      {
        q: "What are the main pool calls to tag?",
        a: "Weekly service, opening or closing, equipment or leak repair, and remodel or new build. A booked recurring stop is a different result from a booked repair or a remodel estimate.",
      },
      {
        q: "Why can opening season mislead the ad budget?",
        a: "Almost everyone calls at once about startups and closings. A channel can look strong for three weeks and then produce little weekly-service or repair work. Compare a rush week with a normal service week.",
      },
      {
        q: "What should we ask on a weekly pool-service call?",
        a: "Which pool, what they want done, and whether that address fits a day you already run. A booked weekly stop is not the same result as a repair visit or a remodel estimate.",
      },
      {
        q: "When should we move past the simple tools?",
        a: "Nimbata or CallRail is enough while you need source and booked stop or repair. Add WhatConverts when forms are part of signups. A multi-touch platform waits until repair and remodel campaigns are large enough to argue over.",
      },
    ],
  },
  "junk-removal": {
    editorialGuidance: [
      {
        heading: "Book a haul, and write down the load",
        body: "Junk removal is won on a near-term appointment: what has to go, how much of it, stairs or carry distance, and whether you can reach it with the truck. The result is a slot today or tomorrow, not a bid that sits for a month. Tag mattresses and household cleanouts apart from construction debris if those jobs use different pricing.",
      },
      {
        heading: "Price shoppers are normal and should be visible",
        body: "Callers compare truckload prices. A call with no address and no description of the pile is not a booked haul. Keep those calls in the source report so you can see which ads attract shoppers, and do not let them raise bids by themselves.",
      },
      {
        heading: "Turn away material you will not take",
        body: "Hazardous waste, items you do not haul, and addresses outside the service area will burn a tracked campaign if they count as leads. Mark them declined. A source full of jobs you reject is not an efficient source.",
      },
      {
        heading: "Score the load and the appointment window",
        body: "Write down what has to go, how large it is, how far it must be carried, and whether you can haul it today or tomorrow. A booked junk job is that near-term slot. Do not wait weeks for it to close, and do not require a full household inventory before you count it.",
      },
    ],
    whyThesePicks: [
      {
        heading: "CallRail",
        body: "CallRail fits junk-removal companies buying local ads that need dynamic numbers and keyword context to see which searches become booked hauls. Starting price is $55/mo ($50 annual). Tag declined materials and out-of-area calls so a busy storm-debris week is not mistaken for a permanently better channel.",
      },
      {
        heading: "WhatConverts",
        body: "WhatConverts, from about $30/mo, fits when customers upload photos of the pile and then call for a price and a window. Calls, forms, and chats land in one inbox. Match the photo to the call before you count two leads. The photo also makes the load easier to qualify.",
      },
      {
        heading: "PhoneWagon",
        body: "PhoneWagon is the simple option, from about $45/mo, for a one- or two-truck operation that needs to know which ads book hauls without a heavy setup. It is enough until forms and several campaigns need a shared queue.",
      },
    ],
    faqItems: [
      {
        q: "What should a junk-removal company count as a result?",
        a: "A haul on the schedule with an address, a described load, and access you can actually do. A price question with none of those is a call, not a job.",
      },
      {
        q: "What has to be true before a junk call is a job?",
        a: "An address, a described load, access you can handle, and a window today or tomorrow. A price question with none of those is still only a call.",
      },
      {
        q: "Which calls should we exclude from ad decisions?",
        a: "Out-of-area addresses, materials you do not take, and people who will not describe the load. Log them by source so you can see the pattern without paying for more of it.",
      },
      {
        q: "What should a trial include?",
        a: "Enough booked hauls to see which sources describe real loads, plus the calls you decline. Check a busy day so number swaps still work when more than one person is answering.",
      },
    ],
  },
  moving: {
    editorialGuidance: [
      {
        heading: "A quote is not a booked move",
        body: "Moving calls are inventory, dates, stairs, packing, and local versus long-distance. Many people collect three prices. The result that matters is a booked move on a date you can run, not the fact that someone asked for a number. Tag local and long-distance separately. They do not have the same margin or the same scheduling problem.",
      },
      {
        heading: "Expect the decision to lag the call",
        body: "A caller may book days or weeks later, especially outside peak season. Judging moving ads on same-day bookings will punish sources that produce real jobs with a longer decision. Keep the quote attached to the eventual book or loss.",
      },
      {
        heading: "Peak season will distort a short trial",
        body: "Summer and month-end fill the phone. Compare a peak week with a slower week before you decide a channel is permanently strong. Storage-only questions and people outside the lanes you run should be tagged so they do not look like booked moves.",
      },
      {
        heading: "Score the inventory, the date, and the distance",
        body: "A booked move names what is moving, when it goes, and whether it is local or long-distance. That decision often comes after the first quote. Do not treat a same-day pickup with no inventory as a booked move you can staff.",
      },
    ],
    whyThesePicks: [
      {
        heading: "WhatConverts",
        body: "WhatConverts fits movers because quotes often start as a form with dates and inventory and continue on the phone. Calls, forms, and chats land in one inbox, from about $30/mo. Keep the form and the later call on the same quote note so the booking is tied to the original inquiry, not only to the last phone call.",
      },
      {
        heading: "CallTrackingMetrics",
        body: "CallTrackingMetrics is for moving companies comparing several markets or campaign types and needing multi-touch reporting against booked moves, not quote counts. It starts around $120/mo. Use it when local and long-distance, or several cities, are arguing over the same budget.",
      },
      {
        heading: "CallRail",
        body: "CallRail, at $55/mo ($50 annual), is the straightforward dynamic-number and keyword layer when you need to see which searches create quote calls. Pair it with a booked-versus-quoted tag. It is enough until the path from first click to booked date is too tangled for a first-touch report.",
      },
    ],
    faqItems: [
      {
        q: "What should a moving company track on each call?",
        a: "Local or long-distance, requested dates, a basic inventory or home size, and whether the move was booked, lost, or still a quote. A quote alone is not the result.",
      },
      {
        q: "Why is a one-week trial risky in summer?",
        a: "Peak weeks make almost every source look busy. Look at booked moves, not just quotes, and compare that week with a slower one before you shift the budget.",
      },
      {
        q: "How should storage-only or out-of-area calls be handled?",
        a: "Tag them and leave them out of the booked-move cost. They explain wasted calls without pretending those ads sell moves you can run.",
      },
      {
        q: "Which tool fits a form-then-phone quote?",
        a: "WhatConverts, because the form and the call sit in one inbox while the customer decides. You still mark them as the same quote. CallRail answers the keyword question. CallTrackingMetrics is the step up when several markets need a multi-touch view of booked jobs.",
      },
    ],
  },
};
