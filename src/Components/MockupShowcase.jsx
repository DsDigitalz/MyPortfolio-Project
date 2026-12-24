import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Sparkles,
  Layers,
  Maximize2,
  X,
  Download,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import MacBookFrame from "./Mockups/MacBookFrame";
import IPhoneFrame from "./Mockups/IPhoneFrame";
import { useTheme } from "./ThemeContext";

/** Prefer integer zoom steps that stay readable without soft browser upscaling. */
const ZOOM_MIN = 0.25;
const ZOOM_MAX = 3;
const ZOOM_STEP = 0.25;
/** Cap automatic fit upscale so 1x mobile exports stay reasonably sharp on retina. */
const FIT_UPSCALE_CAP = 2;

const CRISP_IMG_STYLE = {
  imageRendering: "auto",
  WebkitBackfaceVisibility: "hidden",
  backfaceVisibility: "hidden",
  transform: "translateZ(0)",
};

function screenSrcSet(screen) {
  if (!screen?.image1x || !screen?.image) return undefined;
  return `${screen.image1x} 1x, ${screen.image} 2x`;
}

/** Concise domain pills shown on the title row matching the editorial gallery style. */
const DOMAIN_PILLS = {
  nexora: ["SaaS", "Analytics"],
  skilconomy: ["EdTech", "Platform"],
  skileman: ["Marketplace", "App"],
  shaarix: ["Fintech", "App"],
};

/**
 * Art-directed realistic hardware composition inside each neutral studio mockup stage.
 * Uses the project's actual UI screens without altering colors or cropping mobile apps.
 */
function DeviceMockupStage({ app }) {
  const primary = app.screens[0];
  const secondary = app.screens[1] || app.screens[0];
  const isMobile = app.deviceType === "iphone";

  if (isMobile) {
    return (
      <div className="pointer-events-none relative flex h-full w-full items-center justify-center px-6 pt-5 pb-2">
        <div className="relative flex w-full max-w-[330px] items-center justify-center sm:max-w-[380px]">
          {/* Secondary Angled Smartphone (Back / Right) */}
          <div className="w-[41%] translate-x-7 translate-y-5 rotate-[8deg] opacity-95 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-9 group-hover:rotate-[10deg]">
            <div className="overflow-hidden">
              <IPhoneFrame
                src={secondary.image}
                alt={secondary.alt}
                isAutoScrolling={false}
              />
            </div>
          </div>

          {/* Primary Hero Smartphone (Front / Left) */}
          <div className="relative z-10 w-[45%] -translate-x-9 -translate-y-1 -rotate-[5deg] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-11 group-hover:-rotate-[3deg] group-hover:scale-[1.03]">
            <div className="overflow-hidden">
              <IPhoneFrame
                src={primary.image}
                alt={primary.alt}
                isAutoScrolling={false}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Landscape desktop / laptop SaaS composition with overlapping secondary tablet screen
  const overlapScreen =
    app.id === "skilconomy" && app.screens[2] ? app.screens[2] : secondary;

  return (
    <div className="pointer-events-none relative flex h-full w-full items-center justify-center px-5 py-5 sm:px-8 sm:py-6">
      <div className="relative flex w-full max-w-[460px] items-center justify-center">
        {/* Primary MacBook Frame */}
        <div className="w-[88%] -translate-x-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] group-hover:-translate-y-0.5">
          <MacBookFrame
            src={primary.image}
            alt={primary.alt}
            isAutoScrolling={false}
          />
        </div>

        {/* Overlapping Secondary Display Tablet */}
        {overlapScreen && (
          <div className="absolute -right-1 bottom-2 z-10 w-[42%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 group-hover:-translate-y-1 group-hover:scale-[1.04] sm:-right-2">
            <div className="rounded-[12px] border border-white/15 bg-gradient-to-b from-[#2f323b] via-[#191b22] to-[#0d0e12] p-[4px] shadow-[0_20px_45px_-10px_rgba(0,0,0,0.75)] sm:rounded-[15px] sm:p-[6px]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-black bg-[#08090d] sm:rounded-[10px]">
                <img
                  src={overlapScreen.image1x || overlapScreen.image}
                  srcSet={screenSrcSet(overlapScreen)}
                  alt={overlapScreen.alt}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover object-top"
                  style={CRISP_IMG_STYLE}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MockupShowcase() {
  const { isDarkMode } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const theme = isDarkMode
    ? {
      section: "bg-gradient-to-b from-[#0b0f17] via-[#0f172a] to-[#080c14] text-slate-100 border-slate-800/80",
      badge: "bg-slate-800/60 border-slate-700/60 text-slate-300",
      heading: "text-white",
      headingAccent: "text-slate-300",
      body: "text-slate-400",
      controls: "bg-[#111827]/80 border-slate-800",
      activeControl: "bg-slate-100 text-slate-900",
      inactiveControl: "bg-slate-800/40 text-slate-400 hover:text-white hover:bg-slate-800/80 border-slate-700/40",
      activeScroll: "bg-slate-700/50 border-slate-600 text-slate-100",
      inactiveScroll: "bg-slate-800/40 border-slate-700/50 text-slate-400 hover:text-white",
      card: "bg-[#0e1422]/80 border-slate-800",
      divider: "border-slate-800/80",
      muted: "text-slate-400",
      title: "text-white",
      panel: "bg-slate-900/60 border-slate-800",
      panelLabel: "text-slate-500",
      panelText: "text-slate-300",
      chip: "bg-slate-900/90 border-slate-800 text-slate-300",
      action: "bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white border-slate-700/60",
      lightbox: "bg-[#0d131f] border-slate-800",
      lightboxHeader: "bg-[#111827]/80 border-slate-800",
      lightboxBadge: "bg-slate-800 text-slate-300 border-slate-700/50",
      lightboxControls: "bg-slate-900 border-slate-800",
      lightboxButton: "text-slate-400 hover:text-white hover:bg-slate-800",
      lightboxViewport: "bg-[#090d15]",
      lightboxLink: "bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700",
    }
    : {
      section: "bg-gradient-to-b from-stone-50 via-white to-stone-100 text-slate-900 border-stone-200",
      badge: "bg-white/80 border-slate-200 text-slate-700",
      heading: "text-slate-950",
      headingAccent: "text-slate-600",
      body: "text-slate-600",
      controls: "bg-white/85 border-slate-200",
      activeControl: "bg-slate-900 text-white",
      inactiveControl: "bg-slate-100 text-slate-600 hover:text-slate-950 hover:bg-slate-200 border-slate-200",
      activeScroll: "bg-slate-200 border-slate-300 text-slate-900",
      inactiveScroll: "bg-white border-slate-300 text-slate-600 hover:text-slate-950",
      card: "bg-white/85 border-slate-200",
      divider: "border-slate-200",
      muted: "text-slate-600",
      title: "text-slate-950",
      panel: "bg-slate-50 border-slate-200",
      panelLabel: "text-slate-500",
      panelText: "text-slate-700",
      chip: "bg-white border-slate-200 text-slate-700",
      action: "bg-slate-100 hover:bg-slate-200 text-slate-800 hover:text-slate-950 border-slate-300",
      lightbox: "bg-white border-slate-200",
      lightboxHeader: "bg-slate-50 border-slate-200",
      lightboxBadge: "bg-slate-100 text-slate-700 border-slate-200",
      lightboxControls: "bg-slate-100 border-slate-200",
      lightboxButton: "text-slate-600 hover:text-slate-950 hover:bg-slate-200",
      lightboxViewport: "bg-slate-100",
      lightboxLink: "bg-slate-100 text-slate-700 hover:text-slate-950 hover:bg-slate-200",
    };
  // 3 Featured UI/UX Applications
  const applications = [
    {
      id: "nexora",
      name: "Nexora Business Intelligence Dashboard",
      client: "SaaS Business Intelligence",
      tagline: "Clear insights. Confident decisions.",
      subheadline:
        "A unified workspace for understanding revenue, customers, transactions, and subscriptions.",
      category: "UIUX Design",
      deviceType: "macbook",
      accentColor: "from-violet-500/20 to-indigo-500/10",
      accentBorder: "border-violet-500/30",
      pillColor: "bg-violet-500/10 text-violet-300 border-violet-500/20",
      description:
        "Business owners often have to switch between disconnected tools to understand revenue, customer behavior, and subscription health. Nexora brings those signals together so teams can make informed decisions without losing the bigger picture.",
      highlights: [
        "At-a-glance revenue, profit, customer, and subscription metrics",
        "Customer directory, detailed profiles, and transaction management",
        "Reports, team access, and workspace settings",
      ],
      techStack: ["SaaS Dashboard", "Product Design", "Figma", "Data Visualization"],
      screens: [
        {
          id: "nexora-overview",
          title: "Overview",
          caption:
            "A unified view of revenue, profit, customer growth, subscriptions, and recent transactions.",
          image: "/Nexora/ui-2x/Dashboard Overview@2x.png",
          image1x: "/Nexora/Dashboard Overview.png",
          alt: "Nexora business intelligence dashboard overview",
        },
        {
          id: "nexora-analytics",
          title: "Analytics",
          caption:
            "Business performance trends and customer activity visualized for quick comparison.",
          image: "/Nexora/ui-2x/Analytics@2x.png",
          image1x: "/Nexora/Analytics.png",
          alt: "Nexora analytics dashboard",
        },
        {
          id: "nexora-customers",
          title: "Customers",
          caption:
            "A searchable customer directory with clear account and activity details.",
          image: "/Nexora/ui-2x/Customers@2x.png",
          image1x: "/Nexora/Customers.png",
          alt: "Nexora customer directory",
        },
        {
          id: "nexora-customer-profile",
          title: "Customer Profile",
          caption:
            "A focused customer record bringing profile information and account activity together.",
          image: "/Nexora/ui-2x/Customer Profile@2x.png",
          image1x: "/Nexora/Customer Profile.png",
          alt: "Nexora customer profile dashboard",
        },
        {
          id: "nexora-transactions",
          title: "Transactions",
          caption:
            "Payment records organized by customer, amount, method, and transaction status.",
          image: "/Nexora/ui-2x/Transactions@2x.png",
          image1x: "/Nexora/Transactions.png",
          alt: "Nexora transactions dashboard",
        },
        {
          id: "nexora-subscriptions",
          title: "Subscriptions",
          caption:
            "Subscription plans and account status presented in one management view.",
          image: "/Nexora/ui-2x/Subscriptions@2x.png",
          image1x: "/Nexora/Subscriptions.png",
          alt: "Nexora subscriptions dashboard",
        },
        {
          id: "nexora-reports",
          title: "Reports",
          caption:
            "Business reporting tools for reviewing performance and sharing insights.",
          image: "/Nexora/ui-2x/Reports@2x.png",
          image1x: "/Nexora/Reports.png",
          alt: "Nexora reports dashboard",
        },
        {
          id: "nexora-team",
          title: "Team Management",
          caption: "A team workspace for managing members, roles, and access.",
          image: "/Nexora/ui-2x/Team Management@2x.png",
          image1x: "/Nexora/Team Management.png",
          alt: "Nexora team management dashboard",
        },
        {
          id: "nexora-settings",
          title: "Settings",
          caption:
            "Workspace preferences and account configuration in a dedicated settings area.",
          image: "/Nexora/ui-2x/Settings@2x.png",
          image1x: "/Nexora/Settings.png",
          alt: "Nexora workspace settings",
        },
      ],
    },
    {
      id: "skilconomy",
      name: "Skilconomy Digital Platform",
      client: "Skilconomy Ltd",
      tagline: "Building Skills. Enabling Technology. Creating Opportunities.",
      subheadline:
        "A Digital Ecosystem Connecting Technology Services, Practical Skills Development, and Innovation to Unlock Human Potential and Business Growth.",
      category: "UIUX Design",
      deviceType: "macbook",
      accentColor: "from-blue-500/20 to-cyan-500/10",
      accentBorder: "border-blue-500/30",
      pillColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
      description:
        "Businesses often struggle to access reliable digital solutions, while individuals face fragmented pathways to developing practical technology skills and participating in the digital economy. Skilconomy addresses these challenges through a connected digital platform that brings together business technology services, structured skills training, and innovation initiatives. It creates a foundation where organizations can solve digital challenges, individuals can build relevant capabilities, and emerging opportunities can grow within a wider ecosystem.",
      highlights: [
        "Digital Services Platform for discovering technology solutions and submitting business service requests",
        "Skills Development Platform for programme discovery, cohort applications, admission, and student onboarding",
        "Labs & Innovation Showcase introducing projects, initiatives, and the wider Skilconomy ecosystem",
      ],
      techStack: [
        "Figma",
        "Design Systems",
        "Responsive UI/UX",
        "User Journey Mapping",
        "Interactive Prototyping",
      ],
      screens: [
        {
          id: "skilconomy-core",
          title: "Skilconomy Ecosystem Homepage",
          caption:
            "The central digital entry point introducing Skilconomy's services, training, innovation initiatives, and wider ecosystem vision.",
          image: "images/ui-2x/Skilconomy Homepage@2x.jpg",
          image1x: "images/skilleconomy/skilleconomy-homepage.jpg",
          alt: "Skilconomy Digital Ecosystem Homepage",
        },
        {
          id: "skilconomy-services",
          title: "Digital Services Platform",
          caption:
            "A structured service discovery experience helping businesses explore technology solutions, understand service offerings, and submit enquiries.",
          image: "images/ui-2x/Skilconomy Services@2x.jpg",
          image1x: "images/skilleconomy/skilleconomy-services.jpg",
          alt: "Skilconomy Digital Services Platform",
        },
        {
          id: "skilconomy-training",
          title: "Skills Development Platform",
          caption:
            "A programme and cohort discovery experience supporting prospective learners through programme exploration, applications, and the admission journey.",
          image: "images/ui-2x/Skilconomy Training@2x.jpg",
          image1x: "images/skilleconomy/skilleconomy-training.jpg",
          alt: "Skilconomy Training Platform",
        },
      ],
    },

    {
      id: "skileman",
      name: "Skileman App",
      client: "Skileman",
      tagline: "Connecting Skills to Opportunities.",
      subheadline:
        "A Human-Centered Skilled Collaboration Ecosystem Connecting Skilled Professionals, Clients, Projects, and Opportunities.",
      category: "UIUX Design",
      deviceType: "iphone",
      accentColor: "from-indigo-500/20 to-purple-500/10",
      accentBorder: "border-indigo-500/30",
      pillColor: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
      description:
        "Skilled professionals often struggle to access consistent work opportunities, demonstrate their capabilities, and connect with clients who need their services. At the same time, clients face challenges identifying suitable professionals and building trust before engaging them. Skileman is envisioned as a skilled collaboration ecosystem that bridges this gap by helping professionals showcase their skills, connect with potential clients, discover opportunities, and participate in meaningful projects. It aims to transform human skills into visible, accessible, and economically valuable opportunities.",
      highlights: [
        "Social Jobbing Experience for discovering skilled professionals, work opportunities, and community activity",
        "Skills Discovery & Matching Concepts designed to connect client needs with relevant professional capabilities",
        "Professional Identity & Skill Showcase enabling skilled people to demonstrate their expertise, work, and value",
      ],
      techStack: [
        "Figma",
        "Mobile UI/UX Design",
        "User Journey Mapping",
        "Interactive Prototyping",
        "Mobile Design System",
      ],
      screens: [
        {
          id: "skileman-feed",
          title: "Social Jobbing Feed",
          caption:
            "A community-driven discovery experience showcasing skilled professionals, their activities, capabilities, and opportunities for collaboration.",
          image: "images/ui-2x/SFeed - Home page Screen@2x.png",
          image1x: "images/SFeed - Home page Screen.png",
          alt: "Skileman Social Jobbing Feed Screen",
        },
        {
          id: "skileman-matching",
          title: "Skills Discovery & Matching",
          caption:
            "A skills-focused discovery concept designed to help clients identify professionals whose capabilities align with their needs.",
          image: "images/ui-2x/Matching engine(searching)@2x.png",
          image1x: "images/Matching engine(searching).png",
          alt: "Skileman Skills Discovery and Matching Screen",
        },
        {
          id: "skileman-booking",
          title: "Service Discovery & Booking",
          caption:
            "A guided experience for exploring service categories, discovering professionals, and initiating engagement for work opportunities.",
          image: "images/ui-2x/Booking Onboarding@2x.png",
          image1x: "images/Booking Onboarding.png",
          alt: "Skileman Service Discovery and Booking Screen",
        },
        {
          id: "skileman-choice",
          title: "Skileman Choice",
          caption:
            "A short-form visual showcase concept allowing skilled professionals to demonstrate their work, practical abilities, and craft.",
          image: "images/ui-2x/Choice video@2x.png",
          image1x: "images/Choice video.png",
          alt: "Skileman Choice Skill Showcase Screen",
        },
        {
          id: "skileman-onboarding",
          title: "Onboarding Experience",
          caption:
            "A welcoming mobile onboarding experience introducing Skileman's vision of connecting skilled people with clients and opportunities.",
          image: "images/ui-2x/Onboarding-Splash Screen@2x.png",
          image1x: "images/Onboarding-Splash Screen.png",
          alt: "Skileman Onboarding Screen",
        },
      ],
    },

    {
      id: "shaarix",
      name: "Shaarix Platform",
      client: "Shaarix Ecosystem",
      tagline: "Human Value. Shared Participation. Collective Growth.",
      subheadline:
        "The Human Value, Project Participation, and Revenue Distribution Platform of the Skilconomy Ecosystem.",
      category: "UIUX Design",
      deviceType: "iphone",
      accentColor: "from-emerald-500/20 to-teal-500/10",
      accentBorder: "border-emerald-500/30",
      pillColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
      description:
        "Human contributions create value across businesses, projects, and collaborative ecosystems, yet the people who contribute do not always have clear visibility into how that value is recognized, tracked, or shared. Shaarix is designed to address this through a structured human-value and project-participation framework within the Skilconomy ecosystem. It provides a way to represent participation, track revenue generated through ecosystem activities, and support transparent revenue distribution among eligible contributors. While Skileman creates opportunities for skilled professionals to deliver value, Shaarix focuses on tracking and distributing the revenue generated from qualifying ecosystem activities.",
      highlights: [
        "Human Value Contribution (HVC) Framework for representing and recognizing contributions within the ecosystem",
        "Project Participation Architecture using RU, VU, and SU participation units",
        "Revenue Tracking & Distribution Framework connecting generated ecosystem revenue with eligible participant allocations",
      ],
      techStack: [
        "Figma",
        "Mobile UI/UX Design",
        "Human Value Design System",
        "Revenue Tracking Interfaces",
        "Interactive Prototyping",
      ],
      screens: [
        {
          id: "shaarix-dashboard",
          title: "Human Value & Revenue Dashboard",
          caption:
            "A centralized overview of participation, human-value contributions, project units, and revenue distribution information.",
          image: "images/ui-2x/Dashboard-Home@2x.png",
          image1x: "images/Dashboard-Home.png",
          alt: "Shaarix Human Value and Revenue Dashboard",
        },
        {
          id: "shaarix-sharetag",
          title: "ShareTag Identity",
          caption:
            "A unique identity concept designed to associate participants with their contributions and participation across the ecosystem.",
          image: "images/ui-2x/Share tag@2x.png",
          image1x: "images/Share tag.png",
          alt: "Shaarix ShareTag Identity Creation Screen",
        },
        {
          id: "shaarix-auth",
          title: "Account Access & Onboarding",
          caption:
            "A structured account access experience introducing participants to the Shaarix human-value and project-participation environment.",
          image: "images/ui-2x/Auth Options@2x.png",
          image1x: "images/Auth Options.png",
          alt: "Shaarix Authentication and Onboarding Screen",
        },
        {
          id: "shaarix-splash",
          title: "Brand Introduction",
          caption:
            "A visual introduction to Shaarix and its role in recognizing human value, enabling project participation, and supporting revenue distribution.",
          image: "images/ui-2x/Onboarding Splash@2x.png",
          image1x: "images/Onboarding Splash.png",
          alt: "Shaarix Brand Splash Screen",
        },
      ],
    },
  ];


  const activeFilter = "all";
  const [selectedScreens, setSelectedScreens] = useState({
    skilconomy: 0,
    skileman: 0,
    shaarix: 0,
  });
  const [selectedApp, setSelectedApp] = useState(null);
  const [modalScreenIndex, setModalScreenIndex] = useState(0);
  const isAutoScrolling = false;
  const [lightboxScreen, setLightboxScreen] = useState(null);
  const [zoomScale, setZoomScale] = useState(1);
  const [lightboxNatural, setLightboxNatural] = useState({ width: 0, height: 0, density: 1 });
  const lightboxViewportRef = useRef(null);

  const openLightbox = (screen) => {
    setLightboxNatural({ width: 0, height: 0, density: 1 });
    setZoomScale(1);
    setLightboxScreen(screen);
  };

  const lightboxDensity = (screen, naturalWidth) => {
    if (screen?.image1x) return 2;
    if (typeof screen?.image === "string" && screen.image.includes("@2x")) return 2;
    // Treat very wide desktop captures as 1x; tiny phone exports stay 1x unless marked @2x.
    return naturalWidth >= 1000 ? 1 : 1;
  };

  const handleLightboxImageLoad = (event) => {
    const { naturalWidth, naturalHeight } = event.currentTarget;
    const density = lightboxDensity(lightboxScreen, naturalWidth);
    setLightboxNatural({ width: naturalWidth, height: naturalHeight, density });

    const viewport = lightboxViewportRef.current;
    if (!viewport || !naturalWidth || !naturalHeight) return;

    // Zoom 100% = design CSS pixels (natural / density) so @2x assets stay sharp on retina.
    const baseW = naturalWidth / density;
    const baseH = naturalHeight / density;
    const availableW = Math.max(viewport.clientWidth - 48, 120);
    const availableH = Math.max(viewport.clientHeight - 48, 120);
    const fitWidth = availableW / baseW;
    const fitHeight = availableH / baseH;
    // Tall full-page captures: fit width and scroll vertically (avoid horizontal overflow).
    const isTallPage = baseH / baseW > 1.6;
    const fit = isTallPage ? fitWidth : Math.min(fitWidth, fitHeight);
    const upscaleCap = density === 1 && naturalWidth < 500 ? FIT_UPSCALE_CAP : 1;
    const capped = Math.min(fit, upscaleCap);
    // Keep precise fit — don't snap to 1 when rounding would collapse very small ratios.
    let nextZoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, capped));
    const snapped = Math.round(nextZoom / ZOOM_STEP) * ZOOM_STEP;
    if (snapped >= ZOOM_MIN && Math.abs(snapped - nextZoom) <= ZOOM_STEP / 2) {
      nextZoom = snapped;
    }
    setZoomScale(+nextZoom.toFixed(2));
  };

  const lightboxDisplayWidth =
    lightboxNatural.width > 0
      ? Math.round((lightboxNatural.width / (lightboxNatural.density || 1)) * zoomScale)
      : null;

  const filteredApps =
    activeFilter === "all"
      ? applications
      : applications.filter((app) => app.id === activeFilter);

  const handleSelectScreen = (appId, screenIndex) => {
    setSelectedScreens((prev) => ({
      ...prev,
      [appId]: screenIndex,
    }));
  };

  const modalScreen = selectedApp?.screens[modalScreenIndex];

  useEffect(() => {
    if (!selectedApp && !lightboxScreen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedApp, lightboxScreen]);

  useEffect(() => {
    if (!selectedApp) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (lightboxScreen) {
          setLightboxScreen(null);
        } else {
          setSelectedApp(null);
        }
      } else if (event.key === "ArrowRight") {
        setModalScreenIndex((index) => (index + 1) % selectedApp.screens.length);
      } else if (event.key === "ArrowLeft") {
        setModalScreenIndex(
          (index) => (index - 1 + selectedApp.screens.length) % selectedApp.screens.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedApp, lightboxScreen]);

  return (
    <div

    >
      {/* Studio Lighting Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Overhead Crisp Softbox Light */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[75rem] h-[40rem] pointer-events-none opacity-80"
          style={{
            background:
              "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(203, 213, 225, 0.12) 0%, rgba(148, 163, 184, 0.04) 50%, transparent 80%)",
          }}
        />

        {/* Subtle Matte Architectural Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Bottom Slate Floor Bounce */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[65rem] h-[22rem] pointer-events-none opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 60% 30% at 50% 100%, rgba(30, 41, 59, 0.6) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto z-10">


        {/* Featured Applications Gallery (Art-Directed Device Mockups) */}
        {activeFilter === "all" ? (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
            {applications.map((app, appIdx) => {
              const domainPills = DOMAIN_PILLS[app.id] || [];
              return (
                <motion.article
                  key={app.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.65,
                    delay: shouldReduceMotion ? 0 : (appIdx % 2) * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col"
                >
                  {/* Standalone Neutral Studio Mockup Stage (No Boxed Card Around Text) */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedApp(app);
                      setModalScreenIndex(0);
                    }}
                    aria-label={`Open ${app.name} mockup showcase`}
                    className={`relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-2xl border text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 sm:rounded-3xl ${
                      isDarkMode
                        ? "border-white/10 bg-[#14161c] hover:border-white/25 focus-visible:ring-white/40"
                        : "border-black/10 bg-[#e7e8eb] hover:border-black/25 focus-visible:ring-black/40"
                    }`}
                  >
                    {/* Soft Overhead Studio Light Bounce */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: isDarkMode
                          ? "radial-gradient(ellipse 80% 60% at 50% 15%, rgba(255,255,255,0.065) 0%, transparent 72%)"
                          : "radial-gradient(ellipse 80% 60% at 50% 15%, rgba(255,255,255,0.8) 0%, transparent 72%)",
                      }}
                    />

                    {/* Hardware Device Composition */}
                    <div className="relative z-10 h-full w-full">
                      <DeviceMockupStage app={app} />
                    </div>

                    {/* Subtle Top-Right Hover Arrow Indicator */}
                    <span
                      aria-hidden="true"
                      className={`absolute right-4 top-4 z-20 flex h-9 w-9 scale-90 items-center justify-center rounded-full border opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 ${
                        isDarkMode
                          ? "border-white/20 bg-black/75 text-white shadow-lg shadow-black/50"
                          : "border-black/10 bg-white/90 text-black shadow-md shadow-black/10"
                      }`}
                    >
                      <ArrowUpRight size={15} />
                    </span>
                  </button>

                  {/* Retained Project Information Cleanly Underneath the Mockup Stage */}
                  <div className="mt-4 flex flex-1 flex-col px-1">
                    <span className={`mb-1 block text-[11px] font-mono uppercase tracking-wider ${theme.muted}`}>
                      {app.client}
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedApp(app);
                          setModalScreenIndex(0);
                        }}
                        className={`cursor-pointer text-left text-xl font-bold tracking-tight transition-colors focus-visible:outline-none sm:text-2xl ${theme.title} ${
                          isDarkMode ? "hover:text-gray-200" : "hover:text-slate-700"
                        }`}
                      >
                        {app.name}
                      </button>

                      {domainPills.length > 0 && (
                        <div className="mt-1 flex shrink-0 items-center gap-1.5">
                          {domainPills.map((pill) => (
                            <span
                              key={pill}
                              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                                isDarkMode
                                  ? "border-white/10 bg-white/[0.04] text-gray-300"
                                  : "border-black/10 bg-white text-slate-600 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                              }`}
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <p className={`mt-2.5 line-clamp-3 text-sm leading-relaxed ${theme.body}`}>
                      {app.description}
                    </p>

                    <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
                      {app.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-md border px-2.5 py-0.5 text-[11px] font-medium ${theme.chip}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedApp(app);
                        setModalScreenIndex(0);
                      }}
                      className={`mt-auto flex w-full cursor-pointer items-center justify-between border-t border-dashed pt-4 text-xs font-semibold transition-colors ${theme.divider} ${theme.title}`}
                    >
                      <span>Explore Case Study</span>
                      <ChevronRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="space-y-16 lg:space-y-24">
            {filteredApps.map((app, appIdx) => {
              const currentScreenIdx = selectedScreens[app.id] || 0;
              const currentScreen = app.screens[currentScreenIdx] || app.screens[0];
              const isMacBook = app.deviceType === "macbook";

              return (
                <motion.article
                  key={app.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: appIdx * 0.1 }}
                  className={`relative rounded-3xl p-6 sm:p-10 lg:p-12 border shadow-2xl backdrop-blur-xl overflow-hidden ${theme.card}`}
                >
                  {/* Subtle Ambient Backlight Glow for this card */}

                  {/* Card Header Info */}
                  <div className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b mb-10 ${theme.divider}`}>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${isDarkMode ? app.pillColor : "bg-slate-100 text-slate-700 border-slate-200"}`}>
                          {app.category}
                        </span>
                        <span className={theme.muted}>•</span>
                        <span className={`text-xs font-mono uppercase tracking-widest ${theme.muted}`}>
                          {app.client}
                        </span>
                      </div>

                      <h3 className={`text-2xl sm:text-4xl font-bold tracking-tight ${theme.title}`}>
                        {app.name}
                      </h3>
                    </div>

                    <span className={`font-editorial italic text-base sm:text-xl ${theme.muted}`}>
                      "{app.tagline}"
                    </span>
                  </div>

                  {/* Dual Column Layout: Left Device Mockup / Right High-Impact Brief */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    {/* Left Column: Interactive Apple Device Frame */}
                    <div className={`lg:col-span-7 flex flex-col items-center justify-center ${isMacBook ? "w-full" : "max-w-md mx-auto w-full"}`}>
                      {/* Device Viewport */}
                      <div className="w-full relative flex items-center justify-center min-h-[380px] sm:min-h-[460px]">
                        {isMacBook ? (
                          <div className="w-full max-w-2xl">
                            <MacBookFrame
                              src={currentScreen.image}
                              alt={currentScreen.alt}
                              isAutoScrolling={isAutoScrolling}
                            />
                          </div>
                        ) : (
                          <div className="w-56 sm:w-64">
                            <IPhoneFrame
                              src={currentScreen.image}
                              alt={currentScreen.alt}
                              isAutoScrolling={isAutoScrolling}
                            />
                          </div>
                        )}
                      </div>

                      {/* Screen Switcher Pills */}
                      <div className="mt-8 w-full">
                        <div className={`text-[11px] font-mono uppercase tracking-wider text-center mb-3 ${theme.panelLabel}`}>
                          Switch Active Screen ({currentScreenIdx + 1}/{app.screens.length})
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                          {app.screens.map((screen, sIdx) => {
                            const isSelected = currentScreenIdx === sIdx;
                            return (
                              <button
                                key={screen.id}
                                onClick={() => handleSelectScreen(app.id, sIdx)}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${isSelected
                                  ? "bg-slate-200 text-slate-900 font-semibold shadow-sm scale-105"
                                  : isDarkMode
                                    ? "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
                                    : "bg-white text-slate-600 hover:text-slate-950 hover:bg-slate-100 border border-slate-200"
                                  }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${isSelected
                                    ? "bg-slate-900"
                                    : isDarkMode
                                      ? "bg-slate-500"
                                      : "bg-slate-300"
                                    }`}
                                />
                                <span>{screen.title}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Compelling Brief & UI/UX Highlights */}
                    <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                      {/* Vision Subheadline */}
                      <div>
                        <span className={`text-xs font-mono uppercase tracking-widest block mb-2 ${theme.muted}`}>
                          Product Vision
                        </span>
                        <h4 className={`text-lg sm:text-xl font-bold tracking-tight leading-snug ${theme.heading}`}>
                          {app.subheadline}
                        </h4>
                      </div>

                      {/* 2-Sentence Impact Description */}
                      <div className={`p-5 rounded-2xl border ${theme.panel}`}>
                        <span className={`text-[11px] font-mono uppercase tracking-wider block mb-1.5 ${theme.panelLabel}`}>
                          Problem & Solution
                        </span>
                        <p className={`text-xs sm:text-sm leading-relaxed ${theme.panelText}`}>
                          {app.description}
                        </p>
                      </div>

                      {/* Key UI/UX & Architectural Highlights */}
                      <div>
                        <span className={`text-xs font-mono uppercase tracking-widest block mb-3 ${theme.muted}`}>
                          Key UI/UX Highlights
                        </span>
                        <ul className="space-y-2.5">
                          {app.highlights.map((highlight, hIdx) => (
                            <li
                              key={hIdx}
                              className={`flex items-start gap-2.5 text-xs sm:text-sm ${theme.panelText}`}
                            >
                              <CheckCircle2
                                size={15}
                                className={`${theme.muted} shrink-0 mt-0.5`}
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Core Tech Stack */}
                      <div>
                        <span className={`text-xs font-mono uppercase tracking-widest block mb-2.5 ${theme.muted}`}>
                          Core Tech Stack & Tools
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {app.techStack.map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className={`px-2.5 py-1 rounded-md text-[11px] font-mono border ${theme.chip}`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Full-Screen 4K Inspection CTA */}
                      <div className={`pt-4 border-t flex items-center justify-between ${theme.divider}`}>
                        <div>
                          <span className={`text-xs font-semibold block ${theme.title}`}>
                            {currentScreen.title}
                          </span>
                          <span className={`text-[11px] ${theme.muted}`}>
                            {currentScreen.caption}
                          </span>
                        </div>

                        <button
                          onClick={() => openLightbox(currentScreen)}
                          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-medium transition-all shadow-sm shrink-0 ${theme.action}`}
                        >
                          <Maximize2 size={13} />
                          <span>Inspect</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedApp && modalScreen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedApp(null)}
              className={`absolute inset-0 backdrop-blur-xl ${isDarkMode ? "bg-slate-950/85" : "bg-slate-900/50"}`}
            />

            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="mockup-project-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={(event) => event.stopPropagation()}
              className={`relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border shadow-2xl ${theme.lightbox}`}
            >
              <header className={`flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-7 ${theme.lightboxHeader}`}>
                <div className="min-w-0">
                  <span className={`mb-1 block text-[10px] font-mono uppercase tracking-widest ${theme.muted}`}>
                    {selectedApp.client} · {selectedApp.category}
                  </span>
                  <h2 id="mockup-project-title" className={`text-lg font-bold sm:text-2xl ${theme.heading}`}>
                    {selectedApp.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedApp(null)}
                  aria-label="Close project showcase"
                  className={`shrink-0 rounded-full p-2 transition-colors ${theme.lightboxLink}`}
                >
                  <X size={18} />
                </button>
              </header>

              <div className="overflow-y-auto p-4 sm:p-6 lg:p-8">
                <div className="grid gap-7 lg:grid-cols-[1.4fr_0.8fr] lg:gap-10">
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => openLightbox(modalScreen)}
                      aria-label={`Inspect ${modalScreen.title} at full size`}
                      className={`flex h-[35vh] min-h-56 max-h-[34rem] w-full items-center justify-center overflow-hidden rounded-2xl border p-2 sm:h-[48vh] sm:p-4 ${theme.lightboxViewport} ${theme.divider}`}
                    >
                      <img
                        key={modalScreen.id}
                        src={modalScreen.image}
                        srcSet={screenSrcSet(modalScreen)}
                        alt={modalScreen.alt}
                        className="max-h-full max-w-full h-auto w-auto object-contain"
                        style={CRISP_IMG_STYLE}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        sizes="(max-width: 1024px) 90vw, 640px"
                      />
                    </button>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className={`truncate text-sm font-semibold ${theme.title}`}>
                          {modalScreen.title}
                        </h3>
                        <p className={`mt-1 text-xs leading-relaxed ${theme.muted}`}>
                          {modalScreen.caption}
                        </p>
                      </div>
                      <span className={`shrink-0 text-xs tabular-nums ${theme.muted}`}>
                        {modalScreenIndex + 1} / {selectedApp.screens.length}
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                      {selectedApp.screens.map((screen, index) => (
                        <button
                          key={screen.id}
                          type="button"
                          onClick={() => setModalScreenIndex(index)}
                          aria-pressed={modalScreenIndex === index}
                          aria-label={`Show ${screen.title}`}
                          className={`group overflow-hidden rounded-xl border text-left transition-colors ${modalScreenIndex === index
                            ? "border-slate-400 ring-2 ring-slate-400/30"
                            : theme.divider
                            }`}
                        >
                          <img
                            src={screen.image1x || screen.image}
                            srcSet={screenSrcSet(screen)}
                            alt=""
                            className="aspect-[4/3] w-full bg-slate-900/10 object-cover object-top"
                            style={CRISP_IMG_STYLE}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className={`block truncate px-2 py-1.5 text-[10px] ${theme.muted}`}>
                            {screen.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <p className={`mb-2 text-[10px] font-mono uppercase tracking-widest ${theme.muted}`}>
                        Product overview
                      </p>
                      <p className={`text-sm leading-relaxed ${theme.body}`}>
                        {selectedApp.description}
                      </p>
                    </div>

                    <div>
                      <p className={`mb-3 text-[10px] font-mono uppercase tracking-widest ${theme.muted}`}>
                        Project highlights
                      </p>
                      <ul className={`space-y-3 text-sm leading-relaxed ${theme.body}`}>
                        {selectedApp.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {selectedApp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${theme.chip}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>
        )}
      </AnimatePresence>

      {/* 4K Ultra-Sharp Lightbox Modal */}
      <AnimatePresence>
        {lightboxScreen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxScreen(null)}
              className={`absolute inset-0 backdrop-blur-2xl ${isDarkMode ? "bg-slate-950/90" : "bg-slate-900/40"}`}
            />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className={`relative z-10 max-w-7xl max-h-[94vh] w-full rounded-3xl border overflow-hidden shadow-2xl flex flex-col ${theme.lightbox}`}
            >
              {/* Header / Controls */}
              <div className={`p-4 px-6 border-b flex flex-wrap items-center justify-between gap-4 ${theme.lightboxHeader}`}>
                <div>
                  <h4 className={`text-sm font-bold flex items-center gap-2 ${theme.heading}`}>
                    <span>{lightboxScreen.title}</span>
                    <span className={`text-[11px] font-mono font-normal px-2 py-0.5 rounded border ${theme.lightboxBadge}`}>
                      Native Resolution
                      {lightboxNatural.width
                        ? ` · ${lightboxNatural.width}×${lightboxNatural.height}`
                        : ""}
                    </span>
                  </h4>
                  <p className={`text-xs ${theme.muted}`}>
                    {lightboxScreen.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {/* Zoom Controls — size via width, not CSS transform (avoids soft upscaling) */}
                  <div className={`flex items-center gap-1 border rounded-full p-1 ${theme.lightboxControls}`}>
                    <button
                      onClick={() =>
                        setZoomScale((prev) => Math.max(ZOOM_MIN, +(prev - ZOOM_STEP).toFixed(2)))
                      }
                      className={`p-1.5 rounded-full transition-colors ${theme.lightboxButton}`}
                      title="Zoom Out"
                    >
                      <ZoomOut size={14} />
                    </button>
                    <span className={`text-[11px] font-mono px-2 ${theme.panelText}`}>
                      {Math.round(zoomScale * 100)}%
                    </span>
                    <button
                      onClick={() =>
                        setZoomScale((prev) => Math.min(ZOOM_MAX, +(prev + ZOOM_STEP).toFixed(2)))
                      }
                      className={`p-1.5 rounded-full transition-colors ${theme.lightboxButton}`}
                      title="Zoom In"
                    >
                      <ZoomIn size={14} />
                    </button>
                    <button
                      onClick={() => {
                        if (lightboxViewportRef.current && lightboxNatural.width) {
                          handleLightboxImageLoad({
                            currentTarget: {
                              naturalWidth: lightboxNatural.width,
                              naturalHeight: lightboxNatural.height,
                            },
                          });
                        } else {
                          setZoomScale(1);
                        }
                      }}
                      className={`p-1.5 rounded-full transition-colors ${theme.lightboxButton}`}
                      title="Fit to viewport (sharp)"
                    >
                      <RotateCcw size={13} />
                    </button>
                  </div>

                  {/* Open / Download Raw File */}
                  <a
                    href={lightboxScreen.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-full transition-colors ${theme.lightboxLink}`}
                    title="Open Full Image"
                  >
                    <Download size={14} />
                  </a>

                  {/* Close Lightbox */}
                  <button
                    onClick={() => setLightboxScreen(null)}
                    className={`p-2 rounded-full transition-colors ${theme.lightboxLink}`}
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              {/* Viewport: natural-pixel width × zoom (no transform:scale, no forced max-w stretch) */}
              <div
                ref={lightboxViewportRef}
                className={`flex-1 min-h-[50vh] overflow-auto p-4 sm:p-6 flex justify-center items-start ${theme.lightboxViewport}`}
              >
                <img
                  key={lightboxScreen.image}
                  src={lightboxScreen.image}
                  alt={lightboxScreen.alt || lightboxScreen.title}
                  onLoad={handleLightboxImageLoad}
                  className="block mx-auto rounded-lg shadow-2xl select-none"
                  decoding="async"
                  fetchPriority="high"
                  draggable={false}
                  // Always load the highest-res asset in the inspect view (avoid density downshift).
                  style={{
                    ...CRISP_IMG_STYLE,
                    // Before fit calc: stay within viewport. After: use zoom width (may exceed when zooming in).
                    width: lightboxDisplayWidth ? `${lightboxDisplayWidth}px` : "100%",
                    maxWidth: lightboxDisplayWidth ? "none" : "100%",
                    height: "auto",
                    transition: "width 0.15s ease-out",
                  }}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
