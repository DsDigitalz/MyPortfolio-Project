import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Layers, Code2, Server } from "lucide-react";
import { FaLinkedinIn, FaGithub, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { useTheme } from "./ThemeContext";
import {
  CINEMATIC_EASE,
  VIEWPORT_DEFAULT,
  cardEntrance,
  staggerContainer,
  badgeStaggerContainer,
  badgePillEntrance,
} from "../utils/motion";

export default function About() {
  const { isDarkMode } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const skillGroups = [
    {
      title: "UI/UX & Design Systems",
      icon: <Layers size={14} />,
      skills: [
        "Figma",
        "Adobe XD",
        "Framer",
        "UI/UX Design",
        "Design Systems",
        "Prototyping",
        "User Research",
        "Wireframing",
      ],
    },
    {
      title: "Frontend Engineering",
      icon: <Code2 size={14} />,
      skills: [
        "React.js",
        "Next.js",
        "JavaScript (ES6+)",
        "TypeScript",
        "Tailwind CSS",
        "Motion",
      ],
    },
    {
      title: "Backend & Systems",
      icon: <Server size={14} />,
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "PostgreSQL",
        "MongoDB",
        "Supabase",
      ],
    },
  ];

  const heroImage = isDarkMode ? "heroimg.png" : "heroimg3.png";

  return (
    <section
      id="about"
      className={`relative py-16 sm:py-20 px-6 sm:px-12 border-t transition-colors duration-500 ${
        isDarkMode
          ? "bg-[#050505] border-white/5 text-white"
          : "bg-white border-black/5 text-black"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 sm:mb-20 gap-4 pb-8 border-b border-gray-500">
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
              About Me
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Designing seamless interfaces &{" "}
              <span className="font-editorial italic font-normal text-4xl sm:text-6xl">
                engineering solid systems
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_DEFAULT}
            transition={{
              duration: 0.7,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: CINEMATIC_EASE,
            }}
            className={`text-sm sm:text-base max-w-sm ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Bridging high-fidelity product design with clean, scalable code.
          </motion.p>
        </div>

        {/* Asymmetric 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Designer Card & Profile */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_DEFAULT}
            transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div
              className={`relative rounded-3xl overflow-hidden p-3 border shadow-2xl ${
                isDarkMode
                  ? "bg-[#0b0c0e] border-white/10 shadow-black/80"
                  : "bg-stone-50 border-black/10 shadow-black/5"
              }`}
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden group">
                <img
                  src={heroImage}
                  alt="Daniel Sanu - Product Designer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent opacity-70 ${
                    isDarkMode ? "from-black/90" : "from-black/60"
                  }`}
                />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold tracking-tight">
                    Daniel Sanu
                  </h3>
                  <p className="text-xs text-gray-300">
                    DsDigitalz — Product Designer & Software Engineer
                  </p>
                </div>
              </div>

              {/* Quick Social Buttons */}
              <div className="mt-4 flex items-center justify-between px-2 pt-1 pb-1">
                <div className="flex items-center gap-2">
                  <motion.a
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.08 }
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                    href="https://www.linkedin.com/in/dsdigitalz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className={`p-2.5 rounded-full border transition-colors ${
                      isDarkMode
                        ? "bg-white/5 border-white/10 hover:bg-white/15 text-gray-300 hover:text-white"
                        : "bg-black/5 border-black/10 hover:bg-black/10 text-gray-700 hover:text-black"
                    }`}
                  >
                    <FaLinkedinIn size={14} />
                  </motion.a>
                  <motion.a
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.08 }
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                    href="https://github.com/DsDigitalz"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className={`p-2.5 rounded-full border transition-colors ${
                      isDarkMode
                        ? "bg-white/5 border-white/10 hover:bg-white/15 text-gray-300 hover:text-white"
                        : "bg-black/5 border-black/10 hover:bg-black/10 text-gray-700 hover:text-black"
                    }`}
                  >
                    <FaGithub size={14} />
                  </motion.a>
                  <motion.a
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.08 }
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                    href="mailto:sanudaniel46@gmail.com"
                    aria-label="Email"
                    className={`p-2.5 rounded-full border transition-colors ${
                      isDarkMode
                        ? "bg-white/5 border-white/10 hover:bg-white/15 text-gray-300 hover:text-white"
                        : "bg-black/5 border-black/10 hover:bg-black/10 text-gray-700 hover:text-black"
                    }`}
                  >
                    <MdEmail size={16} />
                  </motion.a>
                  <motion.a
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.08 }
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                    href="https://wa.me/2349137846680"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className={`p-2.5 rounded-full border transition-colors ${
                      isDarkMode
                        ? "bg-white/5 border-white/10 hover:bg-white/15 text-gray-300 hover:text-white"
                        : "bg-black/5 border-black/10 hover:bg-black/10 text-gray-700 hover:text-black"
                    }`}
                  >
                    <FaWhatsapp size={15} />
                  </motion.a>
                </div>

                <span
                  className={`text-[11px] font-mono ${
                    isDarkMode ? "text-gray-500" : "text-gray-400"
                  }`}
                >
                  Lagos, NG
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Narrative & Categorized Tech Stack */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_DEFAULT}
            transition={{
              duration: 0.75,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: CINEMATIC_EASE,
            }}
            className="lg:col-span-7 flex flex-col gap-10"
          >
            {/* Biography Article */}
            <div className="space-y-5">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                Crafting interfaces that are easier to use, easier to build, and
                easier to scale.
              </h3>
              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                As a multidisciplinary designer and software engineer, I bridge
                the gap between complex business logic and intuitive UX. From
                early concepts, user flow mapping, and design systems in Figma
                to engineering high-performance interfaces in React/Nextjs, I
                turn hard problems into simple, usable digital tools.
              </p>
            </div>

            {/* Core Skills Categorized Cards & Staggered Tech Badges */}
            <motion.div
              variants={staggerContainer(0.09, 0.05)}
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT_DEFAULT}
              className="space-y-4"
            >
              {skillGroups.map((group, idx) => (
                <motion.div
                  key={idx}
                  variants={cardEntrance}
                  whileHover={
                    shouldReduceMotion ? undefined : { y: -2, scale: 1.008 }
                  }
                  transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
                  className={`p-4 rounded-2xl border transition-colors duration-300 ${
                    isDarkMode
                      ? "bg-white/[0.02] border-white/10 hover:border-white/20"
                      : "bg-stone-50 border-black/10 hover:border-black/20"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {group.icon}
                    <span>{group.title}</span>
                  </div>
                  <motion.div
                    variants={badgeStaggerContainer}
                    className="flex flex-wrap gap-1.5"
                  >
                    {group.skills.map((skill, sIdx) => (
                      <motion.span
                        key={sIdx}
                        variants={badgePillEntrance}
                        whileHover={
                          shouldReduceMotion ? undefined : { scale: 1.05 }
                        }
                        transition={{ duration: 0.15 }}
                        className={`text-xs px-2.5 py-1 rounded-md border font-medium cursor-default transition-colors ${
                          isDarkMode
                            ? "bg-white/5 border-white/5 text-gray-300 hover:border-white/20 hover:text-white"
                            : "bg-white border-black/5 text-gray-700 hover:border-black/20 hover:text-black"
                        }`}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
