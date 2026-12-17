export interface ProjectSectionBlock {
  heading: string;
  body: string;
  pills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  fullTitle: string;
  image: string;
  iconBg: string;
  iconType:
    | "tartan"
    | "newslettr"
    | "reeler"
    | "toasty"
    | "domaincomp"
    | "phivariate"
    | "badge";
  tags: string[];
  detailTags: string[];
  filterCategories: string[];
  highlighted?: boolean;
  category: string;
  description: string;
  longDescription: string;
  sections: [ProjectSectionBlock, ProjectSectionBlock];
  url: string;
}

export interface ProductItem {
  id: string;
  title: string;
  tag: string;
  image: string;
  secondaryImage?: string;
  iconBg: string;
  iconImage: string;
  highlighted?: boolean;
  description: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogItem {
  id: string;
  date: string;
  readTime: string;
  title: string;
  category: string;
  variant: "ux" | "seo" | "nocode";
  excerpt: string;
  image?: string;
  url: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "tartanhq",
    title: "TartanHQ",
    fullTitle: "TartanHQ - Website Development",
    image: "/assets/2aba748fb2676376.png",
    iconBg: "#152644",
    iconType: "tartan",
    tags: ["Design", "Framer Development"],
    detailTags: ["Design", "Framer Development", "On-Page SEO"],
    filterCategories: ["Design", "No-code Development", "SEO"],
    category: "Framer Development",
    description:
      "Unified APIs and agents landing experience crafted with crisp visual hierarchy and high-speed Framer development.",
    longDescription:
      "TartanHQ is a sophisticated orchestration platform that bridges the gap between fragmented data and intelligent automation. By leveraging Unified APIs, they provide businesses with real-time access to payroll, work, and financial data through a single integration.",
    sections: [
      {
        heading: "TartanHQ - Website Development",
        body: "TartanHQ is a sophisticated orchestration platform that bridges the gap between fragmented data and intelligent automation. By leveraging Unified APIs, they provide businesses with real-time access to payroll, work, and financial data through a single integration.",
        pills: ["Design", "Framer Development", "On-Page SEO"],
      },
      {
        heading: "TartanHQ - Architecture & Growth",
        body: "We designed an enterprise-ready visual identity and interactive Framer experience explaining complex API workflows clearly, paired with technical on-page SEO and responsive performance tuning to convert B2B decision-makers.",
        pills: ["UI/UX Design", "Interactive Diagrams", "Technical SEO", "Responsive Build"],
      },
    ],
    url: "https://tartanhq.com",
  },
  {
    id: "newslettr",
    title: "Newslettr",
    fullTitle: "Newslettr - Platform Design & Development",
    image: "/assets/9773b3d0474335ec.png",
    iconBg: "#ffffff",
    iconType: "newslettr",
    tags: ["Design", "Development"],
    detailTags: ["Design", "Web Development", "n8n Automation"],
    filterCategories: ["Design", "Web Development", "n8n Automation"],
    highlighted: true,
    category: "Design",
    description:
      "All-in-one platform for personalized newsletters with custom UI/UX and full-stack product engineering.",
    longDescription:
      "Newslettr is an all-in-one AI newsletter creation and publishing platform built to help creators and startups personalize content, automate audience segmentation, and grow recurring readership effortlessly.",
    sections: [
      {
        heading: "Newslettr - Product & UI/UX Design",
        body: "Newslettr is an all-in-one AI newsletter creation and publishing platform built to help creators and startups personalize content, automate audience segmentation, and grow recurring readership effortlessly.",
        pills: ["Product Design", "Design System", "SaaS Landing Page"],
      },
      {
        heading: "Newslettr - Full-Stack Engineering",
        body: "From inbox-style interactive previews to automated onboarding pipelines and responsive web engineering, we delivered a cohesive product and marketing experience ready to scale with early adopters.",
        pills: ["Web Development", "Workflow Automation", "On-Page SEO"],
      },
    ],
    url: "/contact",
  },
  {
    id: "reelerai",
    title: "ReelerAI",
    fullTitle: "ReelerAI - AI Video Platform",
    image: "/assets/068ca8c1707bcdc2.png",
    iconBg: "#000000",
    iconType: "reeler",
    tags: ["Development"],
    detailTags: ["Design", "Web Development", "SEO"],
    filterCategories: ["Design", "Web Development", "SEO"],
    category: "Development",
    description:
      "Modern AI video & reels platform built for speed, conversion, and seamless creator workflows.",
    longDescription:
      "ReelerAI transforms text prompts into dynamic short-form videos and reels in seconds. We crafted a high-contrast, modern landing experience and fast web architecture tailored for creators and growth teams.",
    sections: [
      {
        heading: "ReelerAI - Brand & Landing Experience",
        body: "ReelerAI transforms text prompts into dynamic short-form videos and reels in seconds. We crafted a high-contrast, modern landing experience that showcases real AI video outputs front and center.",
        pills: ["UI/UX Design", "Brand Positioning", "Creator Showcase"],
      },
      {
        heading: "ReelerAI - Web Engineering & Speed",
        body: "Engineered for rapid load times even with rich media previews, clear credit-based CTAs, and conversion-focused hierarchy that helped launch ReelerAI smoothly to its creator community.",
        pills: ["Web Development", "Performance Tuning", "On-Page SEO"],
      },
    ],
    url: "/contact",
  },
  {
    id: "toastydesign",
    title: "Toasty Design",
    fullTitle: "Toasty Design - Framer Development",
    image: "/assets/509435651ccf0f1b.png",
    iconBg: "#121212",
    iconType: "toasty",
    tags: ["Framer Development"],
    detailTags: ["Design", "Framer Development", "On-Page SEO"],
    filterCategories: ["Design", "No-code Development", "SEO"],
    category: "Framer Development",
    description:
      "End-to-end design partner site for growing startups, engineered in Framer with tactile micro-interactions.",
    longDescription:
      "Toasty Design partners with fast-moving startups as an embedded design team. We built their flagship Framer presence with crisp typography, smooth motion transitions, and zero-friction booking flows.",
    sections: [
      {
        heading: "Toasty Design - Framer Website",
        body: "Toasty Design partners with fast-moving startups as an embedded design team. We built their flagship Framer presence with bold dark-mode contrast, crisp typography, and clear subscription tiers.",
        pills: ["Design", "Framer Development", "Motion UI"],
      },
      {
        heading: "Toasty Design - Conversion & CMS",
        body: "Equipped with modular Framer CMS collections, fast Core Web Vitals, and structured SEO metadata so the team can publish new portfolio work and landing pages without developer bottlenecks.",
        pills: ["Framer CMS", "On-Page SEO", "Conversion Optimization"],
      },
    ],
    url: "/contact",
  },
  {
    id: "domain-comp",
    title: "DomainComp",
    fullTitle: "DomainComp - Domain Comparator",
    image: "/assets/6fe259b956c8ff2b.png",
    iconBg: "#051c15",
    iconType: "domaincomp",
    tags: ["Domain Comparator"],
    detailTags: ["Design", "Web Development", "On-Page SEO"],
    filterCategories: ["Design", "Web Development", "SEO"],
    category: "Web Development",
    description:
      "Compare domain availability, pricing, and brandability instantly across registrars.",
    longDescription:
      "DomainComp helps founders and creators find the perfect domain name in seconds by comparing live availability, registrar pricing, and renewal rates across top providers in one clean interface.",
    sections: [
      {
        heading: "DomainComp - Product & UI Design",
        body: "DomainComp helps founders and creators find the perfect domain name in seconds by comparing live availability, registrar pricing, and renewal rates across top providers in one clean interface.",
        pills: ["UI/UX Design", "Web Development", "On-Page SEO"],
      },
      {
        heading: "DomainComp - Fast Search Experience",
        body: "Built with instant filtering, transparent pricing tables, and a clean waitlist and conversion flow tailored for startup builders.",
        pills: ["Next.js", "API Integration", "Performance"],
      },
    ],
    url: "/contact",
  },
  {
    id: "phi-variate",
    title: "Phi Variate",
    fullTitle: "Phi Variate - Martech SaaS",
    image: "/assets/826fa1d84b6aad56.png",
    iconBg: "#ffffff",
    iconType: "phivariate",
    tags: ["Martech SaaS"],
    detailTags: ["Design", "Web Development", "n8n Automation"],
    filterCategories: ["Design", "Web Development", "n8n Automation"],
    category: "Web Development",
    description:
      "Marketing that adapts instantly, with personalization at scale and zero engineering overhead.",
    longDescription:
      "Phi Variate is an AI-powered martech SaaS platform that generates high-converting ads, emails, and landing pages from a single campaign blueprint—delivering personalization at scale without engineering effort.",
    sections: [
      {
        heading: "Phi Variate - Martech SaaS",
        body: "Phi Variate is an AI-powered martech SaaS platform that generates high-converting ads, emails, and landing pages from a single campaign blueprint—delivering personalization at scale without engineering effort.",
        pills: ["Design", "Web Development", "AI & Automation"],
      },
      {
        heading: "Phi Variate - Dashboard & Workflows",
        body: "Engineered a sleek dark-mode campaign analytics dashboard with real-time performance tracking and automated multi-channel variant generation.",
        pills: ["SaaS UI/UX", "Full-Stack Dev", "n8n Automation"],
      },
    ],
    url: "/contact",
  },
  {
    id: "zanbato",
    title: "Zanbato",
    fullTitle: "Zanbato - Private Stock Trading",
    image: "/assets/projects/zanbato.png",
    iconBg: "#111827",
    iconType: "badge",
    tags: ["Landing Page", "Web Development"],
    detailTags: ["Design", "Web Development", "On-Page SEO"],
    filterCategories: ["Design", "Web Development", "SEO"],
    category: "Web Development",
    description:
      "Institutional-grade landing experience for private stock trading and foundational technology partners.",
    longDescription:
      "Zanbato connects institutional investors and founders building foundational technologies. We built a high-trust, dark-toned web experience with crisp typography and fast performance.",
    sections: [
      {
        heading: "Zanbato - Private Stock Trading",
        body: "Zanbato connects institutional investors and founders building foundational technologies. We built a high-trust, dark-toned web experience with crisp typography and fast performance.",
        pills: ["Design", "Web Development", "On-Page SEO"],
      },
      {
        heading: "Zanbato - Performance & Structure",
        body: "Engineered for clarity, responsive speed, and clean technical SEO.",
        pills: ["UI/UX Design", "Responsive Build"],
      },
    ],
    url: "/contact",
  },
  {
    id: "seekrewards",
    title: "SeekRewards",
    fullTitle: "SeekRewards - Connect, Admire, Seek",
    image: "/assets/projects/seekrewards.png",
    iconBg: "#e11d48",
    iconType: "badge",
    tags: ["Landing Page", "Application"],
    detailTags: ["Design", "Web Development", "Mobile Development"],
    filterCategories: ["Design", "Web Development", "Mobile Development"],
    category: "Web Development",
    description:
      "Rewards discovery web and mobile application connecting shoppers with exclusive brand offers.",
    longDescription:
      "SeekRewards brings curated brand rewards and exclusive deals to users across web and mobile. We designed and built both the conversion-focused landing page and the mobile shopping rewards app.",
    sections: [
      {
        heading: "SeekRewards - Web & App Experience",
        body: "SeekRewards brings curated brand rewards and exclusive deals to users across web and mobile. We designed and built both the conversion-focused landing page and the mobile shopping rewards app.",
        pills: ["Design", "Web Development", "Mobile Development"],
      },
      {
        heading: "SeekRewards - Growth & Engagement",
        body: "Crafted clear app-store download funnels and intuitive deal browsing flows.",
        pills: ["Mobile UI", "Landing Page"],
      },
    ],
    url: "/contact",
  },
  {
    id: "otrusa",
    title: "Otrusa",
    fullTitle: "Otrusa - Tyres. Online. Easy.",
    image: "/assets/projects/otrusa.png",
    iconBg: "#eab308",
    iconType: "badge",
    tags: ["Landing Page", "Web Development"],
    detailTags: ["Design", "Web Development", "On-Page SEO"],
    filterCategories: ["Design", "Web Development", "SEO"],
    category: "Web Development",
    description:
      "Global wholesaler and retailer platform for OTR, farm, and TBR tyres with fast search filtering.",
    longDescription:
      "Otrusa simplifies wholesale and retail tyre procurement across OTR, farm, and TBR categories. We built a structured product-finder web experience with bold industrial branding.",
    sections: [
      {
        heading: "Otrusa - E-Commerce Web Build",
        body: "Otrusa simplifies wholesale and retail tyre procurement across OTR, farm, and TBR categories. We built a structured product-finder web experience with bold industrial branding.",
        pills: ["Design", "Web Development", "On-Page SEO"],
      },
      {
        heading: "Otrusa - Catalog & Search",
        body: "Streamlined multi-attribute tyre filtering for faster B2B ordering.",
        pills: ["Product Search", "Responsive Web"],
      },
    ],
    url: "/contact",
  },
  {
    id: "pumpkinkart",
    title: "PumpkinKart",
    fullTitle: "PumpkinKart - Food. Fresh. Delivered.",
    image: "/assets/projects/pumpkinkart.png",
    iconBg: "#ea580c",
    iconType: "badge",
    tags: ["Landing Page", "Web Development"],
    detailTags: ["Design", "Web Development"],
    filterCategories: ["Design", "Web Development"],
    category: "Web Development",
    description:
      "Warm, appetite-driven web experience for discovering and ordering authentic ethnic food.",
    longDescription:
      "PumpkinKart connects food lovers with fresh ethnic cuisine delivered to their door. We crafted a rich visual landing page with streamlined search and local discovery.",
    sections: [
      {
        heading: "PumpkinKart - Brand & Web Design",
        body: "PumpkinKart connects food lovers with fresh ethnic cuisine delivered to their door. We crafted a rich visual landing page with streamlined search and local discovery.",
        pills: ["Design", "Web Development"],
      },
      {
        heading: "PumpkinKart - Ordering Flow",
        body: "Built responsive location search and fast-loading food photography.",
        pills: ["UI/UX", "Frontend Engineering"],
      },
    ],
    url: "/contact",
  },
  {
    id: "expify",
    title: "Expify",
    fullTitle: "Expify - Career Exploration Platform",
    image: "/assets/projects/expify.png",
    iconBg: "#0f172a",
    iconType: "badge",
    tags: ["Landing Page", "Framer Development"],
    detailTags: ["Design", "Framer Development", "On-Page SEO"],
    filterCategories: ["Design", "No-code Development", "SEO"],
    category: "Framer Development",
    description:
      "Experiential career counseling and exploration platform built in Framer for students.",
    longDescription:
      "Expify helps students explore careers hands-on with experiential counseling. We designed and launched their Framer website with clear storytelling and student-focused conversion flows.",
    sections: [
      {
        heading: "Expify - Framer Website",
        body: "Expify helps students explore careers hands-on with experiential counseling. We designed and launched their Framer website with clear storytelling and student-focused conversion flows.",
        pills: ["Design", "Framer Development", "On-Page SEO"],
      },
      {
        heading: "Expify - Editorial & Growth",
        body: "Structured modular sections and SEO-friendly landing architecture.",
        pills: ["No-code Development", "SEO"],
      },
    ],
    url: "/contact",
  },
  {
    id: "bilt",
    title: "Bilt",
    fullTitle: "Bilt - Rent Rewards Platform",
    image: "/assets/projects/bilt.png",
    iconBg: "#020617",
    iconType: "badge",
    tags: ["Landing Page", "Framer Development"],
    detailTags: ["Design", "Framer Development"],
    filterCategories: ["Design", "No-code Development"],
    category: "Framer Development",
    description:
      "Sleek dark-mode Framer experience showcasing rent and mortgage rewards across neighborhoods.",
    longDescription:
      "Bilt lets residents earn points on rent and mortgage payments while unlocking neighborhood benefits. We engineered a crisp dark-mode Framer interface with interactive map highlights.",
    sections: [
      {
        heading: "Bilt - Framer Build",
        body: "Bilt lets residents earn points on rent and mortgage payments while unlocking neighborhood benefits. We engineered a crisp dark-mode Framer interface with interactive map highlights.",
        pills: ["Design", "Framer Development"],
      },
      {
        heading: "Bilt - Interactive UI",
        body: "Smooth micro-animations and responsive dark-mode layouts.",
        pills: ["Motion UI", "Framer"],
      },
    ],
    url: "/contact",
  },
  {
    id: "linkedin-content-generator",
    title: "LinkedIn Content Generator",
    fullTitle: "LinkedIn Content Generator - n8n Workflow",
    image: "/assets/projects/linkedin-content-generator.png",
    iconBg: "#0a66c2",
    iconType: "badge",
    tags: ["n8n Workflow", "AI Automation"],
    detailTags: ["n8n Automation", "AI Agents"],
    filterCategories: ["n8n Automation"],
    category: "n8n Automation",
    description:
      "Automated n8n pipeline that researches topics, drafts tailored LinkedIn posts, and schedules publishing.",
    longDescription:
      "Built a multi-step n8n automation pipeline that turns raw ideas and industry links into structured, brand-aligned LinkedIn posts with automated review and publishing.",
    sections: [
      {
        heading: "LinkedIn Content Generator",
        body: "Built a multi-step n8n automation pipeline that turns raw ideas and industry links into structured, brand-aligned LinkedIn posts with automated review and publishing.",
        pills: ["n8n Automation", "AI Agents"],
      },
      {
        heading: "Workflow Architecture",
        body: "Connected LLM drafting nodes with formatting and scheduling triggers.",
        pills: ["n8n", "Content Pipeline"],
      },
    ],
    url: "/contact",
  },
  {
    id: "lead-generator",
    title: "Lead Generator",
    fullTitle: "Lead Generator - n8n Workflow",
    image: "/assets/projects/lead-generator.png",
    iconBg: "#2563eb",
    iconType: "badge",
    tags: ["n8n Workflow", "Lead Pipeline"],
    detailTags: ["n8n Automation", "Data Enrichment"],
    filterCategories: ["n8n Automation"],
    category: "n8n Automation",
    description:
      "Automated lead sourcing, enrichment, deduplication, and CRM sync workflow built in n8n.",
    longDescription:
      "Engineered an end-to-end n8n lead generation pipeline that discovers prospects, enriches contact data, removes duplicates, and syncs qualified leads directly into Google Sheets and CRMs.",
    sections: [
      {
        heading: "Lead Generator Workflow",
        body: "Engineered an end-to-end n8n lead generation pipeline that discovers prospects, enriches contact data, removes duplicates, and syncs qualified leads directly into Google Sheets and CRMs.",
        pills: ["n8n Automation", "Data Enrichment"],
      },
      {
        heading: "CRM Sync",
        body: "Automated validation and structured outreach readiness.",
        pills: ["n8n", "CRM Integration"],
      },
    ],
    url: "/contact",
  },
  {
    id: "social-media-assistant",
    title: "Social Media Assistant",
    fullTitle: "Personal Social Media Content Assistant - n8n",
    image: "/assets/projects/social-media-assistant.png",
    iconBg: "#d97706",
    iconType: "badge",
    tags: ["n8n Workflow", "AI Assistant"],
    detailTags: ["n8n Automation", "Telegram & LinkedIn"],
    filterCategories: ["n8n Automation"],
    category: "n8n Automation",
    description:
      "AI-powered Telegram and schedule-triggered assistant that generates and posts social content automatically.",
    longDescription:
      "Created a personal AI social media assistant in n8n triggered via Telegram or schedule, combining Perplexity research, OpenAI drafting, Google Sheets logging, and LinkedIn publishing.",
    sections: [
      {
        heading: "Personal Social Media Assistant",
        body: "Created a personal AI social media assistant in n8n triggered via Telegram or schedule, combining Perplexity research, OpenAI drafting, Google Sheets logging, and LinkedIn publishing.",
        pills: ["n8n Automation", "AI Agent"],
      },
      {
        heading: "Multi-Tool Orchestration",
        body: "Seamless handoff between Telegram triggers, AI agents, and social channels.",
        pills: ["n8n", "Telegram Bot"],
      },
    ],
    url: "/contact",
  },
  {
    id: "linkedin-lead-scraper",
    title: "LinkedIn Lead Scraper",
    fullTitle: "LinkedIn Lead Scraper - n8n Workflow",
    image: "/assets/projects/linkedin-lead-scraper.png",
    iconBg: "#16a34a",
    iconType: "badge",
    tags: ["n8n Workflow", "Lead Scraping"],
    detailTags: ["n8n Automation", "Outreach Ops"],
    filterCategories: ["n8n Automation"],
    category: "n8n Automation",
    description:
      "Automated LinkedIn prospect extraction and pagination workflow feeding structured outreach lists.",
    longDescription:
      "Designed a resilient n8n scraping and pagination workflow that collects targeted LinkedIn profiles, normalizes company metadata, and outputs clean spreadsheets for outbound campaigns.",
    sections: [
      {
        heading: "LinkedIn Lead Scraper",
        body: "Designed a resilient n8n scraping and pagination workflow that collects targeted LinkedIn profiles, normalizes company metadata, and outputs clean spreadsheets for outbound campaigns.",
        pills: ["n8n Automation", "Outreach Ops"],
      },
      {
        heading: "Automated Pagination",
        body: "Handles multi-page batching and clean deduplicated exports.",
        pills: ["n8n", "Data Pipeline"],
      },
    ],
    url: "/contact",
  },
  {
    id: "steep",
    title: "Steep",
    fullTitle: "Steep - Metrics Analytics Design",
    image: "/assets/projects/steep.png",
    iconBg: "#18181b",
    iconType: "badge",
    tags: ["Landing Page Design", "UI/UX"],
    detailTags: ["Design", "Product UI"],
    filterCategories: ["Design"],
    category: "Design",
    description:
      "Clean, high-clarity landing page and product dashboard visuals for a modern analytics platform.",
    longDescription:
      "Steep brings teams together around shared metrics. We designed a crisp, editorial landing experience paired with clear data-visualization previews for mobile and desktop.",
    sections: [
      {
        heading: "Steep - Metrics Analytics Design",
        body: "Steep brings teams together around shared metrics. We designed a crisp, editorial landing experience paired with clear data-visualization previews for mobile and desktop.",
        pills: ["Design", "Product UI"],
      },
      {
        heading: "Visual Hierarchy",
        body: "Balanced whitespace, sharp typography, and metric card clarity.",
        pills: ["Landing Page Design", "UI/UX"],
      },
    ],
    url: "/contact",
  },
  {
    id: "kronix",
    title: "Kronix",
    fullTitle: "Kronix - Webflow Services Design",
    image: "/assets/projects/kronix.png",
    iconBg: "#14532d",
    iconType: "badge",
    tags: ["Landing Page Design", "Webflow"],
    detailTags: ["Design", "No-code Development"],
    filterCategories: ["Design", "No-code Development"],
    category: "Design",
    description:
      "Bold dark-mode agency landing page design with lime accents built for Webflow service conversion.",
    longDescription:
      "Kronix helps businesses scale with dedicated Webflow design and development. We designed a high-contrast dark landing page focused on clarity, trust badges, and instant meeting booking.",
    sections: [
      {
        heading: "Kronix - Webflow Services Design",
        body: "Kronix helps businesses scale with dedicated Webflow design and development. We designed a high-contrast dark landing page focused on clarity, trust badges, and instant meeting booking.",
        pills: ["Design", "No-code Development"],
      },
      {
        heading: "Conversion Design",
        body: "High-contrast CTAs and structured social proof.",
        pills: ["Landing Page Design", "Webflow"],
      },
    ],
    url: "/contact",
  },
  {
    id: "spacecom",
    title: "Spacecom",
    fullTitle: "Spacecom - ISP Dashboard Design",
    image: "/assets/projects/spacecom.png",
    iconBg: "#dc2626",
    iconType: "badge",
    tags: ["Dashboard Design", "UI/UX"],
    detailTags: ["Design", "Web Development"],
    filterCategories: ["Design", "Web Development"],
    category: "Design",
    description:
      "Enterprise ISP management dashboard and web portal designed for operational clarity.",
    longDescription:
      "Spacecom delivers fast internet gateway and ISP solutions. We designed an intuitive ISP operations dashboard and customer portal with clear billing, network, and service-ticket views.",
    sections: [
      {
        heading: "Spacecom - ISP Dashboard Design",
        body: "Spacecom delivers fast internet gateway and ISP solutions. We designed an intuitive ISP operations dashboard and customer portal with clear billing, network, and service-ticket views.",
        pills: ["Design", "Web Development"],
      },
      {
        heading: "Dashboard UX",
        body: "Clean data tables, status indicators, and modular navigation.",
        pills: ["Dashboard Design", "UI/UX"],
      },
    ],
    url: "/contact",
  },
  {
    id: "satellitor",
    title: "Satellitor",
    fullTitle: "Satellitor - SEO Automation Design",
    image: "/assets/projects/satellitor.png",
    iconBg: "#09090b",
    iconType: "badge",
    tags: ["Landing Page Design", "SEO"],
    detailTags: ["Design", "On-Page SEO"],
    filterCategories: ["Design", "SEO"],
    category: "Design",
    description:
      "Sleek dark-mode landing page and app preview for an automated SEO blog publishing platform.",
    longDescription:
      "Satellitor automatically writes, publishes, and ranks blog posts on an auto-built SEO blog. We designed a focused dark-mode landing page and editorial workspace UI.",
    sections: [
      {
        heading: "Satellitor - SEO Automation Design",
        body: "Satellitor automatically writes, publishes, and ranks blog posts on an auto-built SEO blog. We designed a focused dark-mode landing page and editorial workspace UI.",
        pills: ["Design", "On-Page SEO"],
      },
      {
        heading: "Product Showcase",
        body: "Interactive editor preview and crisp conversion hierarchy.",
        pills: ["Landing Page Design", "SaaS UI"],
      },
    ],
    url: "/contact",
  },
  {
    id: "myinvoice",
    title: "Myinvoice",
    fullTitle: "Myinvoice - Invoice Software App",
    image: "/assets/projects/myinvoice.png",
    iconBg: "#065f46",
    iconType: "badge",
    tags: ["Application", "Mobile Development"],
    detailTags: ["Design", "Mobile Development"],
    filterCategories: ["Design", "Mobile Development"],
    category: "Mobile Development",
    description:
      "Mobile invoice maker application built for small businesses to create, track, and share invoices fast.",
    longDescription:
      "Myinvoice empowers small business owners to generate professional invoices, collect payments faster, and track business expenses directly from their mobile device.",
    sections: [
      {
        heading: "Myinvoice - Mobile Application",
        body: "Myinvoice empowers small business owners to generate professional invoices, collect payments faster, and track business expenses directly from their mobile device.",
        pills: ["Design", "Mobile Development"],
      },
      {
        heading: "Mobile UX",
        body: "Streamlined invoice templates and one-tap PDF sharing.",
        pills: ["Android App", "UI/UX Design"],
      },
    ],
    url: "/contact",
  },
  {
    id: "cle-edge",
    title: "CLE Edge",
    fullTitle: "CLE Edge - Legal Learning Platform",
    image: "/assets/projects/cle-edge.png",
    iconBg: "#4c1d95",
    iconType: "badge",
    tags: ["Application", "Mobile Development"],
    detailTags: ["Design", "Mobile Development"],
    filterCategories: ["Design", "Mobile Development"],
    category: "Mobile Development",
    description:
      "On-the-go continuing legal education mobile app for attorneys to track credits and courses.",
    longDescription:
      "CLE Edge makes legal education accessible on the go. We crafted a clean, structured mobile learning interface for browsing courses, tracking CLE credits, and streaming lessons.",
    sections: [
      {
        heading: "CLE Edge - Legal Learning App",
        body: "CLE Edge makes legal education accessible on the go. We crafted a clean, structured mobile learning interface for browsing courses, tracking CLE credits, and streaming lessons.",
        pills: ["Design", "Mobile Development"],
      },
      {
        heading: "Learning Experience",
        body: "Intuitive course progress tracking and distraction-free reading.",
        pills: ["Mobile App", "Product Design"],
      },
    ],
    url: "/contact",
  },
  {
    id: "catvibe",
    title: "CatVibe",
    fullTitle: "CatVibe - Pet Care App",
    image: "/assets/projects/catvibe.png",
    iconBg: "#d97706",
    iconType: "badge",
    tags: ["Application", "Mobile Development"],
    detailTags: ["Design", "Mobile Development"],
    filterCategories: ["Design", "Mobile Development"],
    category: "Mobile Development",
    description:
      "Playful mobile pet care and cat sound translator app with daily care logging.",
    longDescription:
      "CatVibe combines playful cat-sound interaction with practical daily pet care logging and behavior guides. We designed and built a bright, friendly mobile experience.",
    sections: [
      {
        heading: "CatVibe - Pet Care App",
        body: "CatVibe combines playful cat-sound interaction with practical daily pet care logging and behavior guides. We designed and built a bright, friendly mobile experience.",
        pills: ["Design", "Mobile Development"],
      },
      {
        heading: "Engagement & UI",
        body: "Cheerful illustrations, soundboard controls, and daily logs.",
        pills: ["Mobile App", "UI/UX Design"],
      },
    ],
    url: "/contact",
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "domain-comp",
    title: "Domain Comp",
    tag: "Domain Comparator",
    image: "/assets/6fe259b956c8ff2b.png",
    iconBg: "#051c15",
    iconImage: "/assets/6be3d752facdf527.png",
    description:
      "Compare domain availability, pricing, and brandability instantly across registrars.",
  },
  {
    id: "phi-variate",
    title: "Phi Variate",
    tag: "Martech SaaS",
    image: "/assets/280fa080ba42a602.png",
    secondaryImage: "/assets/826fa1d84b6aad56.png",
    iconBg: "#ffffff",
    iconImage: "/assets/f8918b5de3c23d63.png",
    highlighted: true,
    description:
      "Marketing that adapts instantly, with personalization at scale and zero engineering overhead.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Comprehensive Digital Solutions",
    description:
      "Our holistic approach combines creativity, technical expertise, and strategic growth to build scalable digital experiences that elevate your brand and streamline your operations.",
    bullets: [
      "Creative UI/UX design",
      "Custom Web/App development",
      "Custom No-code development",
      "Strategic SEO optimization",
      "Smart workflow automation",
      "Professional video editing",
    ],
  },
  {
    number: "02",
    title: "Creative UI/UX Design",
    description:
      "User-first interfaces, design systems, and high-converting landing pages crafted in Figma to turn visitors into loyal customers.",
    bullets: [
      "Product & SaaS UI/UX",
      "Interactive prototypes",
      "Design systems & tokens",
      "Conversion-focused landing pages",
    ],
  },
  {
    number: "03",
    title: "Custom Web & App Development",
    description:
      "Production-ready Next.js, React, and full-stack applications engineered for performance, accessibility, and scale.",
    bullets: [
      "Next.js & React applications",
      "API & database architecture",
      "SaaS MVP engineering",
      "Performance & Core Web Vitals",
    ],
  },
  {
    number: "04",
    title: "Custom No-Code Development",
    description:
      "Launch faster with pixel-accurate Framer and Webflow builds that empower your marketing team to ship daily.",
    bullets: [
      "Framer & Webflow sites",
      "CMS & dynamic collections",
      "Custom code embeds",
      "Rapid MVP launches",
    ],
  },
  {
    number: "05",
    title: "Strategic SEO Optimization",
    description:
      "Technical SEO, site-speed optimization, and content architecture designed to drive compounding organic traffic.",
    bullets: [
      "Technical SEO audits",
      "Core Web Vitals tuning",
      "Schema & metadata architecture",
      "Programmatic SEO pages",
    ],
  },
  {
    number: "06",
    title: "Smart Workflow Automation",
    description:
      "Eliminate manual busywork with AI-powered automations and elevate your brand story with crisp product & motion videos.",
    bullets: [
      "n8n / Zapier / Make pipelines",
      "AI agent development",
      "AI Agent Integrations",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Nithik Mail",
    role: "Founder of Bikerr",
    quote:
      "ENFIQ did an amazing job designing our app. They made it look great and super easy to use. Their team was professional, creative, and really understood what we wanted. Highly recommend them for anyone looking to improve their app!",
    avatar: "/assets/testimonials/nithik-mail.jpg",
  },
  {
    name: "Earthmai Foundation",
    role: "Non profit organisation",
    quote:
      "ENFIQ did a great job with our logo. They understood what we wanted and made it look just right for the Earthmai Foundation. We're really happy with the result!",
    avatar: "/assets/testimonials/earthmai-foundation.png",
  },
  {
    name: "Rishikesh Bhushan",
    role: "Founder of Reeler AI",
    quote:
      "We needed a fresh, modern landing page for Reeler AI, and ENFIQ delivered exactly that. They quickly grasped our ideas and turned them into a design that feels spot-on for our brand. The process was smooth, and their attention to detail really impressed us.",
    avatar: "/assets/testimonials/rishikesh-bhushan.jpg",
  },
  {
    name: "White Oak",
    role: "Wealth Management Company",
    quote:
      "Enfiq's designs are truly exceptional! The creativity and attention to detail in their work set them apart. Their ability to understand my vision and design accordingly is impressive.",
    avatar: "/assets/testimonials/white-oak.png",
  },
  {
    name: "Civil labs",
    role: "Civil Contracting Company",
    quote:
      "ENFIQ took our business online with a fantastic website. Their design skills and SEO knowledge made a big difference in our visibility and engagement. We're thrilled with the results and recommend their services to anyone wanting to grow online!",
    avatar: "/assets/testimonials/civil-labs.png",
  },
  {
    name: "Promptrr",
    role: "AI Prompt Marketplace",
    quote:
      "Our partnership with ENFIQ has been amazing! Their prompt engineers deliver top-notch prompts that enhance our AI processes. Their creativity and expertise significantly impact our platform. We truly value this collaboration!",
    avatar: "/assets/testimonials/promptrr.png",
  },
  {
    name: "Durgesh Rathore",
    role: "Founder of Tripifive",
    quote:
      "We had an amazing experience with ENFIQ! They created a sleek website for Tripifive, expertly handling design, coding, and SEO. Their attention to detail made the process smooth. We highly recommend their team for anyone wanting to enhance their online presence!",
    avatar: "/assets/testimonials/durgesh-rathore.png",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What is your pricing?",
    answer:
      "We don't have a set-in-stone pricing because every client has different needs. This is why we offer a free consultation call where we will get to know you and your business. Only then would we be able to give you a pricing offer.",
  },
  {
    question: "How are you different than other agencies?",
    answer:
      "From strategy to design to development and launch, we handle everything with no handoffs and no delays. You work directly with senior builders who care about conversion, speed, and long-term scalability.",
  },
  {
    question: "Do you offer a guarantee?",
    answer:
      "Yes, we work in transparent milestones with unlimited feedback during active design sprints, ensuring you love every screen and interaction before launch.",
  },
];

export const BLOGS: BlogItem[] = [
  {
    id: "bad-ux-killing-growth",
    date: "Oct 18, 2024",
    readTime: "4 min read",
    title: "Why Bad Website UX Design Is Killing Your Startup’s Growth",
    category: "Designing / Branding",
    variant: "ux",
    excerpt:
      "Confusing navigation, slow first impressions, and unclear CTAs silently drain your acquisition budget. Here is how to fix them.",
    url: "https://medium.com/@enfiq",
  },
  {
    id: "fast-website-speed-seo",
    date: "Oct 24, 2024",
    readTime: "4 min read",
    title: "How Fast Website Speed Boosts SEO: Top Tips for 2025",
    category: "SEO",
    variant: "seo",
    excerpt:
      "Core Web Vitals directly influence rankings and bounce rates. Learn the practical optimizations we apply on every Enfiq build.",
    url: "https://medium.com/@enfiq",
  },
  {
    id: "nocode-vs-fullstack",
    date: "Nov 9, 2024",
    readTime: "4 min read",
    title: "No-Code vs Full-Stack Dev: The Best Choice for Your Startup...",
    category: "No-code Development",
    variant: "nocode",
    excerpt:
      "Should you ship your MVP in Framer/Webflow or go straight to Next.js? A practical framework for founders.",
    url: "https://medium.com/@enfiq",
  },
];

export const MEDIUM_BLOGS: BlogItem[] = [
  {
    id: "scale-zero-to-millions",
    date: "Jul 6, 2025",
    readTime: "5 min read",
    title:
      "How Developers Scale from Zero to Millions Without Losing Sleep or Control",
    category: "Full Stack Development",
    variant: "nocode",
    excerpt:
      "A step-by-step roadmap to grow your app from a simple monolith to a global-scale system without blowing up your codebase or your team.",
    image: "/assets/blogs/scale-zero-to-millions.jpg",
    url: "https://enfiq.medium.com/how-developers-scale-from-zero-to-millions-without-losing-sleep-or-control-1e9b139e8096",
  },
  {
    id: "untold-story-internet",
    date: "Jun 23, 2025",
    readTime: "5 min read",
    title:
      "The Untold Story of the Internet: How a 1969 Military Project Became the Backbone of the Cloud",
    category: "AI & Tech",
    variant: "seo",
    excerpt:
      "From secret labs to global networks: how the ARPANET experiment quietly gave rise to everything from email to enterprise cloud computing.",
    image: "/assets/blogs/untold-story-internet.jpg",
    url: "https://enfiq.medium.com/the-untold-story-of-the-internet-how-a-1969-military-project-became-the-backbone-of-the-cloud-53245540d125",
  },
  {
    id: "ai-tech-layoffs",
    date: "May 20, 2025",
    readTime: "3 min read",
    title: "AI Is Reshaping Work - But It’s Not the Villain of 2025’s Tech Layoffs",
    category: "AI & Tech",
    variant: "nocode",
    excerpt:
      "Mass tech layoffs are sweeping across Microsoft, Meta, Google, and more. Is AI really taking your job or is something bigger at play?",
    image: "/assets/blogs/ai-tech-layoffs.jpg",
    url: "https://enfiq.medium.com/ai-is-reshaping-work-but-its-not-the-villain-of-2025-s-tech-layoffs-67f20d3904a6",
  },
  {
    id: "stanford-chatgpt",
    date: "May 13, 2025",
    readTime: "3 min read",
    title: "Stanford Just Taught the World How to Build ChatGPT in 1.5 Hours",
    category: "AI & Tech",
    variant: "nocode",
    excerpt:
      "The shortcut to understanding LLMs without the PhD: master the fundamentals of Large Language Models in Stanford's fast-track guide.",
    image: "/assets/blogs/stanford-chatgpt.jpg",
    url: "https://enfiq.medium.com/stanford-just-taught-the-world-how-to-build-chatgpt-in-1-5-hours-a5650ad1fc94",
  },
  {
    id: "google-ads-ai-chatbots",
    date: "May 8, 2025",
    readTime: "3 min read",
    title:
      "Google Is Putting Ads in AI Chatbots — What That Means for the Future of Search",
    category: "SEO",
    variant: "seo",
    excerpt:
      "The future of search isn't just a search bar—it's a chat window. Here is how conversational ads reshape SEO and digital marketing.",
    image: "/assets/blogs/google-ads-ai-chatbots.jpg",
    url: "https://enfiq.medium.com/google-is-putting-ads-in-ai-chatbots-what-that-means-for-the-future-of-search-39f3161a4c26",
  },
  {
    id: "us-china-tariffs",
    date: "Apr 21, 2025",
    readTime: "4 min read",
    title:
      "How U.S.–China Tech Tariffs Are Reshaping Global AI Hardware Supply Chains",
    category: "AI & Tech",
    variant: "seo",
    excerpt:
      "The silent shift in global AI infrastructure and semiconductor supply chains that founders and tech leaders need to watch.",
    image: "/assets/blogs/us-china-tariffs.jpg",
    url: "https://enfiq.medium.com/how-u-s-china-tech-tariffs-are-reshaping-global-ai-hardware-supply-chains-4fd8a73f9dcb",
  },
  {
    id: "nvidia-llama-nemotron",
    date: "Mar 25, 2025",
    readTime: "3 min read",
    title:
      "NVIDIA’s Llama Nemotron — A New Era of Reasoning AI for Advanced AI Agents",
    category: "AI & Tech",
    variant: "nocode",
    excerpt:
      "Bridging AI and human-like reasoning for complex problem-solving and autonomous multi-step agent workflows.",
    image: "/assets/blogs/nvidia-llama-nemotron.jpg",
    url: "https://enfiq.medium.com/nvidias-llama-nemotron-a-new-era-of-reasoning-ai-for-advanced-ai-agents-6b946519f3d8",
  },
  {
    id: "scalable-startup-website",
    date: "Mar 19, 2025",
    readTime: "6 min read",
    title: "How to Create a Scalable Website for Your Growing Startup in 2025",
    category: "Full Stack Development",
    variant: "nocode",
    excerpt:
      "Future-proof strategies for building a high-performance, adaptive digital platform that scales alongside your product.",
    image: "/assets/blogs/scalable-startup-website.jpg",
    url: "https://enfiq.medium.com/how-to-create-a-scalable-website-for-your-growing-startup-in-2025-b5ac7d52bdef",
  },
  {
    id: "enfiq-custom-development",
    date: "Mar 12, 2025",
    readTime: "7 min read",
    title: "How ENFIQ’s Custom Development Services Are Transforming Startups",
    category: "Full Stack Development",
    variant: "nocode",
    excerpt:
      "Empowering emerging businesses with scalable, innovative tech solutions that drive sustainable growth from MVP to scale.",
    image: "/assets/blogs/enfiq-custom-development.jpg",
    url: "https://enfiq.medium.com/how-enfiqs-custom-development-services-are-transforming-startups-714cf7ae4609",
  },
  {
    id: "landing-page-optimization",
    date: "Mar 5, 2025",
    readTime: "4 min read",
    title: "The Ultimate Guide to Landing Page Optimization for Startups",
    category: "SEO",
    variant: "seo",
    excerpt:
      "Convert visitors into loyal customers without guesswork—actionable layout, copy, and speed principles for high-converting pages.",
    image: "/assets/blogs/landing-page-optimization.jpg",
    url: "https://enfiq.medium.com/the-ultimate-guide-to-landing-page-optimization-for-startups-b840e462f15b",
  },
  {
    id: "chatgpt-deepseek-qwen",
    date: "Feb 6, 2025",
    readTime: "4 min read",
    title: "ChatGPT vs. DeepSeek vs. Qwen: A Look at Three Leading AI Models",
    category: "AI & Tech",
    variant: "nocode",
    excerpt:
      "A practical breakdown comparing reasoning, code generation, and developer workflows across three major AI models.",
    url: "https://enfiq.medium.com/chatgpt-vs-deepseek-vs-qwen-a-look-at-three-leading-ai-models-0019dc9a8bb7",
  },
  {
    id: "ux-retention-strategies",
    date: "Jan 26, 2025",
    readTime: "4 min read",
    title: "10 Smart UX Design Strategies to Boost User Retention in 2025",
    category: "Designing / Branding",
    variant: "ux",
    excerpt:
      "Actionable user experience strategies—such as simplified onboarding, personalization, and micro-interactions—to minimize churn.",
    url: "https://enfiq.medium.com/10-smart-ux-design-strategies-to-boost-user-retention-in-2025-54ade56f040d",
  },
  {
    id: "web-design-trends-2025",
    date: "Dec 29, 2024",
    readTime: "5 min read",
    title: "Top 10 Web Design Trends for Startups in 2025",
    category: "Designing / Branding",
    variant: "ux",
    excerpt:
      "Exploring key web design trends like AI-driven personalization, dark mode 2.0, sustainable design, and minimalist navigation.",
    image: "/assets/blogs/web-design-trends-2025.jpg",
    url: "https://enfiq.medium.com/top-10-web-design-trends-for-startups-in-2025-1757c23e3a07",
  },
];
