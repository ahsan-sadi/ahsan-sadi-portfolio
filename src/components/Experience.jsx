import {
  HiOutlineBriefcase,
  HiOutlineCalendar,
  HiOutlineLocationMarker,
  HiOutlineCheckCircle,
  HiOutlineSparkles,
} from "react-icons/hi";
import { FaLaptopCode, FaHandsHelping, FaAward } from "react-icons/fa";
import Reveal from "./Reveal";

const experiences = [
  {
    role: "Independent & Freelance Web Developer",
    company: "Self-Employed / Client Work",
    location: "Remote",
    period: "2023 – Present",
    type: "Freelance & Projects",
    badgeColor: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
    responsibilities: [
      "Designed and deployed responsive web interfaces for multiple clients and personal portfolio initiatives.",
      "Delivered pixel-perfect mobile-first designs with Tailwind CSS achieving top Lighthouse performance scores.",
      "Configured automated deployments and DNS hosting setups on Vercel and Netlify.",
      "Communicated directly with project stakeholders to gather requirements and iterate based on feedback.",
    ],
    technologies: [
      "React",
      "HTML5/CSS3",
      "JavaScript",
      "Tailwind CSS",
      "Vercel",
    ],
  },
  {
    role: "Academic Project Lead & Developer",
    company: "Creative IT Software Lab",
    location: "Dhaka, Bangladesh",
    period: "2023 – 2024",
    type: "Academic & Team Project",
    badgeColor: "border-purple-400/25 bg-purple-400/10 text-purple-300",
    responsibilities: [
      "Spearheaded the frontend architecture for a multi-page web portal as part of the academic capstone.",
      "Coordinated task delegation among 3 team members and conducted internal code walkthroughs.",
      "Implemented clean form validations, authentication flow, and local state persistence.",
    ],
    technologies: [
      "JavaScript",
      "Bootstrap 5",
      "Node.js Basics",
      "Database Systems",
    ],
  },
];

const valueProps = [
  {
    icon: FaLaptopCode,
    title: "Rapid Onboarding",
    desc: "Solid foundational knowledge in React 19, modern JavaScript, and Git ensures minimal ramp-up time.",
  },
  {
    icon: HiOutlineSparkles,
    title: "High Energy & Drive",
    desc: "Passionate about writing clean code, actively taking feedback, and solving complex problems with enthusiasm.",
  },
  {
    icon: FaHandsHelping,
    title: "Team Player",
    desc: "Thrives in collaborative environments with respectful communication and strong empathy for peers.",
  },
  {
    icon: FaAward,
    title: "Modern Best Practices",
    desc: "Trained on the latest tools (Vite, Tailwind v4, Component-driven design) with zero outdated baggage.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-ink-soft"
    >
      {/* Section Header */}
      <Reveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
          <HiOutlineBriefcase className="text-sm" />
          <span>Practical Background</span>
        </span>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-50">
          Work <span className="text-gradient-brand">Experience</span>
        </h2>

        <p className="text-base sm:text-lg text-zinc-400">
          My practical internships, freelance endeavors, and collaborative
          project experience demonstrating hands-on readiness.
        </p>
      </Reveal>

      {/* Experience Timeline Cards */}
      <div className="max-w-4xl mx-auto space-y-8 mb-16">
        {experiences.map((exp, index) => (
          <Reveal
            key={index}
            delay={(index % 3) * 80}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-card p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_16px_50px_-20px_rgba(245,165,36,0.45)]"
          >
            {/* Timeline connector accent */}
            <div className="absolute top-0 left-0 bottom-0 w-1 bg-gold/40"></div>

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
              <div>
                <span
                  className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border mb-2 ${exp.badgeColor}`}
                >
                  {exp.type}
                </span>
                <h3 className="font-display text-xl font-bold text-zinc-50">
                  {exp.role}
                </h3>
                <p className="text-sm font-semibold text-gold mt-0.5">
                  {exp.company}
                </p>
              </div>

              <div className="flex flex-col sm:items-end text-xs text-zinc-500 gap-1 shrink-0">
                <span className="flex items-center gap-1 font-medium text-zinc-300">
                  <HiOutlineCalendar className="text-gold" />
                  {exp.period}
                </span>
                <span className="flex items-center gap-1">
                  <HiOutlineLocationMarker className="text-zinc-500" />
                  {exp.location}
                </span>
              </div>
            </div>

            {/* Responsibilities list */}
            <ul className="space-y-2.5 mb-5">
              {exp.responsibilities.map((task, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-zinc-400"
                >
                  <HiOutlineCheckCircle className="text-gold text-base shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{task}</span>
                </li>
              ))}
            </ul>

            {/* Technologies used */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 mr-1">
                Tech:
              </span>
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-white/5 text-zinc-300 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Why Hire Me as a Fresher Callout Card */}
      <Reveal className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-card p-8">
        <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-50">
            Why Hire Me as a{" "}
            <span className="text-gradient-brand">Fresher Developer</span>?
          </h3>
          <p className="text-sm text-zinc-400">
            What I bring to your engineering team from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {valueProps.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={(index % 2) * 80}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-white/[0.03] border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/10 text-gold flex items-center justify-center shrink-0 border border-gold/25">
                  <Icon className="text-lg" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-50 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
};

export default Experience;
