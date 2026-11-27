import { Link } from "react-router-dom";
import projects from "../data/projects";
import { HiExternalLink, HiArrowRight, HiOutlineSparkles } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import Reveal from "./Reveal";

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-ink-soft"
    >
      {/* Section Header */}
      <Reveal className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
          <HiOutlineSparkles className="text-gold text-sm" />
          <span>My Portfolio Projects</span>
        </span>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-50">
          Featured <span className="text-gradient-brand">Projects</span>
        </h2>

        <p className="text-base sm:text-lg text-zinc-400">
          Explore real-world web applications I built to solve practical problems, demonstrating
          clean code, modern UI/UX design, and responsive frontend architectures.
        </p>
      </Reveal>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <Reveal
            key={project.id}
            delay={(i % 3) * 80}
            className="group flex flex-col overflow-hidden rounded-2xl bg-card border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_16px_50px_-20px_rgba(245,165,36,0.45)]"
          >
            {/* Card Thumbnail / Image Container */}
            <div className="relative aspect-video w-full overflow-hidden bg-white/5 border-b border-white/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              {project.category && (
                <span className="absolute top-3 left-3 bg-gold/15 backdrop-blur-xs border border-gold/30 text-gold text-[11px] font-medium px-2.5 py-1 rounded-md shadow-xs">
                  {project.category}
                </span>
              )}
            </div>

            {/* Card Body */}
            <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
              <div className="space-y-2.5">
                <h3 className="font-display text-xl font-bold text-zinc-50 group-hover:text-gold transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 text-xs font-medium rounded-lg bg-white/5 text-zinc-300 border border-white/10 hover:border-gold/40 hover:text-zinc-50 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-0.5 text-xs font-medium rounded-lg bg-white/5 text-zinc-500 border border-white/10">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <Link
                  to={`/projects/${project.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-gold-bright transition-colors"
                >
                  <span>Details &amp; Tech</span>
                  <HiArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                </Link>

                <div className="flex items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="View Source Code on GitHub"
                      className="p-2 text-zinc-400 hover:text-gold hover:bg-gold/10 rounded-lg transition-all duration-300"
                    >
                      <FaGithub className="text-lg" />
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open Live Demo"
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-brand text-ink shadow-md shadow-gold/25 hover:shadow-gold/40 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <span>Demo</span>
                      <HiExternalLink className="text-sm" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Bottom Github Note */}
      <Reveal delay={80} className="mt-12 text-center">
        <p className="text-sm text-zinc-500">
          Want to see more code and experiments? Check out my{" "}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-gold hover:text-gold-bright hover:underline inline-flex items-center gap-1"
          >
            GitHub profile <HiExternalLink />
          </a>
        </p>
      </Reveal>
    </section>
  );
};

export default Projects;
