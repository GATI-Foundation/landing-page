/* ============================================================================
   TOOLS REGISTRY
   The one place to add, remove or re-point a tool on the hub. Each entry
   becomes a row in the "Tools" section, a step in the pathway strip and a
   link in the footer. Order here is the order on the page.

   docs: link to the tool's page on the documentation site
   (gati-dashboard-docs.vercel.app). Shown as a Documentation link on the row.

   status:
     "live"      updated on a schedule (news tracker)
     "snapshot"  dated extract
     "official"  compiled from official and published sources
     "beta"      public but still being tested (versions only)
     "experimental" a version being tried out next to the main tool (versions only)
     "soon"      placeholder for a tool still in development. Leave url empty:
                 the row shows "Coming soon" and nothing links out. When the
                 tool goes live, add its url and change the status.
   ============================================================================ */
window.GATI_TOOLS = [
  {
    id: "demand",
    lens: "Demand",
    question: "Where are employers hiring?",
    title: "Labour Demand Dashboard",
    url: "https://beta-job-demand-version.vercel.app/",          /* main dashboard: BA data (repo GATI-Foundation/beta-job-demand-version). Its home page lists countries, so new countries appear there */
    docs: "https://gati-dashboard-docs.vercel.app/ba/",
    icon: "bars",
    summary: "Where employers in destination countries are hiring, by sector, occupation, region and type of employer, with the skills, language levels and visa support named in the postings. For Germany the dashboard reads every vacancy open on the Federal Employment Agency's job board in healthcare, hospitality, construction and logistics, and checks it against the agency's official vacancy, shortage and approval statistics. Further countries will be added to the same dashboard.",
    facts: [
      ["Coverage", "Germany, by sector and state"],
      ["Source", "Bundesagentur f\u00fcr Arbeit (BA) Jobb\u00f6rse"],
      ["Collected", "22 December 2026"]
    ],
    status: "snapshot",
    /* Other versions of this tool, shown as sub-rows under the main dashboard.
       status takes the tool values plus "beta" and "experimental".
       docs is optional and adds a Documentation link to the row. */
    versionsLabel: "Other versions",
    versions: [
      {
        name: "StepStone version",
        note: "Job postings from StepStone Germany published 6 May to 18 June 2026, for the same four sectors, with employers also classified to ISIC Rev.4 industries. Kept so the two sources can be compared.",
        url: "https://job-demand-dashboard.vercel.app/",
        docs: "https://gati-dashboard-docs.vercel.app/overview/pipeline-overview/",
        status: "snapshot"
      },
      {
        name: "StepStone version 2",
        note: "A reworked StepStone dashboard under review. The same postings, counted only within each sector's own occupations and published as totals without employer names or links, with data notes on every page.",
        url: "https://job-demand-version-v2.vercel.app/germany.html",   /* repo GATI-Foundation/job-demand-version-v2 */
        docs: "https://gati-dashboard-docs.vercel.app/pipeline/version-2/",
        status: "experimental"
      }
    ]
  },
  {
    id: "supply",
    lens: "Supply",
    question: "Who is ready to go from India?",
    title: "Labour Supply Dashboard",
    url: "",                                          /* PLACEHOLDER: add the live URL at launch */
    icon: "people",
    summary: "Candidates and trained workers available for jobs abroad, starting with Assam. Brings together data now held across separate state systems, so gaps in supply and readiness are visible to state governments.",
    facts: [
      ["Coverage", "Assam first, more states to follow"],
      ["Source", "State government and skilling systems"],
      ["Launch", "To be announced"]
    ],
    status: "soon"
  },
  {
    id: "mobility",
    lens: "Mobility",
    question: "Where does Indian talent already work?",
    title: "Indian Global Mobility Dashboard",
    url: "https://population-velocity-dashboard.vercel.app/",
    docs: "https://gati-dashboard-docs.vercel.app/tools/mobility/",
    icon: "globe",
    summary: "Indians living and working abroad across 10 destination countries. Population, employment and the nursing workforce, shown as stocks and annual flows and benchmarked against all foreign nationals.",
    facts: [
      ["Coverage", "10 destination countries"],
      ["Source", "National statistics offices, OECD, Eurostat"],
      ["Measures", "Stocks and annual flows"]
    ],
    status: "official"
  },
  {
    id: "readiness",
    lens: "Readiness",
    question: "Where can candidates train in India?",
    title: "Language & Health Infrastructure Map",
    url: "https://gati-health-lang-infra-maps.vercel.app/",
    docs: "https://gati-dashboard-docs.vercel.app/tools/infrastructure-map/",
    /* the same map is also deployed at https://infrastructure-maps-dashboard.vercel.app/ */
    icon: "pin",
    summary: "German language institutes, skilling centres, hospitals, and medical and nursing colleges, mapped at true coordinates across 15 hotspot cities and all of India.",
    facts: [
      ["Coverage", "India, 15 hotspot cities"],
      ["Source", "Goethe-Institut, telc, NSDC, NABH, NMC, INC"],
      ["Method", "Raw counts, no derived scores"]
    ],
    status: "official"
  },
  {
    id: "signals",
    lens: "Signals",
    question: "What changed in mobility policy?",
    title: "Global Skills Mobility News Tracker",
    url: "https://gsm-news-tracker.vercel.app/",
    docs: "https://gati-dashboard-docs.vercel.app/tools/news-tracker/",
    icon: "news",
    summary: "Daily mobility and migration news, each item tagged positive, neutral or negative for India's labour-mobility goals. Trend views run from 7 days to a full year.",
    facts: [
      ["Coverage", "Global news"],
      ["Source", "GATI Daily Mobility & Migration Briefing"],
      ["Format", "Daily briefings, tagged by impact"]
    ],
    status: "live"
  }
];
