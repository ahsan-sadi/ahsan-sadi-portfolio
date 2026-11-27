import { Link } from "react-router-dom";
import { HiDocumentText, HiArrowRight, HiSparkles } from "react-icons/hi";
import { FaReact, FaJsSquare, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiVite } from "react-icons/si";
import Reveal from "./Reveal";

const techStack = [
  { icon: FaReact, label: "React.js", color: "text-cyan-400" },
  { icon: FaJsSquare, label: "JavaScript (ES6+)", color: "text-yellow-400" },
  { icon: SiTailwindcss, label: "Tailwind CSS", color: "text-teal-400" },
  { icon: SiVite, label: "Vite", color: "text-purple-400" },
  { icon: FaGitAlt, label: "Git & GitHub", color: "text-orange-400" },
];

const marqueeItems = [
  "React.js",
  "JavaScript ES6+",
  "Tailwind CSS",
  "Vite",
  "Responsive Design",
  "REST APIs",
  "Git & GitHub",
  "Clean UI",
  "Accessibility",
  "Component Architecture",
];

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="min-h-[92vh] flex items-center max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-24">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left Column: Introductions & CTAs */}
          <div className="lg:col-span-7 text-left space-y-7">
            {/* Status Badge */}
            <Reveal>
              <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs sm:text-sm font-semibold">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
                </span>
                Available for Hire &bull; Fresher Web Developer
              </span>
            </Reveal>

            {/* Heading */}
            <div className="space-y-3">
              <Reveal delay={80}>
                <p className="font-mono text-sm sm:text-base text-gold tracking-wide">
                  Hello, I am
                </p>
              </Reveal>
              <Reveal delay={160}>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-zinc-50">
                  Ahsan<span className="text-gradient-brand">-Sadi</span>
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <p className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-zinc-400">
                  Frontend &amp;{" "}
                  <span className="text-gradient-brand">React Developer</span>
                </p>
              </Reveal>
            </div>

            {/* Description */}
            <Reveal delay={320}>
              <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
                I craft clean, fast, and responsive modern web applications with{" "}
                <span className="text-zinc-100 font-semibold">React.js</span>,{" "}
                <span className="text-zinc-100 font-semibold">JavaScript (ES6+)</span>, and{" "}
                <span className="text-zinc-100 font-semibold">Tailwind CSS</span>.
                Dedicated to writing maintainable code and bringing intuitive user
                experiences to life.
              </p>
            </Reveal>

            {/* Action Buttons */}
            <Reveal delay={400}>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/resume"
                  className="btn-shine inline-flex items-center justify-center gap-2.5 bg-gradient-brand text-ink px-7 py-3.5 rounded-xl font-bold shadow-lg shadow-gold/25 hover:shadow-xl hover:shadow-gold/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer text-sm sm:text-base"
                >
                  <HiDocumentText className="text-xl" />
                  <span>View Resume / CV</span>
                </Link>

                <a
                  href="#projects"
                  className="group inline-flex items-center justify-center gap-2 border border-white/15 bg-white/5 text-zinc-100 px-6 py-3.5 rounded-xl font-semibold hover:border-gold/60 hover:text-gold hover:bg-gold/5 transition-all duration-300 text-sm sm:text-base"
                >
                  <span>Explore Projects</span>
                  <HiArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center text-sm font-semibold text-zinc-400 hover:text-gold px-4 py-3.5 transition-colors duration-300"
                >
                  Get in Touch &rarr;
                </a>
              </div>
            </Reveal>

            {/* Core Tech Stack Badges */}
            <Reveal delay={480}>
              <div className="pt-6 border-t border-white/10">
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-4 flex items-center gap-1.5">
                  <HiSparkles className="text-gold" /> Core Tech Stack
                </p>
                <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                  {techStack.map(({ icon: Icon, label, color }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/5 text-zinc-300 font-medium border border-white/10 hover:border-gold/40 hover:text-zinc-50 transition-all duration-300"
                    >
                      <Icon className={`${color} text-base`} /> {label}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Code Showcase & Visual Card */}
          <div className="lg:col-span-5 relative">
            <Reveal delay={300} className="animate-float">
              {/* Visual Code Box */}
              <div className="relative bg-card rounded-2xl shadow-2xl shadow-black/60 border border-white/10 overflow-hidden text-left">
                {/* Glow behind the card */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-brand opacity-20 blur-xl -z-10"></div>

                {/* Terminal Window Header */}
                <div className="bg-card-2/90 px-4 py-3 flex items-center justify-between border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono">
                    developerProfile.jsx
                  </span>
                  <div className="w-12"></div>
                </div>

                {/* Code Content */}
                <div className="p-5 font-mono text-xs sm:text-sm text-zinc-300 leading-relaxed overflow-x-auto">
                  <p>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-gold">developer</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">name:</span>{" "}
                    <span className="text-emerald-400">"Ahsan-Sadi"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">role:</span>{" "}
                    <span className="text-emerald-400">"Fresher Web Developer"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">focus:</span>{" "}
                    <span className="text-emerald-400">"React &amp; Modern Frontend"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">skills:</span> [
                  </p>
                  <p className="pl-8 text-amber-300">
                    "JavaScript", "React", "Tailwind", "REST APIs"
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    <span className="text-zinc-500">status:</span>{" "}
                    <span className="text-emerald-400">"Available Immediately"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">fastLearner:</span>{" "}
                    <span className="text-gold">true</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">codeQuality:</span>{" "}
                    <span className="text-emerald-400">"Clean &amp; Component-Driven"</span>
                  </p>
                  <p>&#125;;</p>

                  <div className="mt-4 pt-3 border-t border-white/10 text-xs text-zinc-500">
                    <span className="text-emerald-400">&#10003;</span> Ready for
                    entry-level challenges
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Floating Pill Badges */}
            <div className="absolute -bottom-6 -left-2 sm:-left-6 bg-card/95 backdrop-blur-md border border-white/10 rounded-xl p-3 shadow-xl shadow-black/50 flex items-center gap-3 animate-float [animation-delay:-3s]">
              <div className="w-10 h-10 rounded-lg bg-gradient-brand text-ink flex items-center justify-center font-display font-extrabold text-lg">
                3+
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-100">Featured Projects</p>
                <p className="text-[11px] text-zinc-500">Ready to explore</p>
              </div>
            </div>

            <div className="absolute -top-6 -right-2 sm:-right-6 bg-card/95 backdrop-blur-md border border-white/10 rounded-xl px-3.5 py-3 shadow-xl shadow-black/50 flex items-center gap-2.5 animate-float [animation-delay:-1.5s]">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <p className="text-xs font-bold text-zinc-100">100% Responsive</p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed tech marquee */}
      <div className="relative w-full border-y border-white/10 bg-white/[0.02] py-4 overflow-hidden">
        <div className="marquee-track animate-marquee gap-10 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-3 text-sm font-medium uppercase tracking-widest text-zinc-500"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              {item}
            </span>
          ))}
        </div>
        {/* Edge fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
