import type { Service } from "./services";

export type ProjectCategory = Service["id"];

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Short line under the title on the card. */
  tagline: string;
  summary: string;
  timeline?: string;
  tools: string[];
  problem: string;
  solution: string;
  /** Headline figures from the case study (shown in the project view). */
  stats?: { value: string; label: string }[];
  /** Card + modal media. The card uses the first available of gallery, image, video, doc. */
  videoSrc?: string;
  imageSrc?: { src: string; width: number; height: number; alt: string };
  gallery?: { src: string; width: number; height: number; caption: string }[];
  docSrc?: { src: string; title: string };
};

const shot = (dir: string, page: string, height: number, caption: string) => ({
  src: `/case-studies/${dir}/${page}.webp`,
  width: 1600,
  height,
  caption,
});

export const categoryLabels: Record<ProjectCategory, string> = {
  agents: "AI Agent",
  automation: "Automation",
  webapp: "Web App",
};

// Order here = order on the page. Add new projects at the top.
export const projects: Project[] = [
  {
    slug: "valrtino-ai-multi-agent-system",
    title: "VALRTINO: 14 AI Agents Running a Shopify Store",
    category: "agents",
    tagline: "An AI team, with the owner in charge",
    summary:
      "A private web app where fourteen named AI agents research products, score them, prepare Shopify drafts and ad creatives, track sales and net profit and handle customers, with nothing published, spent or changed without the owner's approval.",
    timeline: "8 milestones",
    tools: ["Next.js", "PostgreSQL", "n8n", "Claude API", "Shopify", "Meta & TikTok Ads", "Docker", "Hetzner"],
    problem:
      "Give AI real work to do without giving it real power. Every agent had to be useful on its own, yet unable to publish, spend money or change anything until the owner said yes.",
    solution:
      "A dashboard and backend where each agent has its own API key and can only propose actions. Approvals, a global STOP button, spending limits and an uneditable activity log keep the owner in control.",
    stats: [
      { value: "14", label: "AI agents, each with one job" },
      { value: "8", label: "milestones, each tested before the next" },
      { value: "100%", label: "client-owned code, server and accounts" },
    ],
    gallery: [
      shot("valrtino", "p06", 814, "Overview: what needs the owner today"),
      shot("valrtino", "p07", 762, "Approvals: every proposed action waits here"),
      shot("valrtino", "p08", 816, "Products, with honest scores"),
      shot("valrtino", "p09", 814, "AI management center: start, pause or stop each agent"),
      shot("valrtino", "p10", 815, "Sales and profit, labelled confirmed or estimated"),
    ],
    docSrc: { src: "/case-studies/pdf/valrtino-case-study.pdf", title: "VALRTINO: full case study" },
  },
  {
    slug: "highstreet-ai-social-media-saas",
    title: "HighStreet: AI Social Media SaaS",
    category: "webapp",
    tagline: "Planned, published and measured in one place",
    summary:
      "An AI-powered SaaS platform that takes social media from idea to published post to performance report: AI content generation, a content calendar, scheduling and publishing, analytics and an admin panel.",
    tools: ["Full-stack SaaS", "AI content generation", "Scheduling & publishing", "Analytics", "Authentication", "Admin panel"],
    problem:
      "Social media only works when it's consistent, and consistency is hard to keep up across scattered tools for writing, planning, posting and tracking.",
    solution:
      "One platform covering the whole workflow, built end to end. Nothing publishes without approval, one click halts all publishing, and analytics never show a pending figure as zero.",
    stats: [
      { value: "5", label: "channels managed from one content plan" },
      { value: "4", label: "core modules" },
      { value: "1", label: "platform, planned and built end to end" },
    ],
    gallery: [
      shot("highstreet", "p03", 1604, "Dashboard: everything that needs a decision"),
      shot("highstreet", "p04", 1214, "Content plan: a month planned and approved in a few clicks"),
      shot("highstreet", "p05", 1335, "Market insight: learning from the market without copying"),
      shot("highstreet", "p06", 1450, "Performance: analytics users can trust"),
    ],
    docSrc: { src: "/case-studies/pdf/highstreet-case-study.pdf", title: "HighStreet: full case study" },
  },
  {
    slug: "bail-bonz-gateway-saas",
    title: "Bail Bonz Gateway: Multi-Agency SaaS",
    category: "webapp",
    tagline: "One secure platform for the whole agency",
    summary:
      "A multi-agency SaaS platform that replaces paper files, spreadsheets and manual follow-up with one system: agency dashboards, role-based permissions, a defendant mobile app with geolocation check-ins, payments, messaging and an admin back office.",
    tools: ["Full-stack SaaS", "Role-based access", "Mobile app", "Geolocation check-ins", "Payments & billing", "Audit logs"],
    problem:
      "Bail bond agencies run on highly sensitive records, tight court deadlines and constant follow-up, across several roles, payments and communications, all under strict privacy rules.",
    solution:
      "An end-to-end platform with agency-level data isolation, a full audit log, payments handled by the provider and access limited by role, down to the counts on the dashboard.",
    stats: [
      { value: "3", label: "user groups: agencies, defendants, admins" },
      { value: "5", label: "core modules" },
      { value: "1", label: "platform, planned and built end to end" },
    ],
    gallery: [
      shot("bail-bonz", "p03", 1047, "Dashboard: one daily view of everything"),
      shot("bail-bonz", "p04", 922, "Bond management: every bond and balance in one list"),
      shot("bail-bonz", "p05", 922, "Payments: instalments that reconcile cleanly"),
      shot("bail-bonz", "p06", 922, "Reporting: five reports with CSV export"),
      shot("bail-bonz", "p07", 922, "Subscription and self-serve billing"),
    ],
    docSrc: { src: "/case-studies/pdf/bail-bonz-gateway-case-study.pdf", title: "Bail Bonz Gateway: full case study" },
  },
  {
    slug: "ai-quoting-estimating-agent",
    title: "AI Quoting & Estimating Agent for Contractors",
    category: "agents",
    tagline: "From site photos in Discord to a quote in Jobber",
    summary:
      "An AI quoting tool and full estimating system for a multi-trade home services business. Contractors describe the job and send site photos to a GPT-powered chatbot on Discord; the system prices it, creates the quote in Jobber, files the photos and follows up automatically.",
    tools: ["n8n", "OpenAI", "Jobber GraphQL", "Google Workspace", "Google Drive", "Gmail", "Discord"],
    problem:
      "Quoting across several trades meant gathering job details and photos by hand, looking up prices, typing quotes into Jobber and remembering to follow up, all while contractors are out on site.",
    solution:
      "A Discord chatbot collects the job details and photos. The system organizes them, prices the work with a 4-tier pricing engine connected to the client's Master Pricing Database, creates the quote in Jobber, saves the photos to Google Drive and sends automatic follow-up emails.",
    stats: [
      { value: "14+", label: "workflows running live" },
      { value: "4-tier", label: "pricing engine on the client's Master Pricing Database" },
      { value: "1 chat", label: "from site photos to a Jobber quote" },
    ],
    gallery: [
      {
        src: "/automation/contractor-quoting/cover.webp",
        width: 1000,
        height: 750,
        caption: "Discord chat agent, pricing engine and Jobber quote workflows",
      },
      {
        src: "/automation/contractor-quoting/discord-chat-agent.webp",
        width: 1025,
        height: 266,
        caption: "Discord webhook → OpenAI assistant → reply in Discord, or send to the pricing engine",
      },
      {
        src: "/automation/contractor-quoting/pricing-engine.webp",
        width: 1036,
        height: 229,
        caption: "Pricing engine: Master Pricing Database first, OpenAI pricing as a fallback",
      },
      {
        src: "/automation/contractor-quoting/jobber-quote.webp",
        width: 1039,
        height: 386,
        caption: "Jobber: client lookup, client, property and quote mutations, with dead-letter error handling",
      },
      {
        src: "/automation/contractor-quoting/gmail-attachment-parser.webp",
        width: 1042,
        height: 364,
        caption: "Gmail attachments parsed, classified with OpenAI and mapped to the Master Pricing Database",
      },
      {
        src: "/automation/contractor-quoting/drive-job-folders.webp",
        width: 1043,
        height: 392,
        caption: "Google Drive job folders created automatically when Jobber creates a job",
      },
    ],
  },
  {
    slug: "rag-ecommerce-chatbot",
    title: "RAG-Based AI Chatbot for E-commerce",
    category: "agents",
    tagline: "Customer answers grounded in the company's own knowledge",
    summary:
      "An AI customer-support chatbot for an e-commerce business that answers by email using the company's knowledge base, covering products, pricing, refunds and returns, shipping and logistics, instead of generic AI responses.",
    tools: ["n8n", "OpenAI", "OpenAI embeddings", "Supabase vector store", "Gmail", "Google Drive"],
    problem:
      "Support teams answer the same questions about products, prices, returns and shipping all day, and a generic AI chatbot doesn't know the company's real policies.",
    solution:
      "Company documents are loaded from Google Drive, embedded with OpenAI and stored in a Supabase vector store. When a customer emails, an AI agent with memory searches that knowledge base and replies with a fast, relevant answer grounded in the company's own information.",
    imageSrc: {
      src: "/automation/rag-ecommerce-chatbot.webp",
      width: 985,
      height: 739,
      alt: "n8n workflow: Gmail trigger, AI agent with Supabase vector store tool, and a document ingestion flow with OpenAI embeddings",
    },
  },
  {
    slug: "telegram-multi-tool-ai-agent",
    title: "Telegram Multi-Tool AI Agent",
    category: "agents",
    tagline: "One chat that emails, schedules and researches",
    summary:
      "A production-style AI agent in Telegram. It takes text or voice messages, then uses specialist sub-agents for email, calendar and research, plus a contact database, before replying in the chat.",
    tools: ["n8n", "Telegram", "Google Gemini", "Google Sheets", "Gmail", "Google Calendar", "Wikipedia", "Hacker News"],
    problem:
      "A single LLM prompt can answer questions, but it can't actually look up a contact, send an email or book a meeting. Real work needs an agent that can use tools.",
    solution:
      "A Telegram trigger routes voice and text: voice notes are downloaded and transcribed first. A Gemini-powered AI agent with memory then calls the right tool (contact database, email agent, calendar agent or research agent) and replies in Telegram.",
    gallery: [
      {
        src: "/automation/telegram-agent/main.webp",
        width: 960,
        height: 720,
        caption: "Main agent: voice/text routing, transcription, Gemini agent with memory and four tools",
      },
      {
        src: "/automation/telegram-agent/email-agent.webp",
        width: 740,
        height: 328,
        caption: "Email agent: sends emails and reads messages in Gmail",
      },
      {
        src: "/automation/telegram-agent/calendar-agent.webp",
        width: 935,
        height: 321,
        caption: "Calendar agent: creates events, invites attendees and checks the schedule",
      },
      {
        src: "/automation/telegram-agent/research-agent.webp",
        width: 740,
        height: 333,
        caption: "Research agent: looks things up on Wikipedia and Hacker News",
      },
    ],
  },
  {
    slug: "copart-ebay-vehicle-deal-finder",
    title: "Automated Copart & eBay Vehicle Deal Finder",
    category: "automation",
    tagline: "Auction cars priced against the market, automatically",
    summary:
      "An n8n workflow for car flippers and dealers that cross-references live Copart auction listings against active eBay market comps, then calculates acquisition cost, market value and profit margin for every vehicle.",
    tools: ["n8n", "JavaScript (ES6+)", "Copart API", "eBay Browse API", "JSON data pipelines", "Google Sheets", "Telegram"],
    problem:
      "Finding profitable auction cars means researching market prices one listing at a time, and the numbers from different sources rarely line up.",
    solution:
      "The workflow extracts Copart specs, VIN, mileage, auction prices and repair estimates, pulls eBay comps to average the market value, and scores each deal into tiers (Excellent at 60% of market value or less, Good at 70% or less). Results come out in one JSON schema, saved to Google Sheets and sent as deal alerts in Telegram.",
    gallery: [
      {
        src: "/automation/car-deal-finder/cover.webp",
        width: 1200,
        height: 900,
        caption: "Workflow: Copart pages loop, eBay comps loop, deal scoring and delivery",
      },
      {
        src: "/automation/car-deal-finder/workflow-and-alerts.webp",
        width: 1741,
        height: 770,
        caption: "The workflow next to the deal alerts it sends to Telegram",
      },
    ],
  },
  {
    slug: "lead-scoring-sales-prioritization",
    title: "Automated Lead Scoring & Sales Prioritization",
    category: "automation",
    tagline: "The hottest leads rise to the top automatically",
    summary:
      "A Make.com automation that gives every lead a live score based on how they engage, so sales teams handling high lead volumes always know who to call first.",
    tools: ["Make.com", "Webhooks", "Google Sheets", "HubSpot CRM", "Email validation"],
    problem:
      "With a high volume of leads, the sales team couldn't tell which prospects were most interested, so valuable opportunities were missed or followed up too late.",
    solution:
      "Landing-page form submissions and follow-up actions (catalog downloads, email clicks and WhatsApp responses) arrive through a webhook. Each interaction updates the lead's score in Google Sheets and syncs it to HubSpot, so the team can instantly see and prioritize the most valuable prospects. The client reported time saved, better sales conversations and higher conversion rates.",
    imageSrc: {
      src: "/automation/lead-scoring-make.webp",
      width: 1400,
      height: 1050,
      alt: "Make.com scenario: webhook, routers, Google Sheets lead scoring updates and HubSpot contact and deal creation",
    },
  },
  {
    slug: "social-media-content-automation",
    title: "AI-Powered Social Media Content Automation",
    category: "automation",
    tagline: "One brief in, platform-ready posts out",
    summary:
      "A Make.com distribution engine that takes one content brief and turns it into posts written for each platform, then publishes them automatically.",
    tools: ["Make.com", "Google Drive", "Google Gemini", "Dropbox", "LinkedIn", "Facebook Pages", "Instagram for Business"],
    problem:
      "Sharing the same update everywhere means rewriting it for each platform's audience and format, then uploading the media and posting by hand, every single time.",
    solution:
      "The scenario watches a Google Drive folder for new briefs. Google Gemini rewrites each brief for LinkedIn, Facebook and Instagram, Dropbox handles the file uploads and share links, and each post is published automatically.",
    stats: [
      { value: "1", label: "brief per run" },
      { value: "3", label: "platforms: LinkedIn, Facebook and Instagram" },
      { value: "15 min", label: "checks for new briefs every 15 minutes" },
    ],
    imageSrc: {
      src: "/automation/social-media-make.webp",
      width: 1301,
      height: 976,
      alt: "Make.com scenario: Google Drive watch, Gemini rewrites per platform, Dropbox uploads, and posting to Instagram, LinkedIn and Facebook",
    },
  },
  {
    slug: "real-time-signal-tracker",
    title: "Automated Real-Time Data & Signal Tracker",
    category: "automation",
    tagline: "New trading signals detected and broadcast instantly",
    summary:
      "A real-time monitoring system in n8n that polls internal API endpoints for crypto and stock trading signals, checks each one against historic logs in Google Sheets and broadcasts newly detected signals via Telegram.",
    tools: ["n8n", "REST APIs", "JavaScript", "Google Sheets API", "Telegram Bot API"],
    problem:
      "Tracking signals by hand is slow and error-prone: setups get missed, and the same alert can be sent twice.",
    solution:
      "HTTP requests with custom headers fetch live setups continuously. JavaScript cleans the nested JSON and compares timestamps with existing records to prevent duplicates. New signals (coin name, entry price, tier, signal score) are written to Google Sheets and sent as formatted Telegram alerts. The same design works for stock movements, e-commerce pricing or live lead capture into any CRM.",
    stats: [
      { value: "3", label: "signal feeds: High-Conviction, VIP Buy and Pro" },
      { value: "4", label: "fields logged per signal: coin, entry price, tier, score" },
      { value: "Instant", label: "Telegram alert for every new setup" },
    ],
    imageSrc: {
      src: "/automation/signal-tracker.webp",
      width: 1345,
      height: 1009,
      alt: "n8n workflow polling three signal APIs, deduplicating against Google Sheets and sending Telegram alerts",
    },
  },
  {
    slug: "job-scraper-ats-resume-tailor",
    title: "AI-Powered Job Scraper & ATS Resume Tailor",
    category: "automation",
    tagline: "New jobs found, scored and matched with a tailored resume",
    summary:
      "An n8n workflow that automates job-search prep end to end: it scrapes new openings, scores each one against a target profile and writes an ATS-optimized resume tailored to every strong match.",
    tools: ["n8n", "Apify", "LangChain", "OpenAI API", "Google Sheets", "Google Docs", "Google Drive"],
    problem:
      "Job hunting means checking several job boards, reading every description, judging the fit and rewriting the resume for each application, which takes hours.",
    solution:
      "LinkedIn and Indeed jobs are scraped with Apify and merged into one clean schema. OpenAI scores each description from 0 to 100, and anything below 80 stops early to save API costs. For each top match, the master resume is pulled from Google Docs and rewritten for that job, saved to Google Drive and logged in a Google Sheet with the date, score, reasoning and links.",
    stats: [
      { value: "2", label: "job boards scraped: LinkedIn and Indeed" },
      { value: "0–100", label: "AI match score for every job" },
      { value: "80+", label: "score needed for a tailored resume" },
    ],
    imageSrc: {
      src: "/automation/job-scraper-resume-tailor.webp",
      width: 1147,
      height: 860,
      alt: "n8n workflow: LinkedIn and Indeed scraping via Apify, AI job scoring, resume customization and logging to Google Sheets",
    },
  },
  {
    slug: "n8n-job-aggregator",
    title: "n8n Job Aggregator with API Cleanup & Normalization",
    category: "automation",
    tagline: "Many job APIs, one clean dataset",
    summary:
      "An n8n workflow that collects job listings from several public APIs, fixes inconsistent fields, puts everything into one standard format and removes duplicates.",
    tools: ["n8n", "Remotive API", "Arbeitnow API", "HTTP requests", "JavaScript (Code nodes)", "Google Sheets"],
    problem:
      "Every job API returns data differently: field names, locations, employment types and links don't match, and the same listing can show up more than once.",
    solution:
      "On a schedule, each API's raw data is fetched, flattened and stored in its own Google Sheets tab. The sources are then merged, normalized and deduplicated into one reporting sheet with consistent job titles, company names, locations, employment types and links.",
    gallery: [
      {
        src: "/automation/job-aggregator/cover.webp",
        width: 1000,
        height: 750,
        caption: "The workflow and the cleaned, unified jobs sheet it produces",
      },
      {
        src: "/automation/job-aggregator/workflow.webp",
        width: 1018,
        height: 255,
        caption: "Workflow: two APIs fetched and flattened, merged, then normalized and deduplicated",
      },
      {
        src: "/automation/job-aggregator/raw-remotive.webp",
        width: 996,
        height: 444,
        caption: "Raw data from the Remotive API, stored in its own tab",
      },
      {
        src: "/automation/job-aggregator/raw-arbeit.webp",
        width: 985,
        height: 439,
        caption: "Raw data from the Arbeitnow API, stored in its own tab",
      },
      {
        src: "/automation/job-aggregator/normalized-jobs.webp",
        width: 991,
        height: 438,
        caption: "normalized_jobs: one standard format with a dedupe key for every listing",
      },
    ],
  },
  {
    slug: "ai-email-assistant",
    title: "AI Email Assistant with Automated Replies",
    category: "automation",
    tagline: "Every email read, labelled and answered",
    summary:
      "A Gmail workflow that reads each new email, extracts the key details, classifies the enquiry, applies the right Gmail label and sends a reply written for that category.",
    tools: ["n8n", "Gmail", "AI language model", "Text classification", "Conditional routing"],
    problem:
      "Sorting the inbox by hand takes hours, customers wait too long for answers, and the same replies get written again and again.",
    solution:
      "New emails trigger the workflow. AI extracts the sender and details, a classifier sorts each one into course requests, consultation requests, payments or miscellaneous, and Gmail labels it and sends a reply tailored to that category.",
    imageSrc: {
      src: "/automation/ai-email-assistant.webp",
      width: 1600,
      height: 1200,
      alt: "n8n workflow: Gmail trigger, AI information extractor, text classifier and Gmail label-and-reply steps",
    },
  },
  {
    slug: "ai-lead-outreach-followup",
    title: "AI Lead Outreach & Follow-Up",
    category: "agents",
    tagline: "Personalized outreach that runs itself",
    summary:
      "Reads leads from a spreadsheet, works out each lead's outreach stage, writes personalized first-touch and follow-up emails, sends them through Gmail and logs every action back to Google Sheets.",
    timeline: "1–2 weeks",
    tools: ["Google Sheets", "Gmail", "AI email generation"],
    problem:
      "Prospecting eats the week: reading lead lists, deciding who gets which message, writing each email and remembering every follow-up.",
    solution:
      "The spreadsheet stays the source of truth. The agent decides the stage, drafts the message, sends it and records the result.",
    imageSrc: {
      src: "/automation/lead-outreach.png",
      width: 1366,
      height: 629,
      alt: "AI lead outreach and follow-up workflow",
    },
  },
  {
    slug: "tiktok-to-reels-automation",
    title: "TikTok-to-Reels Content Automation",
    category: "automation",
    tagline: "Submit a link, get a scheduled Reel",
    summary:
      "TikTok links sent through Telegram are downloaded, logged and scheduled as Instagram Reels, with AI-written captions and hashtags.",
    timeline: "Under 1 week",
    tools: ["Telegram", "Instagram Reels", "AI captions & hashtags"],
    problem:
      "Repurposing short-form video means doing every publishing step by hand: download, log, caption and schedule, for every single clip.",
    solution:
      "Creators drop links where they already chat. Everything downstream (download, log, caption, schedule) runs automatically.",
    videoSrc: "/automation/tiktok-reels.mp4",
  },
  {
    slug: "ai-real-estate-deal-analyzer",
    title: "AI Real Estate Deal Analyzer",
    category: "automation",
    tagline: "Every property validated and analyzed",
    summary:
      "Captures new property opportunities, validates and calculates the numbers, removes duplicates, runs an AI investment analysis and produces a report.",
    timeline: "Under 1 week",
    tools: ["Deal intake", "Validation & calculations", "AI investment analysis"],
    problem:
      "Teams juggling many opportunities lose time to manual validation, duplicate entries and inconsistent calculations.",
    solution:
      "Each deal is standardized on arrival: validate, calculate, dedupe, then a first-pass AI investment analysis and report.",
    imageSrc: {
      src: "/automation/deal-analyzer.png",
      width: 1366,
      height: 683,
      alt: "AI real estate deal analyzer workflow",
    },
  },
  {
    slug: "ai-investment-deal-screening",
    title: "AI Investment Deal Screening",
    category: "agents",
    tagline: "PASS, REVIEW or REJECT, automatically",
    summary:
      "Collects opportunities from email and web forms, extracts the key business details, scores each against investment criteria and alerts the team only about qualified deals.",
    timeline: "1–2 weeks",
    tools: ["Email & forms", "Google Sheets", "Telegram"],
    problem:
      "Every opportunity looks worth a meeting until it isn't, and teams burn hours reading deals that never fit their criteria.",
    solution:
      "Criteria are defined once. Every deal is screened against them, logged, and only qualified ones trigger a Telegram alert.",
    gallery: [
      { src: "/automation/deal-screening-cover.webp", width: 1000, height: 750, caption: "Overview" },
      { src: "/automation/deal-screening-workflow.webp", width: 1225, height: 266, caption: "Workflow: email and webhook intake, OpenAI extraction and scoring, PASS / REVIEW / REJECT routing to Telegram and Sheets" },
    ],
    docSrc: { src: "/automation/deal-screening.pdf", title: "Deal screening: workflow documentation" },
  },
  {
    slug: "ai-reddit-brand-monitoring",
    title: "AI Reddit Brand Monitoring",
    category: "agents",
    tagline: "Never miss a conversation about you",
    summary:
      "Searches Reddit for brand mentions, scores sentiment and relevance, drafts context-aware replies and sends a daily summary to Slack.",
    timeline: "Under 1 week",
    tools: ["Reddit", "AI sentiment analysis", "Slack"],
    problem:
      "Brand conversations on Reddit move fast. By the time a team notices a thread, the moment to respond has passed.",
    solution:
      "Continuous monitoring, AI scoring of every mention, replies where they count and a daily Slack digest.",
    gallery: [
      { src: "/automation/reddit-monitoring-cover.webp", width: 1000, height: 750, caption: "Overview" },
      { src: "/automation/reddit-monitoring-workflow.webp", width: 1367, height: 218, caption: "Workflow: daily brand search on Reddit, AI post analysis, helpful comments, Sheets log and a Slack summary" },
    ],
    docSrc: { src: "/automation/reddit-monitoring.pdf", title: "Brand monitoring: workflow documentation" },
  },
];
