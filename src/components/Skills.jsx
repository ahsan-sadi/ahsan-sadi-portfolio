import { useState } from "react";
import {
  FaReact,
  FaJsSquare,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaNpm,
  FaChrome,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiBootstrap,
  SiMongodb,
  SiFirebase,
  SiVite,
  SiPostman,
  SiVercel,
} from "react-icons/si";
import {
  HiOutlineCode,
  HiOutlineServer,
  HiOutlineTerminal,
} from "react-icons/hi";
import Reveal from "./Reveal";

const categories = [
  { id: "all", name: "All Skills" },
  { id: "frontend", name: "Frontend", icon: HiOutlineCode },
  { id: "backend", name: "Backend & DB", icon: HiOutlineServer },
  { id: "tools", name: "Tools & Deploy", icon: HiOutlineTerminal },
];

const skillsData = [
  // Frontend
  {
    name: "React.js",
    category: "frontend",
    icon: FaReact,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10 border-cyan-400/20",
    level: "Proficient",
    description: "Hooks, Router, Context API, Component Lifecycle",
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    icon: FaJsSquare,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10 border-yellow-400/20",
    level: "Proficient",
    description: "Async/Await, DOM manipulation, Array methods, ES6 Modules",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    icon: SiTailwindcss,
    color: "text-teal-400",
    bg: "bg-teal-500/10 border-teal-400/20",
    level: "Proficient",
    description: "Utility classes, Flex/Grid layouts, Dark mode, Custom themes",
  },
  {
    name: "HTML5 & Semantic Markup",
    category: "frontend",
    icon: FaHtml5,
    color: "text-orange-500",
    bg: "bg-orange-500/10 border-orange-400/20",
    level: "Advanced",
    description: "Semantic elements, SEO optimization, Forms & Accessibility",
  },
  {
    name: "CSS3 & Modern Layouts",
    category: "frontend",
    icon: FaCss3Alt,
    color: "text-blue-500",
    bg: "bg-blue-500/10 border-blue-400/20",
    level: "Advanced",
    description: "Flexbox, CSS Grid, Transitions, Keyframe Animations",
  },
  {
    name: "Bootstrap 5",
    category: "frontend",
    icon: SiBootstrap,
    color: "text-purple-500",
    bg: "bg-purple-500/10 border-purple-400/20",
    level: "Comfortable",
    description: "Responsive grid, Utility classes, Modal dialogs",
  },

  // Backend & DB
  {
    name: "Node.js (Basics)",
    category: "backend",
    icon: FaNodeJs,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10 border-emerald-400/20",
    level: "Familiar",
    description: "Server architecture, Event loop, NPM packages",
  },
  {
    name: "Express.js (Basics)",
    category: "backend",
    icon: HiOutlineServer,
    color: "text-zinc-300",
    bg: "bg-zinc-500/10 border-zinc-400/20",
    level: "Familiar",
    description: "Routing, Middleware, RESTful API endpoints",
  },
  {
    name: "MongoDB (CRUD)",
    category: "backend",
    icon: SiMongodb,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10 border-emerald-400/20",
    level: "Familiar",
    description: "Collections, Documents, Query filters, Aggregations",
  },
  {
    name: "Firebase",
    category: "backend",
    icon: SiFirebase,
    color: "text-amber-500",
    bg: "bg-amber-500/10 border-amber-400/20",
    level: "Comfortable",
    description: "Authentication, Firestore database, Hosting",
  },

  // Tools & Deployment
  {
    name: "Git & GitHub",
    category: "tools",
    icon: FaGitAlt,
    color: "text-orange-500",
    bg: "bg-orange-500/10 border-orange-400/20",
    level: "Proficient",
    description: "Branching, Pull Requests, Merge conflicts, Versioning",
  },
  {
    name: "Vite",
    category: "tools",
    icon: SiVite,
    color: "text-purple-500",
    bg: "bg-purple-500/10 border-purple-400/20",
    level: "Proficient",
    description: "Fast HMR, Bundling, Config plugins, Build optimization",
  },
  {
    name: "Postman",
    category: "tools",
    icon: SiPostman,
    color: "text-orange-500",
    bg: "bg-orange-500/10 border-orange-400/20",
    level: "Comfortable",
    description: "API testing, Request payloads, Header inspection",
  },
  {
    name: "Vercel & Netlify",
    category: "tools",
    icon: SiVercel,
    color: "text-zinc-100",
    bg: "bg-zinc-400/10 border-zinc-300/20",
    level: "Proficient",
    description:
      "CI/CD auto-deployments, Custom domains, Environment variables",
  },
  {
    name: "Chrome DevTools",
    category: "tools",
    icon: FaChrome,
    color: "text-blue-500",
    bg: "bg-blue-500/10 border-blue-400/20",
    level: "Proficient",
    description: "DOM Inspection, Network tab, Console debugging, Performance",
  },
  {
    name: "npm & Ecosystem",
    category: "tools",
    icon: FaNpm,
    color: "text-red-500",
    bg: "bg-red-500/10 border-red-400/20",
    level: "Proficient",
    description: "Package management, Scripts, Dependency resolution",
  },
];

const Skills = () => {
  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills =
    activeTab === "all"
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeTab);

  return (
    <section
      id="skills"
      className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-ink"
    >
      {/* Section Header */}
      <Reveal className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
          <HiOutlineCode className="text-gold text-sm" />
          <span>Technical Arsenal</span>
        </span>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-50">
          My <span className="text-gradient-brand">Skills</span>
        </h2>

        <p className="text-base sm:text-lg text-zinc-400">
          The technologies, libraries, and developer tools I leverage to build
          fast, responsive, and delightful web applications.
        </p>
      </Reveal>

      {/* Filter Tabs */}
      <Reveal
        delay={80}
        className="flex flex-wrap items-center justify-center gap-2 mb-12"
      >
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`px-5 py-2.5 rounded-full border text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
              activeTab === cat.id
                ? "bg-gradient-brand text-ink border-transparent shadow-lg shadow-gold/25 scale-105"
                : "border-white/10 text-zinc-400 hover:text-zinc-100 hover:border-white/25"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </Reveal>

      {/* Skills Cards Grid */}
      <Reveal delay={160}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSkills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="bg-card rounded-2xl border border-white/10 p-5 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_16px_50px_-20px_rgba(245,165,36,0.45)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center border text-2xl group-hover:scale-110 transition-transform ${skill.bg} ${skill.color}`}
                    >
                      <Icon />
                    </div>

                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                        skill.level === "Advanced"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"
                          : skill.level === "Proficient"
                            ? "bg-gold/10 text-gold border-gold/25"
                            : "bg-white/5 text-zinc-300 border-white/10"
                      }`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-zinc-50 text-base mb-1 group-hover:text-gold transition-colors">
                    {skill.name}
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                {/* Progress Indicator */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-gold"></span>
                  <span className="text-[11px] text-zinc-500 font-medium capitalize">
                    {skill.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
};

export default Skills;
