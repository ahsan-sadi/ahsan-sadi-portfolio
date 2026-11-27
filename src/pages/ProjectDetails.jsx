import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";
import Reveal from "../components/Reveal";
import {
  HiArrowLeft,
  HiExternalLink,
  HiCode,
  HiLightBulb,
  HiShieldCheck,
} from "react-icons/hi";
import { FaGithub } from "react-icons/fa";

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <main className="min-h-screen bg-ink px-6 md:px-12 pt-32 pb-24 flex items-center justify-center">
        <Reveal className="w-full max-w-md rounded-2xl border border-white/10 bg-card p-8 text-center">
          <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10">
            <HiCode className="text-2xl text-gold" />
          </span>
          <h2 className="font-display mb-2 text-2xl font-bold text-zinc-50">
            Project Not Found
          </h2>
          <p className="mb-6 text-sm text-zinc-400">
            The project you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/#projects"
            className="btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3 font-bold text-ink shadow-lg shadow-gold/25 hover:shadow-gold/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            <HiArrowLeft /> Back to Projects
          </Link>
        </Reveal>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-ink pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Back Navigation */}
        <Reveal>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-zinc-200 hover:border-gold/60 hover:text-gold transition-all duration-300"
          >
            <HiArrowLeft /> Back to All Projects
          </Link>
        </Reveal>

        {/* Project Card */}
        <article className="relative mt-8 overflow-hidden rounded-2xl border border-white/10 bg-card p-6 sm:p-10 shadow-2xl shadow-black/50">
          {/* Gold brand rule */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-0.5 bg-gradient-brand opacity-80"
          ></div>

          <div className="space-y-8">
            {/* Main Screenshot */}
            <Reveal>
              <div className="aspect-video overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-xl shadow-black/40">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </Reveal>

            {/* Title & Category */}
            <Reveal delay={80}>
              <div className="space-y-3">
                {project.category && (
                  <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
                    {project.category}
                  </span>
                )}
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-gradient-brand">
                  {project.title}
                </h1>
              </div>
            </Reveal>

            {/* Tech Stack Pills */}
            <Reveal delay={160}>
              <div>
                <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">
                  <HiCode className="text-gold text-base" /> Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-zinc-300 hover:border-gold/40 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Description */}
            <Reveal delay={240}>
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold text-zinc-50">
                  Project Overview
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
                  {project.description}
                </p>
              </div>
            </Reveal>

            {/* Challenges & Solutions */}
            {project.challenges && project.challenges.length > 0 && (
              <Reveal>
                <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="font-display flex items-center gap-2 text-base font-bold text-zinc-50">
                    <HiShieldCheck className="text-gold text-lg" />
                    Technical Challenges &amp; Solutions
                  </h3>
                  <ul className="list-disc list-inside space-y-1.5 text-sm text-zinc-400">
                    {project.challenges.map((challenge) => (
                      <li key={challenge}>{challenge}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {/* Future Enhancements */}
            {project.future && project.future.length > 0 && (
              <Reveal delay={80}>
                <div className="space-y-3 rounded-xl border border-gold/20 bg-gold/5 p-5">
                  <h3 className="font-display flex items-center gap-2 text-base font-bold text-zinc-50">
                    <HiLightBulb className="text-gold text-lg" />
                    Future Roadmap &amp; Enhancements
                  </h3>
                  <ul className="list-disc list-inside space-y-1.5 text-sm text-zinc-400">
                    {project.future.map((enhancement) => (
                      <li key={enhancement}>{enhancement}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {/* Action Links */}
            <Reveal delay={160}>
              <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3 font-bold text-ink shadow-lg shadow-gold/25 hover:shadow-gold/40 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <span>Live Demo</span>
                    <HiExternalLink className="text-base" />
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-zinc-200 hover:border-gold/60 hover:text-gold transition-all duration-300"
                  >
                    <FaGithub className="text-lg" />
                    <span>Source Code</span>
                  </a>
                )}

                <Link
                  to="/resume"
                  className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-gold-bright transition-colors duration-300"
                >
                  View Developer Resume &rarr;
                </Link>
              </div>
            </Reveal>
          </div>
        </article>
      </div>
    </main>
  );
};

export default ProjectDetails;
