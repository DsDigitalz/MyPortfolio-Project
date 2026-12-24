/**
 * Centralized Portfolio Project Data
 * Preserves actual project metadata, links, and existing public/ assets across
 * all four categories: uiux, frontend, backend, and fullstack.
 */

export const UIUX_SHOWCASE_PROJECTS = [
  {
    id: "nexora",
    title: "Nexora BI Dashboard",
    name: "Nexora – Business Intelligence Dashboard",
    client: "SaaS Business Intelligence",
    category: "UI/UX Design",
    type: "uiux",
    domainTags: ["SaaS", "Analytics"],
    mockupType: "laptop-dual",
    imgSrc: "/Nexora/ui-2x/Dashboard Overview@2x.png",
    secondaryImgSrc: "/Nexora/ui-2x/Analytics@2x.png",
    mockUrl: "nexora.app",
    tagline: "Clear insights. Confident decisions.",
    subheadline:
      "A unified workspace for understanding revenue, customers, transactions, and subscriptions.",
    description:
      "Business owners often have to switch between disconnected tools to understand revenue, customer behavior, and subscription health. Nexora brings those signals together so teams can make informed decisions without losing the bigger picture.",
    highlights: [
      "At-a-glance revenue, profit, customer, and subscription metrics",
      "Customer directory, detailed profiles, and transaction management",
      "Reports, team access, and workspace settings",
    ],
    tags: ["SaaS Dashboard", "Product Design", "Figma", "Data Visualization"],
    screens: [
      {
        id: "nexora-overview",
        title: "Overview",
        caption:
          "A unified view of revenue, profit, customer growth, subscriptions, and recent transactions.",
        src: "/Nexora/Dashboard Overview.png",
        image: "/Nexora/ui-2x/Dashboard Overview@2x.png",
        image1x: "/Nexora/Dashboard Overview.png",
        alt: "Nexora business intelligence dashboard overview",
      },
      {
        id: "nexora-analytics",
        title: "Analytics",
        caption:
          "Business performance trends and customer activity visualized for quick comparison.",
        src: "/Nexora/Analytics.png",
        image: "/Nexora/ui-2x/Analytics@2x.png",
        image1x: "/Nexora/Analytics.png",
        alt: "Nexora analytics dashboard",
      },
      {
        id: "nexora-customers",
        title: "Customers",
        caption:
          "A searchable customer directory with clear account and activity details.",
        src: "/Nexora/Customers.png",
        image: "/Nexora/ui-2x/Customers@2x.png",
        image1x: "/Nexora/Customers.png",
        alt: "Nexora customer directory",
      },
      {
        id: "nexora-customer-profile",
        title: "Customer Profile",
        caption:
          "A focused customer record bringing profile information and account activity together.",
        src: "/Nexora/Customer Profile.png",
        image: "/Nexora/ui-2x/Customer Profile@2x.png",
        image1x: "/Nexora/Customer Profile.png",
        alt: "Nexora customer profile dashboard",
      },
      {
        id: "nexora-transactions",
        title: "Transactions",
        caption:
          "Payment records organized by customer, amount, method, and transaction status.",
        src: "/Nexora/Transactions.png",
        image: "/Nexora/ui-2x/Transactions@2x.png",
        image1x: "/Nexora/Transactions.png",
        alt: "Nexora transactions dashboard",
      },
      {
        id: "nexora-subscriptions",
        title: "Subscriptions",
        caption:
          "Subscription plans and account status presented in one management view.",
        src: "/Nexora/Subscriptions.png",
        image: "/Nexora/ui-2x/Subscriptions@2x.png",
        image1x: "/Nexora/Subscriptions.png",
        alt: "Nexora subscriptions dashboard",
      },
      {
        id: "nexora-reports",
        title: "Reports",
        caption:
          "Business reporting tools for reviewing performance and sharing insights.",
        src: "/Nexora/Reports.png",
        image: "/Nexora/ui-2x/Reports@2x.png",
        image1x: "/Nexora/Reports.png",
        alt: "Nexora reports dashboard",
      },
      {
        id: "nexora-team",
        title: "Team Management",
        caption: "A team workspace for managing members, roles, and access.",
        src: "/Nexora/Team Management.png",
        image: "/Nexora/ui-2x/Team Management@2x.png",
        image1x: "/Nexora/Team Management.png",
        alt: "Nexora team management dashboard",
      },
      {
        id: "nexora-settings",
        title: "Settings",
        caption:
          "Workspace preferences and account configuration in a dedicated settings area.",
        src: "/Nexora/Settings.png",
        image: "/Nexora/ui-2x/Settings@2x.png",
        image1x: "/Nexora/Settings.png",
        alt: "Nexora workspace settings",
      },
    ],
  },
  {
    id: "skilconomy",
    title: "Skilconomy Platform",
    name: "Skilconomy Digital Platform",
    client: "Skilconomy Ltd",
    category: "UI/UX Design",
    type: "uiux",
    domainTags: ["SaaS", "EdTech"],
    mockupType: "responsive-multi",
    imgSrc: "/images/ui-2x/Skilconomy Homepage@2x.jpg",
    secondaryImgSrc: "/images/ui-2x/Skilconomy Training@2x.jpg",
    mockUrl: "skilconomy.com",
    tagline: "Building Skills. Enabling Technology. Creating Opportunities.",
    subheadline:
      "A Digital Ecosystem Connecting Technology Services, Practical Skills Development, and Innovation to Unlock Human Potential and Business Growth.",
    description:
      "Businesses often struggle to access reliable digital solutions, while individuals face fragmented pathways to developing practical technology skills and participating in the digital economy. Skilconomy brings together business technology services, structured skills training, and innovation initiatives.",
    highlights: [
      "Digital Services Platform for discovering technology solutions and submitting business service requests",
      "Skills Development Platform for programme discovery, cohort applications, admission, and student onboarding",
      "Labs & Innovation Showcase introducing projects, initiatives, and the wider Skilconomy ecosystem",
    ],
    tags: ["Figma", "Design Systems", "Responsive UI/UX", "Interactive Prototyping"],
    screens: [
      {
        id: "skilconomy-core",
        title: "Skilconomy Ecosystem Homepage",
        caption:
          "The central digital entry point introducing Skilconomy's services, training, innovation initiatives, and wider ecosystem vision.",
        src: "/images/skilleconomy/skilleconomy-homepage.jpg",
        image: "/images/ui-2x/Skilconomy Homepage@2x.jpg",
        image1x: "/images/skilleconomy/skilleconomy-homepage.jpg",
        alt: "Skilconomy Digital Ecosystem Homepage",
      },
      {
        id: "skilconomy-services",
        title: "Digital Services Platform",
        caption:
          "A structured service discovery experience helping businesses explore technology solutions, understand service offerings, and submit enquiries.",
        src: "/images/skilleconomy/skilleconomy-services.jpg",
        image: "/images/ui-2x/Skilconomy Services@2x.jpg",
        image1x: "/images/skilleconomy/skilleconomy-services.jpg",
        alt: "Skilconomy Digital Services Platform",
      },
      {
        id: "skilconomy-training",
        title: "Skills Development Platform",
        caption:
          "A programme and cohort discovery experience supporting prospective learners through programme exploration, applications, and the admission journey.",
        src: "/images/skilleconomy/skilleconomy-training.jpg",
        image: "/images/ui-2x/Skilconomy Training@2x.jpg",
        image1x: "/images/skilleconomy/skilleconomy-training.jpg",
        alt: "Skilconomy Training Platform",
      },
      {
        id: "skilconomy-labs",
        title: "Labs Venture Protocol (SkillRun)",
        caption:
          "Follow-up labs venture blueprint detailing core telemetry pipelines, deterministic execution kernel, QA scenarios, and sandbox specs.",
        src: "/images/skilleconomy/skilleconomy-labs-detail.jpg",
        image: "/images/skilleconomy/skilleconomy-labs-detail.jpg",
        image1x: "/images/skilleconomy/skilleconomy-labs-detail.jpg",
        alt: "Skilconomy Labs Venture Detail",
      },
      {
        id: "skilconomy-insights",
        title: "Technical Insights & Architecture",
        caption:
          "Editorial technical insight page featuring runtime architecture schematics and systemic execution frameworks.",
        src: "/images/skilleconomy/skilleconomy-insights-detail.jpg",
        image: "/images/skilleconomy/skilleconomy-insights-detail.jpg",
        image1x: "/images/skilleconomy/skilleconomy-insights-detail.jpg",
        alt: "Skilconomy Technical Insights Detail",
      },
    ],
  },
  {
    id: "skileman",
    title: "Skileman App",
    name: "Skileman Skill Platform",
    client: "Skileman",
    category: "UI/UX Design",
    type: "uiux",
    domainTags: ["Marketplace", "App"],
    mockupType: "mobile-dual",
    imgSrc: "/images/ui-2x/SFeed - Home page Screen@2x.png",
    secondaryImgSrc: "/images/ui-2x/Matching engine(searching)@2x.png",
    mockUrl: "figma.com/@skileman-platform",
    tagline: "Connecting Skills to Opportunities.",
    subheadline:
      "A Human-Centered Skilled Collaboration Ecosystem Connecting Skilled Professionals, Clients, Projects, and Opportunities.",
    description:
      "Skilled professionals often struggle to access consistent work opportunities and demonstrate their capabilities. Skileman bridges this gap by helping professionals showcase their skills, connect with potential clients, discover opportunities, and participate in meaningful projects.",
    highlights: [
      "Social Jobbing Experience for discovering skilled professionals, work opportunities, and community activity",
      "Skills Discovery & Matching Concepts designed to connect client needs with relevant professional capabilities",
      "Professional Identity & Skill Showcase enabling skilled people to demonstrate their expertise, work, and value",
    ],
    tags: ["Figma", "Mobile UI/UX", "Mobile Design System", "Prototyping"],
    screens: [
      {
        id: "skileman-feed",
        title: "Social Jobbing Feed",
        caption:
          "A community-driven discovery experience showcasing skilled professionals, their activities, capabilities, and opportunities for collaboration.",
        src: "/images/SFeed - Home page Screen.png",
        image: "/images/ui-2x/SFeed - Home page Screen@2x.png",
        image1x: "/images/SFeed - Home page Screen.png",
        alt: "Skileman Social Jobbing Feed Screen",
      },
      {
        id: "skileman-matching",
        title: "Skills Discovery & Matching",
        caption:
          "A skills-focused discovery concept designed to help clients identify professionals whose capabilities align with their needs.",
        src: "/images/Matching engine(searching).png",
        image: "/images/ui-2x/Matching engine(searching)@2x.png",
        image1x: "/images/Matching engine(searching).png",
        alt: "Skileman Skills Discovery and Matching Screen",
      },
      {
        id: "skileman-booking",
        title: "Service Discovery & Booking",
        caption:
          "A guided experience for exploring service categories, discovering professionals, and initiating engagement for work opportunities.",
        src: "/images/Booking Onboarding.png",
        image: "/images/ui-2x/Booking Onboarding@2x.png",
        image1x: "/images/Booking Onboarding.png",
        alt: "Skileman Service Discovery and Booking Screen",
      },
      {
        id: "skileman-choice",
        title: "Skileman Choice",
        caption:
          "A short-form visual showcase concept allowing skilled professionals to demonstrate their work, practical abilities, and craft.",
        src: "/images/Choice video.png",
        image: "/images/ui-2x/Choice video@2x.png",
        image1x: "/images/Choice video.png",
        alt: "Skileman Choice Skill Showcase Screen",
      },
      {
        id: "skileman-onboarding",
        title: "Onboarding Experience",
        caption:
          "A welcoming mobile onboarding experience introducing Skileman's vision of connecting skilled people with clients and opportunities.",
        src: "/images/Onboarding-Splash Screen.png",
        image: "/images/ui-2x/Onboarding-Splash Screen@2x.png",
        image1x: "/images/Onboarding-Splash Screen.png",
        alt: "Skileman Onboarding Screen",
      },
    ],
  },
  {
    id: "shaarix",
    title: "Shaarix Platform",
    name: "Shaarix Human-Value Platform",
    client: "Shaarix Ecosystem",
    category: "UI/UX Design",
    type: "uiux",
    domainTags: ["Fintech", "App"],
    mockupType: "mobile-dual",
    imgSrc: "/images/ui-2x/Dashboard-Home@2x.png",
    secondaryImgSrc: "/images/ui-2x/Share tag@2x.png",
    mockUrl: "shaarix.app",
    tagline: "Human Value. Shared Participation. Collective Growth.",
    subheadline:
      "The Human Value, Project Participation, and Revenue Distribution Platform of the Skilconomy Ecosystem.",
    description:
      "Shaarix provides a structured human-value and project-participation framework within the Skilconomy ecosystem—tracking participation units (RU, VU, SU, HVC), revenue generated through ecosystem activities, and transparent revenue allocation.",
    highlights: [
      "Human Value Contribution (HVC) Framework for recognizing contributions within the ecosystem",
      "Project Participation Architecture using RU, VU, and SU participation units",
      "Revenue Tracking & Distribution connecting generated ecosystem revenue with eligible participant allocations",
    ],
    tags: ["Figma", "Fintech", "Mobile UI/UX", "Revenue Tracking"],
    screens: [
      {
        id: "shaarix-dashboard",
        title: "Human Value & Revenue Dashboard",
        caption:
          "A centralized overview of participation, human-value contributions, project units, and revenue distribution information.",
        src: "/images/Dashboard-Home.png",
        image: "/images/ui-2x/Dashboard-Home@2x.png",
        image1x: "/images/Dashboard-Home.png",
        alt: "Shaarix Human Value and Revenue Dashboard",
      },
      {
        id: "shaarix-sharetag",
        title: "ShareTag Identity",
        caption:
          "A unique identity concept designed to associate participants with their contributions and participation across the ecosystem.",
        src: "/images/Share tag.png",
        image: "/images/ui-2x/Share tag@2x.png",
        image1x: "/images/Share tag.png",
        alt: "Shaarix ShareTag Identity Creation Screen",
      },
      {
        id: "shaarix-auth",
        title: "Account Access & Onboarding",
        caption:
          "A structured account access experience introducing participants to the Shaarix human-value and project-participation environment.",
        src: "/images/Auth Options.png",
        image: "/images/ui-2x/Auth Options@2x.png",
        image1x: "/images/Auth Options.png",
        alt: "Shaarix Authentication and Onboarding Screen",
      },
      {
        id: "shaarix-splash",
        title: "Brand Introduction",
        caption:
          "A visual introduction to Shaarix and its role in recognizing human value, enabling project participation, and supporting revenue distribution.",
        src: "/images/Onboarding Splash.png",
        image: "/images/ui-2x/Onboarding Splash@2x.png",
        image1x: "/images/Onboarding Splash.png",
        alt: "Shaarix Brand Splash Screen",
      },
    ],
  },
  {
    id: "betternship",
    title: "Betternship Portal",
    name: "Betternship Recruiter System",
    client: "Talent Acquisition Platform",
    category: "UI/UX Design",
    type: "uiux",
    domainTags: ["SaaS", "HR Tech"],
    mockupType: "tablet",
    imgSrc: "/Dashboard2.png",
    secondaryImgSrc: "/Contract Recruiter Page.png",
    link: "https://www.figma.com/design/zRR9fCYYANK2CAkterULb8/Betternship-recruiter-page",
    mockUrl: "betternship.io",
    tagline: "Streamlined Hiring. Intelligent Pipelines.",
    subheadline:
      "Automated candidate matching, commission telemetry, and recruiter pipeline workspace.",
    description:
      "Automated candidate matching and internship management platform built for modern recruiters and ambitious talent—featuring earnings telemetry, sourced-to-interviewing Kanban pipelines, and contract recruiter tracking.",
    highlights: [
      "Unified KPI strip for total earnings, open roles, placement success rate, and pending payouts",
      "Visual candidate pipeline stages across Sourced, Submitted, and Interviewing cohorts",
      "Dedicated contract recruiter marketplace and opportunity feed",
    ],
    tags: ["Figma", "SaaS Dashboard", "Design System", "Recruitment"],
    screens: [
      {
        id: "betternship-dashboard",
        title: "Recruiter Dashboard",
        caption:
          "Centralized talent metrics, candidate pipeline cards, and recent job opportunities.",
        src: "/Dashboard2.png",
        image: "/Dashboard2.png",
        image1x: "/Dashboard2.png",
        alt: "Betternship Recruiter Portal Overview",
      },
      {
        id: "betternship-contracts",
        title: "Contract Recruiter Management",
        caption:
          "Dedicated workspace for managing external contract recruiters, active requisitions, and payouts.",
        src: "/Contract Recruiter Page.png",
        image: "/Contract Recruiter Page.png",
        image1x: "/Contract Recruiter Page.png",
        alt: "Betternship Contract Recruiter Management Screen",
      },
    ],
  },
  {
    id: "healthcare",
    title: "BioResearch Pro",
    name: "BioResearch Pro – Clinical Study Manager",
    client: "HealthTech Systems",
    category: "UI/UX Design",
    type: "uiux",
    domainTags: ["HealthTech", "SaaS"],
    mockupType: "desktop",
    imgSrc: "/Dashboard.png",
    secondaryImgSrc: "/Analytics & Trends.png",
    link: "https://www.figma.com/design/K4zgLwzg3BJRt56IwS7LHt/Healthcare-research-web-app",
    mockUrl: "bioresearch.health",
    tagline: "Precision Clinical Telemetry.",
    subheadline:
      "Clinical research operations, participant tracking, and automated outcomes reporting.",
    description:
      "Enterprise clinical study management platform designed for fast-paced hospital research staff—consolidating trial recruitment metrics, participant data grids, protocol reviews, and predictive institutional analytics.",
    highlights: [
      "Institutional dashboard tracking active clinical studies, participant counts, and recruitment velocity",
      "Study catalog directory, detailed protocol inspection, and high-density participant data grid",
      "Automated report generator and predictive retention/outcomes trends visualizer",
    ],
    tags: ["Figma", "HealthTech", "Data Visualization", "Enterprise SaaS"],
    screens: [
      {
        id: "bio-dashboard",
        title: "Clinical Overview Dashboard",
        caption:
          "High-clarity monitoring center for active trials, ongoing recruitment, and recent protocol activity.",
        src: "/Dashboard.png",
        image: "/Dashboard.png",
        image1x: "/Dashboard.png",
        alt: "BioResearch Pro Clinical Dashboard",
      },
      {
        id: "bio-catalog",
        title: "Study Catalog Directory",
        caption:
          "Searchable registry of multi-department clinical research trials and active protocols.",
        src: "/Study Catalog.png",
        image: "/Study Catalog.png",
        image1x: "/Study Catalog.png",
        alt: "BioResearch Pro Study Catalog",
      },
      {
        id: "bio-detail",
        title: "Study Detail Overview",
        caption:
          "Focused protocol view with cohort milestones, investigators, and enrollment targets.",
        src: "/Study Detail Overview.png",
        image: "/Study Detail Overview.png",
        image1x: "/Study Detail Overview.png",
        alt: "BioResearch Pro Study Detail View",
      },
      {
        id: "bio-participants",
        title: "Participant Data Grid",
        caption:
          "Structured participant telemetry table with screening status and compliance filters.",
        src: "/Participant Data Grid.png",
        image: "/Participant Data Grid.png",
        image1x: "/Participant Data Grid.png",
        alt: "BioResearch Pro Participant Data Grid",
      },
      {
        id: "bio-reports",
        title: "Report Generator",
        caption:
          "Automated institutional report builder for regulatory and trial outcomes exports.",
        src: "/Report Generator.png",
        image: "/Report Generator.png",
        image1x: "/Report Generator.png",
        alt: "BioResearch Pro Report Generator",
      },
      {
        id: "bio-analytics",
        title: "Analytics & Trends",
        caption:
          "Predictive enrollment trends, cohort retention curves, and departmental insights.",
        src: "/Analytics & Trends.png",
        image: "/Analytics & Trends.png",
        image1x: "/Analytics & Trends.png",
        alt: "BioResearch Pro Analytics and Trends",
      },
    ],
  },
];

export const ENGINEERING_PROJECTS = [
  {
    id: "savvyshopper",
    imgSrc: "/savvyshopper.png",
    category: "Frontend Development",
    type: "frontend",
    title: "SavvyShopper E-Commerce",
    client: "Modern Retail",
    description:
      "An e-commerce accessories platform featuring seamless product filtering, interactive cart state, and fluid animations powered by Motion.",
    link: "https://savvyshopper.netlify.app/",
    mockUrl: "savvyshopper.netlify.app",
    tags: ["React", "TailwindCSS", "Framer Motion", "Netlify"],
  },
  {
    id: "data-dashboard",
    imgSrc: "/data-dashboard.png",
    category: "Frontend Development",
    type: "frontend",
    title: "AI Analytics Dashboard",
    client: "Data Analytics Platform",
    description:
      "Integrated external analytics APIs to build a real-time data dashboard with interactive visualizers, metric cards, and responsive controls.",
    link: "https://data-dashboard-henna-nu.vercel.app/",
    mockUrl: "data-dashboard-henna-nu.vercel.app",
    tags: ["React", "Analytics API", "Recharts", "TailwindCSS"],
  },
  {
    id: "event-website",
    imgSrc: "/monkevents.png",
    category: "Frontend Development",
    type: "frontend",
    title: "Monks Event — Tech Conference",
    client: "Monks Event",
    description:
      "A bold event website for a three-day technology conference, bringing its speakers, schedule, ticket information, and event atmosphere together.",
    link: "https://monkevent.netlify.app/",
    mockUrl: "monkevent.netlify.app",
    tags: ["React", "TailwindCSS", "Framer Motion", "Netlify"],
  },
  {
    id: "ai-content-studio",
    imgSrc: "/aicontent.png",
    category: "Frontend Development",
    type: "frontend",
    title: "AI Content Studio",
    client: "Apexium Technologies Ltd.",
    description:
      "A context-aware AI workspace for creating marketing copy, social posts, campaign ideas, and long-form content with multi-model selection and prompt workflows.",
    link: "https://apexium-ai-content-studio-phi.vercel.app/",
    mockUrl: "apexium-ai-content-studio-phi.vercel.app",
    tags: ["Next.js", "Tailwind CSS", "Multi-Model AI", "Prompt Templates", "Vercel"],
  },
  {
    id: "audiophile",
    imgSrc: "/audiophile.png",
    category: "Frontend Development",
    type: "frontend",
    title: "Audiophile E-Commerce Store",
    client: "Audio Hardware Retail",
    description:
      "Multi-page premium audio equipment storefront featuring category showcases, product galleries, interactive checkout flow, and responsive layout.",
    link: "https://audicommerce.netlify.app/",
    mockUrl: "audicommerce.netlify.app",
    tags: ["React", "TailwindCSS", "E-Commerce", "Netlify"],
  },
  {
    id: "ticketrax",
    imgSrc: "/ticketrax.png",
    category: "Frontend Development",
    type: "frontend",
    title: "Ticketrax Event Ticketing",
    client: "Event Management App",
    description:
      "Ticket management and event operations web application built with structured workflows for issue tracking, status prioritization, and metrics overview.",
    link: "https://ticketrax-vue.netlify.app/",
    mockUrl: "ticketrax-vue.netlify.app",
    tags: ["Vue.js", "TailwindCSS", "State Management", "Netlify"],
  },
  {
    id: "nexus-multitenant-saas-api",
    imgSrc: "/Multitenant SaaS API.png",
    category: "Backend Development",
    type: "backend",
    title: "Nexus - Multi-Tenant SaaS API",
    client: "Enterprise SaaS Infrastructure",
    description:
      "Scalable multi-tenant SaaS REST API featuring tenant isolation, organization management, JWT authentication, RBAC, customer CRM, subscription billing, and Swagger documentation.",
    link: "https://multi-tenant-saas-business-management-api.onrender.com/docs/",
    mockUrl: "multi-tenant-saas-business-management-api.onrender.com/docs",
    tags: ["Node.js", "TypeScript", "Express.js", "PostgreSQL", "Prisma", "Redis", "Swagger API", "Docker"],
  },
  {
    id: "commercex-ecommerce-api",
    imgSrc: "/Ecommerce API.png",
    category: "Backend Development",
    type: "backend",
    title: "CommerceX - Enterprise E-commerce API",
    client: "E-commerce Backend Infrastructure",
    description:
      "Enterprise-grade e-commerce REST API featuring product catalog management, shopping carts, pessimistic inventory reservations, Paystack & Flutterwave payments, and BullMQ workers.",
    link: "https://ecommerce-api-platform.onrender.com/api/docs/",
    mockUrl: "ecommerce-api-platform.onrender.com/api/docs",
    tags: ["Node.js", "TypeScript", "Express.js", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Paystack", "Docker"],
  },
  {
    id: "library-management-api",
    imgSrc: "/library management RestAPI.png",
    category: "Backend Development",
    type: "backend",
    title: "Library Management System API",
    client: "Backend Infrastructure",
    description:
      "Comprehensive RESTful API for resource cataloging, member subscriptions, JWT authentication, and borrowing workflows with interactive Swagger documentation.",
    link: "https://library-management-api-xaum.onrender.com/api-docs/",
    mockUrl: "library-management-api-xaum.onrender.com/api-docs",
    tags: ["Node.js", "Express", "REST API", "JWT Auth", "MongoDB", "Swagger API"],
  },
  {
    id: "helpliq",
    imgSrc: "/helpliq.png",
    category: "Fullstack Development",
    type: "fullstack",
    title: "Helpliq AI Support & Lead Bot",
    client: "AI Customer Support",
    description:
      "High-performance, multi-tenant AI SaaS application and embeddable chat widget for automated FAQ responses, analytics tracking, and customer lead capture.",
    link: "https://helpliq.vercel.app/",
    mockUrl: "helpliq.vercel.app",
    tags: ["React", "TailwindCSS", "AI SaaS", "Supabase", "PostgreSQL", "Vercel"],
  },
];

export const ALL_PORTFOLIO_PROJECTS = [
  ...UIUX_SHOWCASE_PROJECTS,
  ...ENGINEERING_PROJECTS,
];

export const PORTFOLIO_CATEGORIES = [
  { id: "all", label: "All Works" },
  { id: "uiux", label: "UI/UX Design" },
  { id: "frontend", label: "Frontend Development" },
  { id: "backend", label: "Backend Development" },
  { id: "fullstack", label: "Fullstack Development" },
];

