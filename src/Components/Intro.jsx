import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  Palette,
  Sparkles,
  Layers,
  Cpu,
  Search,
  Server,
  Database,
  Workflow,
  Folder,
  ArrowDown,
} from "lucide-react";
import { useTheme } from "./ThemeContext";
import ProjectModal from "./ProjectModal";
import { ALL_PORTFOLIO_PROJECTS } from "../data/projects";
import {
  CINEMATIC_EASE,
  VIEWPORT_DEFAULT,
  staggerContainer,
  badgePillEntrance,
} from "../utils/motion";

function ReelTile({ project, isDarkMode, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={`View ${project.title}`}
      className={`group/tile relative w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden border text-left cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 ${
        isDarkMode
          ? "bg-[#111216] border-white/10 hover:border-white/30 focus-visible:ring-white/40"
          : "bg-stone-200 border-black/10 hover:border-black/25 focus-visible:ring-black/40"
      }`}
    >
      <img
        src={project.imgSrc}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top opacity-75 group-hover/tile:opacity-100 group-hover/tile:scale-[1.03] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/35 to-transparent opacity-0 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100 transition-opacity duration-300"
      />
      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-0 translate-y-1 group-hover/tile:opacity-100 group-hover/tile:translate-y-0 group-focus-visible/tile:opacity-100 group-focus-visible/tile:translate-y-0 transition-all duration-300">
        <span className="text-xs font-semibold text-white truncate">
          {project.title}
        </span>
        <span className="shrink-0 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-md border border-white/15">
          {project.category}
        </span>
      </div>
    </button>
  );
}

function ReelColumn({ items, durationSeconds, delaySeconds = 0, isDarkMode, onSelect }) {
  return (
    <div className="vertical-marquee-col h-full overflow-hidden">
      <div
        className="vertical-marquee-track"
        style={{
          "--marquee-duration": `${durationSeconds}s`,
          "--marquee-delay": `${delaySeconds}s`,
        }}
      >
        <div className="flex flex-col gap-4 sm:gap-5 pb-4 sm:pb-5">
          {items.map((project) => (
            <ReelTile
              key={`reel-a-${project.id}`}
              project={project}
              isDarkMode={isDarkMode}
              onSelect={onSelect}
            />
          ))}
        </div>

        <div className="flex flex-col gap-4 sm:gap-5 pb-4 sm:pb-5" aria-hidden="true">
          {items.map((project) => (
            <ReelTile
              key={`reel-b-${project.id}`}
              project={project}
              isDarkMode={isDarkMode}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Intro() {
  const { isDarkMode } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);

  const capabilities = [
    { name: "Product Strategy", icon: <Compass size={14} /> },
    { name: "UI/UX Design", icon: <Palette size={14} /> },
    { name: "Prototyping", icon: <Layers size={14} /> },
    { name: "Design Systems", icon: <Sparkles size={14} /> },
    { name: "User Research", icon: <Search size={14} /> },
    { name: "Frontend Development", icon: <Cpu size={14} /> },
    { name: "Backend Engineering", icon: <Server size={14} /> },
    { name: "Database Architecture", icon: <Database size={14} /> },
    { name: "API & System Integration", icon: <Workflow size={14} /> },
  ];

  // Split authentic projects across two columns so side-by-side cards stay distinct
  const leftColumnProjects = ALL_PORTFOLIO_PROJECTS.filter((_, i) => i % 2 === 0);
  const rightColumnProjects = ALL_PORTFOLIO_PROJECTS.filter((_, i) => i % 2 === 1);

  return (
    <section
      id="intro"
      className={`relative py-16 sm:py-20 px-6 sm:px-12 overflow-hidden transition-colors duration-500 ${
        isDarkMode ? "bg-black text-white" : "bg-[#fafaf9] text-black"
      }`}
    >
      {/* Background radial gradient accent */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[25rem] rounded-full blur-[160px] opacity-15 ${
            isDarkMode ? "bg-white" : "bg-black"
          }`}
        />
      </div>

      <div className="relative max-w-5xl mx-auto z-10 flex flex-col items-center text-center">
        {/* Flanked Tag: — Hellooo! — */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_DEFAULT}
          transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
          className="flex items-center gap-4 mb-8 sm:mb-10"
        >
          <div
            className={`w-12 sm:w-20 h-[1px] ${
              isDarkMode ? "bg-white/20" : "bg-black/20"
            }`}
          />
          <span className="font-editorial text-2xl sm:text-3xl text-gray-400 italic">
            Hellooo!
          </span>
          <div
            className={`w-12 sm:w-20 h-[1px] ${
              isDarkMode ? "bg-white/20" : "bg-black/20"
            }`}
          />
        </motion.div>

        {/* Prominent Positioning Headline */}
        <motion.h2
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_DEFAULT}
          transition={{
            duration: 0.75,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: CINEMATIC_EASE,
          }}
          className="text-2xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.3] max-w-3xl"
        >
          <span>I'm Daniel. I help startups and enterprises to establish an </span>
          <span className="font-editorial italic font-normal text-3xl sm:text-5xl md:text-6xl text-white dark:text-white">
            emotional connection
          </span>
          <span> between their products and happy, engaged customers.</span>
        </motion.h2>

        {/* Capabilities Pills Cloud with Staggered Entrance */}
        <motion.div
          variants={staggerContainer(0.045, 0.05)}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_DEFAULT}
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 max-w-2xl"
        >
          {capabilities.map((cap, idx) => (
            <motion.div
              key={idx}
              variants={badgePillEntrance}
              whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.04 }}
              transition={{ duration: 0.2 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-default ${
                isDarkMode
                  ? "bg-white/[0.03] border-white/10 hover:border-white/30 text-gray-300 hover:text-white"
                  : "bg-black/[0.03] border-black/10 hover:border-black/30 text-gray-700 hover:text-black"
              }`}
            >
              <span className="text-gray-400">{cap.icon}</span>
              <span>{cap.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Infinite Bottom-to-Top Vertical Visual Carousel + Central Floating "See Recent Work" CTA */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_DEFAULT}
          transition={{
            duration: 0.75,
            delay: shouldReduceMotion ? 0 : 0.16,
            ease: CINEMATIC_EASE,
          }}
          className="mt-14 sm:mt-16 w-full"
        >
          <div
            className={`vertical-marquee-stage relative w-full h-[460px] sm:h-[560px] lg:h-[640px] rounded-2xl sm:rounded-3xl overflow-hidden border ${
              isDarkMode
                ? "bg-[#08090c] border-white/10 shadow-2xl shadow-black/80"
                : "bg-stone-200/70 border-black/10 shadow-xl shadow-black/5"
            }`}
          >
            {shouldReduceMotion ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 p-4 sm:p-6 h-full overflow-hidden">
                {ALL_PORTFOLIO_PROJECTS.slice(0, 6).map((project) => (
                  <ReelTile
                    key={project.id}
                    project={project}
                    isDarkMode={isDarkMode}
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
            ) : (
              <>
                {/* Desktop / Tablet: Two Staggered Upward Scrolling Columns */}
                <div className="hidden sm:grid sm:grid-cols-2 gap-4 sm:gap-5 px-4 sm:px-6 h-full mask-fade-vertical">
                  <ReelColumn
                    items={leftColumnProjects}
                    durationSeconds={42}
                    delaySeconds={0}
                    isDarkMode={isDarkMode}
                    onSelect={setSelectedProject}
                  />
                  <ReelColumn
                    items={rightColumnProjects}
                    durationSeconds={52}
                    delaySeconds={-18}
                    isDarkMode={isDarkMode}
                    onSelect={setSelectedProject}
                  />
                </div>

                {/* Mobile: Single-Column Vertical Stream */}
                <div className="sm:hidden px-3.5 h-full mask-fade-vertical">
                  <ReelColumn
                    items={ALL_PORTFOLIO_PROJECTS}
                    durationSeconds={56}
                    delaySeconds={0}
                    isDarkMode={isDarkMode}
                    onSelect={setSelectedProject}
                  />
                </div>
              </>
            )}

            {/* Subtle Atmospheric Scrim so the Center CTA Remains Dominant */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background: isDarkMode
                  ? "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.45) 100%)"
                  : "radial-gradient(circle at 50% 50%, rgba(250,250,249,0.55) 0%, rgba(250,250,249,0.22) 55%, rgba(250,250,249,0.38) 100%)",
              }}
            />

            {/* Central Floating Focal Button: Tilted "See Recent Work" Badge + Circular Folder Button */}
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
              <a
                href="#work"
                onClick={(e) => {
                  const target = document.getElementById("work");
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
                  }
                }}
                aria-label="See Recent Work"
                className="pointer-events-auto group/cta flex flex-col items-center focus-visible:outline-none"
              >
                <span
                  className={`-mb-2.5 z-10 px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-tight border shadow-lg transform -rotate-[7deg] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:rotate-0 group-hover/cta:-translate-y-0.5 ${
                    isDarkMode
                      ? "bg-black/95 text-white border-white/25 group-hover/cta:bg-white group-hover/cta:text-black group-hover/cta:border-white"
                      : "bg-black text-white border-black/20 group-hover/cta:bg-neutral-900 group-hover/cta:border-black"
                  }`}
                >
                  See Recent Work
                </span>

                <span
                  className={`relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border backdrop-blur-md shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:scale-110 group-focus-visible/cta:ring-2 ${
                    isDarkMode
                      ? "bg-white/90 text-black border-white/60 shadow-black/80 group-focus-visible/cta:ring-white"
                      : "bg-white/95 text-black border-black/15 shadow-black/20 group-focus-visible/cta:ring-black"
                  }`}
                >
                  <Folder
                    size={19}
                    className="fill-current transition-all duration-300 group-hover/cta:opacity-0 group-hover/cta:scale-75"
                    aria-hidden="true"
                  />
                  <ArrowDown
                    size={20}
                    className="absolute opacity-0 scale-75 -translate-y-1 transition-all duration-300 group-hover/cta:opacity-100 group-hover/cta:scale-100 group-hover/cta:translate-y-0"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal Preview when Clicking Any Tile in the Reel */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
