import { Link } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineSparkles,
  HiOutlineLocationMarker,
  HiOutlineMail,
  HiOutlineBriefcase,
  HiOutlineCheckCircle,
} from "react-icons/hi";
import { FaLaptopCode, FaRocket } from "react-icons/fa";
import heroImg from "../assets/hero.png";
import Reveal from "./Reveal";

const AboutMe = () => {
  const highlights = [
    {
      title: "Clean & Maintainable Code",
      desc: "Writing component-driven, reusable code adhering to modern best practices.",
    },
    {
      title: "Fast Learner & Adaptable",
      desc: "Quick to pick up new libraries, frameworks, and engineering workflows.",
    },
    {
      title: "Responsive & Pixel-Perfect",
      desc: "Obsessed with creating fluid layouts that work flawlessly on all devices.",
    },
    {
      title: "Problem Solver",
      desc: "Passionate about debugging, analytical thinking, and optimizing UX.",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-ink-soft"
    >
      {/* Section Header */}
      <Reveal className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
          <HiOutlineUser className="text-gold text-sm" />
          <span>About Me</span>
        </span>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-50">
          Who I <span className="text-gradient-brand">Am</span>
        </h2>

        <p className="text-base sm:text-lg text-zinc-400">
          A glimpse into my journey, core values, and dedication as a passionate
          fresher web developer.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Visual Card & Quick Stats */}
        <Reveal delay={80} className="lg:col-span-5 space-y-6">
          <div className="relative bg-card rounded-2xl border border-white/10 p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_16px_50px_-20px_rgba(245,165,36,0.45)]">
            {/* Ambient Accent Glow */}
            <div className="w-24 h-24 bg-gold/15 rounded-full blur-2xl absolute -top-4 -right-4"></div>

            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-brand flex items-center justify-center shadow-lg shadow-gold/25 shrink-0">
                <img
                  src={heroImg}
                  alt="Developer graphic"
                  className="w-10 h-10 object-contain brightness-200"
                />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-zinc-50">
                  Ahsan-Sadi
                </h3>
                <p className="text-sm font-medium text-gold">
                  Fresher Web Developer
                </p>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-1">
                  <HiOutlineLocationMarker className="text-zinc-500" />
                  <span>Dhaka, Bangladesh</span>
                </div>
              </div>
            </div>

            {/* Quick Specs List */}
            <div className="space-y-3 text-sm text-zinc-400">
              <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                <span className="flex items-center gap-2 text-zinc-500">
                  <HiOutlineBriefcase className="text-gold" /> Availability:
                </span>
                <span className="font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded text-xs">
                  Immediate Joining
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                <span className="flex items-center gap-2 text-zinc-500">
                  <FaLaptopCode className="text-gold" /> Primary Focus:
                </span>
                <span className="font-semibold text-zinc-100">
                  React &amp; Modern Frontend
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                <span className="flex items-center gap-2 text-zinc-500">
                  <HiOutlineMail className="text-gold" /> Communication:
                </span>
                <span className="font-semibold text-zinc-100">
                  English &amp; Bengali
                </span>
              </div>
            </div>

            {/* Micro Stats */}
            <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-white/10 text-center">
              <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl">
                <span className="block text-2xl font-black font-display text-gradient-brand">
                  3+
                </span>
                <span className="text-[11px] text-zinc-500 font-medium">
                  Demo Projects
                </span>
              </div>
              <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl">
                <span className="block text-2xl font-black font-display text-gradient-brand">
                  500+
                </span>
                <span className="text-[11px] text-zinc-500 font-medium">
                  Coding Hours
                </span>
              </div>
              <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl">
                <span className="block text-2xl font-black font-display text-gradient-brand">
                  100%
                </span>
                <span className="text-[11px] text-zinc-500 font-medium">
                  Commitment
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Column: Bio Narrative & Strengths */}
        <div className="lg:col-span-7 space-y-6">
          <Reveal
            delay={160}
            className="space-y-4 text-zinc-400 leading-relaxed text-base sm:text-lg"
          >
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-50 tracking-tight leading-snug">
              Turning complex design ideas into{" "}
              <span className="text-gradient-brand">seamless, interactive</span>{" "}
              web experiences.
            </h3>
            <p>
              I am an aspiring and self-driven{" "}
              <strong className="font-semibold text-zinc-100">
                Fresher Web Developer
              </strong>{" "}
              with a solid academic foundation in Computer Science and an
              intense passion for modern frontend technologies. My journey began
              with experimenting with basic HTML &amp; CSS, which quickly
              evolved into building dynamic, full-fledged Single Page
              Applications with{" "}
              <strong className="font-semibold text-zinc-100">React.js</strong>{" "}
              and{" "}
              <strong className="font-semibold text-zinc-100">
                Tailwind CSS
              </strong>
              .
            </p>
            <p>
              As a fresher, I bring raw enthusiasm, fresh perspective, and a
              relentless drive to master modern tools. I place high value on
              writing clean, accessible, and maintainable code. I am eager to
              contribute to collaborative engineering teams where I can learn
              from senior developers and deliver immediate value.
            </p>
          </Reveal>

          {/* Core Strengths Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {highlights.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 80}
                className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-3 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_16px_50px_-20px_rgba(245,165,36,0.45)]"
              >
                <HiOutlineCheckCircle className="text-xl text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold font-display text-zinc-50">
                    {item.title}
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-normal">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* CTA Buttons */}
          <Reveal
            delay={240}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <Link
              to="/resume"
              className="btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3 font-bold text-ink shadow-lg shadow-gold/25 hover:shadow-gold/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <HiOutlineSparkles className="text-lg" />
              <span>Inspect Full Resume</span>
            </Link>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-zinc-200 hover:border-gold/60 hover:text-gold transition-all duration-300"
            >
              <FaRocket className="text-sm" />
              <span>Let's Work Together</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
