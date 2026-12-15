"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useTheme } from "./ThemeContext";
import ProjectModal from "./ProjectModal";
import MockupShowcase from "./MockupShowcase";
import { CINEMATIC_EASE, VIEWPORT_DEFAULT } from "../utils/motion";

export default function Portfolio() {
  const { isDarkMode } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("uiux");

  const projects = [
    // {
    //   id: "skilleconomy",
    //   imgSrc: "images/skilleconomy/skilleconomy-main.jpg",
    //   category: "UI/UX & PRODUCT DESIGN",
    //   type: "uiux",
    //   title: "Skilleconomy Digital Value Platform",
    //   client: "Skilleconomy Ltd",
    //   description:
    //     "End-to-end digital product ecosystem featuring the core platform architecture, enterprise B2B service catalogue, and cohort-based skills learning academy.",
    //   link: "https://www.figma.com/",
    //   mockUrl: "skilleconomy.com",
    //   tags: ["Figma", "Design System", "Enterprise SaaS", "EdTech", "B2B Marketplace"],
    //   screens: [
    //     {
    //       src: "images/skilleconomy/skilleconomy-main.jpg",
    //       title: "Core Ecosystem & Value Platform",
    //       caption: "Main ecosystem landing page connecting digital skills, technology ventures, and innovation programs.",
    //     },
    //     {
    //       src: "images/skilleconomy/skilleconomy-services.jpg",
    //       title: "Service Catalogue & B2B Solutions",
    //       caption: "Comprehensive service marketplace featuring retainer packages, quote estimators, and client onboarding.",
    //     },
    //     {
    //       src: "images/skilleconomy/skilleconomy-academy.jpg",
    //       title: "Skills Academy & Cohort Hub",
    //       caption: "Cohort curriculum directory, interactive application flows, and modern career development pathways.",
    //     },
    //     {
    //       src: "images/skilleconomy/skilleconomy-labs-detail.jpg",
    //       title: "Labs Venture Protocol (SkillRun)",
    //       caption: "Follow-up labs venture blueprint detailing core telemetry pipelines, deterministic execution kernel, QA scenarios, and sandbox specs.",
    //     },
    //     {
    //       src: "images/skilleconomy/skilleconomy-insights-detail.jpg",
    //       title: "Single Article & Architecture Blueprint",
    //       caption: "Follow-up technical insight page featuring the runtime architecture schematic, systemic bottleneck analysis, and execution frameworks.",
    //     },
    //   ],
    // },
    // {
    //   id: "skileman",
    //   imgSrc: "skileman/Frame 1228.png",
    //   category: "UI/UX DESIGN",
    //   type: "uiux",
    //   title: "Skileman Skill Platform",
    //   client: "Human Skill Infrastructure",
    //   description:
    //     "A social jobbing and talent infrastructure platform connecting skilled professionals with clients across learning, service commerce, and networking.",
    //   link: "https://www.figma.com/",
    //   mockUrl: "figma.com/@skileman-platform",
    //   tags: ["Figma", "Design System", "Social Jobbing", "UI/UX"],
    //   screens: [
    //     {
    //       src: "skileman/Frame 1228.png",
    //       title: "Platform Feed & Discovery",
    //       caption: "Main jobbing feed connecting talent requests and client service offerings.",
    //     },
    //     {
    //       src: "skileman/Frame 1229.png",
    //       title: "Skill Directory & Profiles",
    //       caption: "Structured taxonomy enabling professionals to showcase verified skillsets.",
    //     },
    //     {
    //       src: "skileman/Frame 1230.png",
    //       title: "Smart Talent Matching",
    //       caption: "Algorithmic recommendation connecting client projects with verified experts.",
    //     },
    //     {
    //       src: "skileman/Frame 1231.png",
    //       title: "Learning & Mentorship Hub",
    //       caption: "Collaborative learning modules, certifications, and career tracking.",
    //     },
    //     {
    //       src: "skileman/Frame 1232.png",
    //       title: "Service Commerce & Escrow",
    //       caption: "Transparent milestone payments and order fulfillment workflows.",
    //     },
    //     {
    //       src: "skileman/Frame 1233.png",
    //       title: "Professional Community Network",
    //       caption: "Interactive forum for knowledge sharing, project showcases, and peer reviews.",
    //     },
    //     {
    //       src: "skileman/Frame 1234.png",
    //       title: "Talent Analytics Dashboard",
    //       caption: "Operational metrics for profile engagement, client inquiries, and earnings.",
    //     },
    //   ],
    // },
    // {
    //   id: "betternship",
    //   imgSrc: "Dashboard2.png",
    //   category: "UI/UX & WEB APP",
    //   type: "uiux",
    //   title: "Betternship Recruiter System",
    //   client: "Talent Acquisition Platform",
    //   description:
    //     "Automated candidate matching and internship management platform built for modern recruiters and ambitious talent.",
    //   link: "https://www.figma.com/",
    //   mockUrl: "betternship.io",
    //   tags: ["Figma", "SaaS Dashboard", "Design System", "Recruitment"],
    //   screens: [
    //     {
    //       src: "Dashboard2.png",
    //       title: "Recruiter Dashboard",
    //       caption: "Centralized talent metrics, interview schedules, and candidate status tracking.",
    //     },
    //   ],
    // },
    // {
    //   id: "healthcare",
    //   imgSrc: "Dashboard.png",
    //   category: "UI/UX & SAAS",
    //   type: "uiux",
    //   title: "PulseFlow Hospital Analytics",
    //   client: "HealthTech Systems",
    //   description:
    //     "Real-time patient monitoring, bed occupancy tracking, and ER queue management designed for fast-paced hospital clinical staff.",
    //   link: "https://www.figma.com/",
    //   mockUrl: "pulseflow.health",
    //   tags: ["Figma", "HealthTech", "Data Visualization", "Real-time"],
    //   screens: [
    //     {
    //       src: "Dashboard.png",
    //       title: "Clinical Command Center",
    //       caption: "High-density monitoring interface for ER bed allocation and vitals telemetry.",
    //     },
    //   ],
    // },

    {
      id: "nexora",
      imgSrc: "/Nexora/Dashboard Overview.png",
      category: "UI/UX DESIGN",
      type: "uiux",
      title: "Nexora – Business Intelligence Dashboard",
      client: "SaaS Business Intelligence",
      description:
        "A modern SaaS analytics platform that helps businesses monitor revenue, customers, transactions, subscriptions, and business performance from one unified dashboard.",
      mockUrl: "nexora.app",
      tags: ["SaaS Dashboard", "Product Design", "Figma", "Data Visualization"],
      screens: [
        {
          src: "/Nexora/Dashboard Overview.png",
          title: "Overview",
          caption:
            "A unified view of revenue, profit, customer growth, subscriptions, and recent transactions.",
        },
        {
          src: "/Nexora/Analytics.png",
          title: "Analytics",
          caption:
            "Business performance trends and customer activity visualized for quick comparison.",
        },
        {
          src: "/Nexora/Customers.png",
          title: "Customers",
          caption:
            "A searchable customer directory with clear account and activity details.",
        },
        {
          src: "/Nexora/Customer Profile.png",
          title: "Customer Profile",
          caption:
            "A focused customer record bringing profile information and account activity together.",
        },
        {
          src: "/Nexora/Transactions.png",
          title: "Transactions",
          caption:
            "Payment records organized by customer, amount, method, and transaction status.",
        },
        {
          src: "/Nexora/Subscriptions.png",
          title: "Subscriptions",
          caption:
            "Subscription plans and account status presented in one management view.",
        },
        {
          src: "/Nexora/Reports.png",
          title: "Reports",
          caption:
            "Business reporting tools for reviewing performance and sharing insights.",
        },
        {
          src: "/Nexora/Team Management.png",
          title: "Team Management",
          caption: "A team workspace for managing members, roles, and access.",
        },
        {
          src: "/Nexora/Settings.png",
          title: "Settings",
          caption:
            "Workspace preferences and account configuration in a dedicated settings area.",
        },
      ],
    },
    {
      id: "savvyshopper",
      imgSrc: "savvyshopper.png",
      category: "FRONTEND DEVELOPMENT",
      type: "frontend",
      title: "SavvyShopper E-Commerce",
      client: "Modern Retail",
      description:
        "An e-commerce accessories platform featuring seamless product filtering, interactive cart state, and fluid animations powered by Motion.",
      link: "https://savvyshopper.netlify.app/",
      tags: ["React", "TailwindCSS", "Framer Motion", "Netlify"],
    },
    {
      id: "data-dashboard",
      imgSrc: "data-dashboard.png",
      category: "FRONTEND DEVELOPMENT",
      type: "frontend",
      title: "AI Analytics Dashboard",
      client: "Data Analytics Platform",
      description:
        "Integrated external analytics APIs to build a real-time data dashboard with interactive visualizers, metric cards, and responsive controls.",
      link: "https://data-dashboard-henna-nu.vercel.app/",
      tags: ["React", "Analytics API", "Recharts", "TailwindCSS"],
    },
    {
      id: "event-website",
      imgSrc: "monkevents.png",
      category: "FRONTEND DEVELOPMENT",
      type: "frontend",
      title: "Monks Event — Tech Conference",
      client: "Monks Event",
      description:
        "A bold event website for a three-day technology conference, bringing its speakers, schedule, ticket information, and event atmosphere together. The conference is set for December 15–17, 2027, at National IT Hall.",
      link: "https://monkevent.netlify.app/",
      tags: ["React", "TailwindCSS", "Framer Motion", "Netlify"],
    },

    {
      id: "ai-content-studio",
      imgSrc: "aicontent.png",
      category: "FRONTEND DEVELOPMENT",
      type: "frontend",
      title: "AI Content Studio",
      client: "Apexium Technologies Ltd.",
      description:
        "A context-aware AI workspace for creating marketing copy, social posts, campaign ideas, and long-form content. Choose a model and tone, start from prompt suggestions, and review generated drafts alongside conversation history, with options to copy, download, or save content.",
      link: "https://apexium-ai-content-studio-phi.vercel.app//",
      tags: [
        "Next.js",
        "Tailwind CSS",
        "Multi-Model AI",
        "Prompt Templates",
        "Content Workflow",
        "Vercel",
      ],
    },
    {
      id: "helpliq",
      imgSrc: "helpliq.png",
      category: "FULLSTACK WEB DEV",
      type: "fullstack",
      title: "Helpliq AI Support & Lead Bot",
      client: "AI Customer Support",
      description:
        "High-performance, multi-tenant AI SaaS application and embeddable chat widget for automated FAQ responses and customer lead capture.",
      link: "https://helpliq.vercel.app/",
      tags: [
        "React",
        "TailwindCSS",
        "AI SaaS",
        "Supabase",
        "PostgreSQL",
        "Vercel",
      ],
    },
    {
      id: "nexus-multitenant-saas-api",
      imgSrc: "Multitenant SaaS API.png",
      category: "BACKEND DEVELOPMENT",
      type: "backend",
      title: "Nexus - Multi-Tenant SaaS API",
      client: "Enterprise SaaS Infrastructure",
      description:
        "Scalable multi-tenant SaaS REST API featuring tenant isolation, organization management, authentication, role-based access control, employee and customer management, subscription billing, team collaboration, and secure business data management with interactive Swagger documentation.",
      link: "https://multi-tenant-saas-business-management-api.onrender.com/docs/",
      tags: [
        "Node.js",
        "TypeScript",
        "Express.js",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "JWT Authentication",
        "RBAC",
        "Multi-Tenancy",
        "Swagger API",
        "Docker",
      ],
    },
    {
      id: "commercex-ecommerce-api",
      imgSrc: "Ecommerce API.png",
      category: "BACKEND DEVELOPMENT",
      type: "backend",
      title: "CommerceX - Enterprise E-commerce API",
      client: "E-commerce Backend Infrastructure",
      description:
        "Enterprise-grade e-commerce REST API featuring product catalog management, shopping carts, inventory reservations, order processing, Paystack and Flutterwave payment integrations, role-based access control, and automated background jobs with interactive Swagger documentation.",
      link: "https://ecommerce-api-platform.onrender.com/api/docs/",
      tags: [
        "Node.js",
        "TypeScript",
        "Express.js",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "BullMQ",
        "Paystack",
        "Flutterwave",
        "Swagger API",
        "Docker",
      ],
    },
    {
      id: "library-management-api",
      imgSrc: "library management RestAPI.png",
      category: "BACKEND DEVELOPMENT",
      type: "backend",
      title: "Library Management System API",
      client: "Backend Infrastructure",
      description:
        "Comprehensive RESTful API for resource cataloging, member subscriptions, and borrowing workflows with interactive Swagger documentation.",
      link: "https://library-management-api-xaum.onrender.com/api-docs/",
      tags: [
        "Node.js",
        "Express",
        "REST API",
        "JWT Authentication",
        "MongoDB",
        "Render",
        "Swagger API",
      ],
    },
  ];

  const categories = [
    { id: "uiux", label: "UI/UX Design" },
    { id: "frontend", label: "Frontend Dev" },
    { id: "backend", label: "Backend Dev" },
    { id: "fullstack", label: "Fullstack Dev" },
    // { id: "app", label: "Mobile App Dev" },
  ];

  const filteredProjects = projects.filter(
    (project) => project.type === activeCategory && project.id !== "nexora",
  );

  const handleCardClick = (project) => {
    if (
      ["frontend", "backend", "fullstack"].includes(project.type) &&
      project.link
    ) {
      window.open(project.link, "_blank", "noopener,noreferrer");
      return;
    }

    setSelectedProject(project);
  };

  return (
    <section
      id="work"
      className={`relative py-16 sm:py-20 px-6 sm:px-12 border-t transition-colors duration-500 ${
        isDarkMode
          ? "bg-black border-white/5 text-white"
          : "bg-[#fafaf9] border-black/5 text-black"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 border-b pb-8 border-gray-500">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_DEFAULT}
            transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
          >
            <span
              className={`text-xs font-semibold tracking-widest uppercase block mb-3 ${
                isDarkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              My Projects
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Recent{" "}
              <span className="font-editorial italic font-normal text-4xl sm:text-6xl">
                Case Studies
              </span>
            </h2>
          </motion.div>

          {/* Filter Tabs Pills */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_DEFAULT}
            transition={{
              duration: 0.7,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: CINEMATIC_EASE,
            }}
            className="flex items-center gap-1.5 p-1 rounded-full border self-start md:self-end"
            style={{
              borderColor: isDarkMode
                ? "rgba(255,255,255,0.1)"
                : "rgba(0,0,0,0.1)",
              backgroundColor: isDarkMode
                ? "rgba(255,255,255,0.03)"
                : "rgba(0,0,0,0.02)",
            }}
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? isDarkMode
                        ? "bg-white text-black font-semibold shadow-sm"
                        : "bg-black text-white font-semibold shadow-sm"
                      : isDarkMode
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-600 hover:text-black"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </motion.div>
        </div>

        {activeCategory === "uiux" && <MockupShowcase />}

        {/* Projects Grid with Perspective Container (Cinematic Depth) */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
          style={{ perspective: 1200 }}
        >
          {filteredProjects.length === 0 && activeCategory === "app" && (
            <p className="md:col-span-2 py-12 text-center text-sm text-gray-500">
              No mobile app projects yet.
            </p>
          )}
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 36, rotateX: 6 }
                  }
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={VIEWPORT_DEFAULT}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={{
                    duration: 0.75,
                    delay: shouldReduceMotion ? 0 : (idx % 2) * 0.1,
                    ease: CINEMATIC_EASE,
                  }}
                  whileHover={
                    shouldReduceMotion ? undefined : { y: -6, scale: 1.012 }
                  }
                  onClick={() => handleCardClick(project)}
                  className={`group relative rounded-3xl overflow-hidden border cursor-pointer flex flex-col justify-between transition-colors duration-300 ${
                    isDarkMode
                      ? "bg-[#0c0d10] border-white/10 hover:border-white/30 shadow-xl shadow-black/80 hover:shadow-2xl"
                      : "bg-white border-black/10 hover:border-black/30 shadow-md shadow-black/5 hover:shadow-xl"
                  }`}
                >
                  {/* Image Viewport */}
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900/10">
                      <img
                        src={project.imgSrc}
                        alt={`${project.title} Preview`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />

                      {/* Category Tag Badge */}
                      <div className="absolute top-4 left-4 z-10">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase backdrop-blur-md border ${
                            isDarkMode
                              ? "bg-black/70 text-gray-200 border-white/15"
                              : "bg-white/85 text-black border-black/10 shadow-sm"
                          }`}
                        >
                          {project.category}
                        </span>
                      </div>

                      {/* Top-Right Indicator Icon */}
                      {project.link && (
                        <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <div
                            className={`p-2.5 rounded-full backdrop-blur-md shadow-md border ${
                              isDarkMode
                                ? "bg-black/80 text-white border-white/20"
                                : "bg-white/90 text-black border-black/10"
                            }`}
                          >
                            <ExternalLink size={13} />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Card Content Details */}
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-xs font-mono uppercase tracking-wider ${
                            isDarkMode ? "text-gray-400" : "text-gray-500"
                          }`}
                        >
                          {project.client}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2.5 group-hover:text-gray-300 transition-colors">
                        {project.title}
                      </h3>

                      <p
                        className={`text-sm leading-relaxed mb-4 line-clamp-2 ${
                          isDarkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tags.map((tag, tIdx) => (
                          <motion.span
                            key={tIdx}
                            whileHover={
                              shouldReduceMotion ? undefined : { scale: 1.05 }
                            }
                            transition={{ duration: 0.15 }}
                            className={`text-[11px] font-medium px-2.5 py-0.5 rounded-md border cursor-default transition-colors ${
                              isDarkMode
                                ? "bg-white/5 border-white/5 text-gray-400 hover:border-white/20 hover:text-white"
                                : "bg-black/5 border-black/5 text-gray-600 hover:border-black/20 hover:text-black"
                            }`}
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer CTA Bar */}
                  <div className="px-6 sm:px-7 pb-6 pt-2">
                    <div className="flex items-center justify-between pt-4 border-t border-dashed border-white/10 dark:border-white/10">
                      <span
                        className={`text-xs font-semibold tracking-tight inline-flex items-center gap-1.5 ${
                          isDarkMode ? "text-white" : "text-black"
                        }`}
                      >
                        {project.link
                          ? "Explore Live Product"
                          : "View Project Details"}
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Screens Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
