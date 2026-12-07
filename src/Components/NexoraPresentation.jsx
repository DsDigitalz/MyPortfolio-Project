import React, { useState } from "react";
import {
  BarChart3,
  CreditCard,
  FileText,
  LayoutDashboard,
  Palette,
  Repeat2,
  Settings,
  UserRound,
  UsersRound,
} from "lucide-react";
import { useTheme } from "./ThemeContext";
import BrowserFrame from "./BrowserFrame";

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Analytics", icon: BarChart3 },
  { label: "Customers", icon: UsersRound },
  { label: "Customer Profile", icon: UserRound },
  { label: "Transactions", icon: CreditCard },
  { label: "Subscriptions", icon: Repeat2 },
  { label: "Reports", icon: FileText },
  { label: "Team Management", icon: UsersRound },
  { label: "Settings", icon: Settings },
];

const presentationSections = [
  {
    title: "Problem statement",
    body: "Business owners often have to switch between disconnected tools to understand revenue, customer behavior, and subscription health. Nexora brings those signals together so teams can make informed decisions without losing the bigger picture.",
  },
  {
    title: "Design goals",
    body: "Make complex business data easy to scan, give every team a clear path from headline metrics to detailed records, and keep frequent tasks close at hand in a calm, consistent workspace.",
  },
  {
    title: "Design process",
    body: "The experience moves from information architecture and dashboard priorities into reusable screen patterns, visual hierarchy, and high-fidelity interface exploration. Each screen is designed around the decisions its users need to make.",
  },
];

const features = [
  "At-a-glance revenue, profit, customer, and subscription metrics",
  "Revenue trends and customer growth visualizations",
  "Customer directory with a detailed profile view",
  "Transaction status and subscription management",
  "Reports, team access, and workspace settings",
];

const palette = [
  { name: "Midnight", color: "#111827" },
  { name: "Indigo", color: "#635BFF" },
  { name: "Violet", color: "#8B5CF6" },
  { name: "Canvas", color: "#F8FAFC" },
  { name: "Slate", color: "#64748B" },
];

export default function NexoraPresentation({ project }) {
  const { isDarkMode } = useTheme();
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const activeScreen = project.screens[activeScreenIndex];
  const primaryNavigation = navigation.slice(0, 7);
  const managementNavigation = navigation.slice(7);

  const surfaceClass = isDarkMode
    ? "border-white/10 bg-white/[0.03]"
    : "border-slate-200 bg-white";
  const mutedTextClass = isDarkMode ? "text-gray-400" : "text-slate-600";

  const renderNavigationItem = (item) => {
    const screenIndex = navigation.indexOf(item);
    const Icon = item.icon;
    const isActive = screenIndex === activeScreenIndex;

    return (
      <button
        key={item.label}
        type="button"
        onClick={() => setActiveScreenIndex(screenIndex)}
        title={item.label}
        aria-current={isActive ? "page" : undefined}
        className={`flex w-full min-w-0 items-center gap-2 rounded-md px-2 py-2 text-left transition-colors ${
          isActive
            ? "bg-[#635BFF]/25 text-white"
            : "text-slate-400 hover:bg-white/5 hover:text-white"
        }`}
        style={{ fontSize: "clamp(7px, 0.8vw, 11px)" }}
      >
        <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span className="truncate">{item.label}</span>
      </button>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 scrollbar-hide">
      <div className="mb-6 max-w-3xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#635BFF]">
          Project overview
        </p>
        <p className={`text-sm leading-relaxed md:text-base ${mutedTextClass}`}>
          {project.description}
        </p>
      </div>

      <section aria-label="Interactive Nexora dashboard preview">
        <BrowserFrame
          url="nexora.app"
          alt={`${activeScreen.title} screen`}
          className="rounded-2xl"
        >
          <div className="relative w-full overflow-hidden bg-white">
            <div className="ml-[20%] w-[80%] overflow-hidden">
              <img
                src={activeScreen.src}
                alt={`${activeScreen.title} dashboard`}
                className="block h-auto w-[125%] max-w-none -translate-x-[20%]"
                loading="lazy"
              />
            </div>

            <nav
              aria-label="Nexora dashboard screens"
              className="absolute inset-y-0 left-0 z-10 flex w-1/5 flex-col overflow-hidden bg-[#111827] px-[4%] py-[3%] text-white"
            >
              <div className="mb-[8%] flex items-center gap-1.5 font-semibold tracking-tight">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#635BFF]">
                  <BarChart3 className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="truncate" style={{ fontSize: "clamp(8px, 1vw, 13px)" }}>
                  Nexora
                </span>
              </div>

              <p className="mb-1 px-2 text-[7px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:text-[8px]">
                Workspace
              </p>
              <div className="space-y-0.5">
                {primaryNavigation.map(renderNavigationItem)}
              </div>

              <p className="mb-1 mt-[8%] px-2 text-[7px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:text-[8px]">
                Management
              </p>
              <div className="space-y-0.5">
                {managementNavigation.map(renderNavigationItem)}
              </div>

              <div className="mt-auto flex min-w-0 items-center gap-1.5 border-t border-white/10 pt-[5%]">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#39445b] text-[8px] font-semibold">
                  DC
                </span>
                <span className="truncate text-[8px] text-slate-300 sm:text-[9px]">
                  Daniel Carter
                </span>
              </div>
            </nav>
          </div>
        </BrowserFrame>
        <p className={`mt-3 text-center text-xs ${mutedTextClass}`}>
          Choose a section in the Nexora sidebar to explore the dashboard.
        </p>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-3">
        {presentationSections.map((section) => (
          <article
            key={section.title}
            className={`rounded-2xl border p-5 ${surfaceClass}`}
          >
            <h3 className="mb-2 text-sm font-semibold tracking-tight">
              {section.title}
            </h3>
            <p className={`text-xs leading-relaxed ${mutedTextClass}`}>
              {section.body}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-10">
        <h3 className="mb-4 text-lg font-semibold tracking-tight">Key features</h3>
        <ul className={`grid gap-3 sm:grid-cols-2 ${mutedTextClass}`}>
          {features.map((feature) => (
            <li
              key={feature}
              className={`rounded-xl border p-4 text-sm leading-relaxed ${surfaceClass}`}
            >
              <span className="mr-2 text-[#635BFF]" aria-hidden="true">
                •
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className={`rounded-2xl border p-5 sm:p-6 ${surfaceClass}`}>
          <div className="mb-4 flex items-center gap-2">
            <Palette className="h-4 w-4 text-[#635BFF]" aria-hidden="true" />
            <h3 className="text-base font-semibold">Design system & palette</h3>
          </div>
          <p className={`mb-5 text-sm leading-relaxed ${mutedTextClass}`}>
            A restrained neutral foundation keeps dense data legible, while
            indigo accents highlight navigation, actions, and important trends.
            Reusable cards, tables, and chart treatments keep each workspace
            screen cohesive.
          </p>
          <div className="flex flex-wrap gap-3">
            {palette.map((color) => (
              <div key={color.name} className="flex items-center gap-2">
                <span
                  className="h-7 w-7 rounded-full border border-black/10"
                  style={{ backgroundColor: color.color }}
                  aria-hidden="true"
                />
                <span className={`text-xs ${mutedTextClass}`}>{color.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`rounded-2xl border p-5 sm:p-6 ${surfaceClass}`}>
          <h3 className="mb-3 text-base font-semibold">Tools & technologies</h3>
          <p className={`text-sm leading-relaxed ${mutedTextClass}`}>
            Figma for interface design and prototyping, React for the
            interactive presentation, and Tailwind CSS for responsive styling.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Figma", "React", "Tailwind CSS"].map((tool) => (
              <span
                key={tool}
                className={`rounded-full border px-3 py-1 text-xs ${
                  isDarkMode
                    ? "border-white/10 bg-white/5 text-gray-300"
                    : "border-slate-200 bg-slate-50 text-slate-600"
                }`}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10 pb-2">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
              Dashboard screens
            </h3>
            <p className={`mt-1 text-xs ${mutedTextClass}`}>
              Select a screen to open it in the interactive preview.
            </p>
          </div>
          <span className={`text-xs ${mutedTextClass}`}>
            {activeScreenIndex + 1} / {project.screens.length}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {project.screens.map((screen, index) => (
            <button
              key={screen.title}
              type="button"
              onClick={() => setActiveScreenIndex(index)}
              aria-pressed={activeScreenIndex === index}
              className={`group overflow-hidden rounded-xl border text-left transition-colors ${
                activeScreenIndex === index
                  ? "border-[#635BFF] ring-2 ring-[#635BFF]/25"
                  : isDarkMode
                    ? "border-white/10 hover:border-white/30"
                    : "border-slate-200 hover:border-slate-400"
              }`}
            >
              <img
                src={screen.src}
                alt={`${screen.title} screen preview`}
                className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <span className="block truncate px-3 py-2 text-xs font-medium">
                {screen.title}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
