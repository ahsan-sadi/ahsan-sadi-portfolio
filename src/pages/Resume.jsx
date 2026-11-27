import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import {
  HiArrowLeft,
  HiPrinter,
  HiMail,
  HiPhone,
  HiLocationMarker,
  HiExternalLink,
} from "react-icons/hi";
import { FaGithub, FaLinkedin, FaGlobe } from "react-icons/fa";

const Resume = () => {
  return (
    <main className="min-h-screen bg-ink px-6 pt-32 pb-24 print:bg-white print:px-0 print:pt-0 print:pb-0">
      {/* Print overrides Tailwind variants can't express (app chrome lives outside this page) */}
      <style>{`
        @media print {
          html, body, .bg-ink { background: #fff !important; }
          .fixed { display: none !important; }
          .reveal { opacity: 1 !important; transform: none !important; }
          .resume-paper {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .resume-paper, .resume-paper * { color: #000 !important; }
          .resume-paper h2 { break-after: avoid-page; }
        }
      `}</style>

      {/* Screen-only Action Bar */}
      <Reveal className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-zinc-200 hover:border-gold/60 hover:text-gold transition-all duration-300"
        >
          <HiArrowLeft className="text-base" /> Back to Home
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3 font-bold text-ink shadow-lg shadow-gold/25 hover:shadow-gold/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
        >
          <HiPrinter className="text-base" /> Print / Save as PDF
        </button>
      </Reveal>

      {/* Resume Paper (light, ATS-friendly sheet) */}
      <Reveal delay={80} className="mx-auto max-w-4xl">
        <div className="resume-paper max-w-4xl mx-auto rounded-2xl border border-white/10 bg-white p-8 text-gray-900 shadow-2xl sm:p-12 print:max-w-none print:border-0 print:bg-white print:p-0 print:rounded-none print:shadow-none print:text-black">
          {/* Header Section */}
          <header className="mb-6 border-b border-gray-200 pb-6 print:break-inside-avoid">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
                  Ahsan<span className="text-amber-700">-Sadi</span>
                </h1>
                <p className="font-display mt-1 text-lg font-semibold text-amber-700">
                  Fresher Web Developer | Full stack developer
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Passionate about building responsive, high-performance web
                  applications with modern UI/UX.
                </p>
              </div>

              {/* Quick Badges / Availability */}
              <div className="flex flex-col items-start gap-1 text-sm text-gray-600 md:items-end">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Open for Junior / Entry-Level Roles
                </span>
                <span className="mt-1 text-xs text-gray-500">
                  Ready to join immediately
                </span>
              </div>
            </div>

            {/* Contact Details Bar */}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 text-xs text-gray-600 sm:grid-cols-3 sm:text-sm md:grid-cols-6">
              <a
                href="mailto:youremail@example.com"
                className="flex items-center gap-1.5 hover:text-amber-800 transition"
              >
                <HiMail className="text-amber-700 text-base shrink-0" />
                <span className="truncate">youremail@example.com</span>
              </a>
              <a
                href="tel:+8801700000000"
                className="flex items-center gap-1.5 hover:text-amber-800 transition"
              >
                <HiPhone className="text-amber-700 text-base shrink-0" />
                <span>+880 1700-000000</span>
              </a>
              <div className="flex items-center gap-1.5">
                <HiLocationMarker className="text-amber-700 text-base shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </div>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-amber-800 transition"
              >
                <FaGithub className="text-gray-900 text-base shrink-0" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-amber-800 transition"
              >
                <FaLinkedin className="text-amber-700 text-base shrink-0" />
                <span>LinkedIn</span>
              </a>
              <Link
                to="/"
                className="flex items-center gap-1.5 hover:text-amber-800 transition"
              >
                <FaGlobe className="text-amber-700 text-base shrink-0" />
                <span>Portfolio</span>
              </Link>
            </div>
          </header>

          {/* Section: Professional Summary */}
          <section className="mb-6">
            <h2 className="font-display mb-2.5 flex items-center gap-2 border-b border-gray-200 pb-1 text-lg font-bold uppercase tracking-wider text-gray-900">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-700"></span>
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-gray-700 text-justify">
              Passionate, detail-oriented, and highly motivated{" "}
              <strong>Fresher Web Developer</strong> with strong foundational
              proficiency in <strong>JavaScript (ES6+)</strong>,{" "}
              <strong>React.js</strong>, <strong>Tailwind CSS</strong>, and
              modern component-driven front-end architectures. Dedicated to
              writing clean, maintainable, and accessible code to craft
              responsive and intuitive web interfaces. An agile learner and
              enthusiastic team player seeking an entry-level Junior Web
              Developer / Frontend Developer position to contribute to impactful
              software products while expanding full-stack skills.
            </p>
          </section>

          {/* Section: Technical Skills */}
          <section className="mb-6">
            <h2 className="font-display mb-3 flex items-center gap-2 border-b border-gray-200 pb-1 text-lg font-bold uppercase tracking-wider text-gray-900">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-700"></span>
              Technical Skills
            </h2>

            <div className="grid grid-cols-1 gap-3 text-sm md:grid-cols-2">
              <div className="rounded-lg border border-gray-100 bg-gray-50/80 p-3 print:border-gray-300 print:bg-transparent">
                <span className="mb-1 block font-semibold text-gray-900">
                  Frontend Technologies:
                </span>
                <p className="text-xs leading-relaxed text-gray-700 sm:text-sm">
                  React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS,
                  Bootstrap, React Router, Context API, Responsive Design.
                </p>
              </div>

              <div className="rounded-lg border border-gray-100 bg-gray-50/80 p-3 print:border-gray-300 print:bg-transparent">
                <span className="mb-1 block font-semibold text-gray-900">
                  Backend &amp; Database (Foundational):
                </span>
                <p className="text-xs leading-relaxed text-gray-700 sm:text-sm">
                  Node.js (Basics), Express.js (Basics), RESTful APIs, JSON,
                  MongoDB (CRUD), Firebase Authentication.
                </p>
              </div>

              <div className="rounded-lg border border-gray-100 bg-gray-50/80 p-3 print:border-gray-300 print:bg-transparent">
                <span className="mb-1 block font-semibold text-gray-900">
                  Developer Tools &amp; Workflow:
                </span>
                <p className="text-xs leading-relaxed text-gray-700 sm:text-sm">
                  Git, GitHub, VS Code, Vite, npm, Postman, Chrome DevTools,
                  Vercel, Netlify.
                </p>
              </div>

              <div className="rounded-lg border border-gray-100 bg-gray-50/80 p-3 print:border-gray-300 print:bg-transparent">
                <span className="mb-1 block font-semibold text-gray-900">
                  Core Competencies &amp; Practices:
                </span>
                <p className="text-xs leading-relaxed text-gray-700 sm:text-sm">
                  Component-Driven Architecture, UI/UX Principles, Cross-Browser
                  Compatibility, Performance Optimization, Problem Solving.
                </p>
              </div>
            </div>
          </section>

          {/* Section: Featured Projects */}
          <section className="mb-6">
            <h2 className="font-display mb-3.5 flex items-center gap-2 border-b border-gray-200 pb-1 text-lg font-bold uppercase tracking-wider text-gray-900">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-700"></span>
              Featured Projects
            </h2>

            <div className="space-y-4">
              {/* Project 1 */}
              <div className="border-l-2 border-amber-700 py-0.5 pl-4 print:break-inside-avoid">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900">
                    MentorLagbe - Tutor & Mentorship Marketplace
                    <span className="rounded border border-amber-100 bg-amber-50 px-2 py-0.5 font-mono text-xs font-normal text-amber-700">
                      Full-Stack Platform
                    </span>
                  </h3>
                  <div className="flex items-center gap-3 text-xs font-semibold text-amber-700">
                    <a
                      href="https://mentor-lagbe-kappa.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline flex items-center gap-1"
                    >
                      Live Demo <HiExternalLink />
                    </a>
                    <span>•</span>
                    <a
                      href="https://github.com/ahsan-sadi/MentorLagbe"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline flex items-center gap-1"
                    >
                      GitHub Code <HiExternalLink />
                    </a>
                  </div>
                </div>
                <p className="mt-0.5 text-xs font-medium text-gray-500">
                  Tech Stack: Next.js, TypeScript, Tailwind CSS, MongoDB,
                  Better Auth, Stripe
                </p>
                <ul className="mt-2 list-disc list-inside space-y-1 text-xs text-gray-700 sm:text-sm">
                  <li>
                    Built a two-sided marketplace connecting students with
                    verified tutors, featuring admin-approved tuition listings
                    and student/tutor dashboards.
                  </li>
                  <li>
                    Implemented an application workflow with accept/reject
                    states kept in sync with listing status, backed by
                    role-based auth on MongoDB.
                  </li>
                  <li>
                    Designed Free/Pro pricing tiers with Stripe checkout and a
                    responsive landing page with live platform statistics.
                  </li>
                </ul>
              </div>

              {/* Project 2 */}
              <div className="border-l-2 border-amber-700 py-0.5 pl-4 print:break-inside-avoid">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900">
                    BookNook - Community Library App
                    <span className="rounded border border-amber-100 bg-amber-50 px-2 py-0.5 font-mono text-xs font-normal text-amber-700">
                      Full-Stack Community App
                    </span>
                  </h3>
                  <div className="flex items-center gap-3 text-xs font-semibold text-amber-700">
                    <a
                      href="https://book-nook-frontend-self.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline flex items-center gap-1"
                    >
                      Live Demo <HiExternalLink />
                    </a>
                    <span>•</span>
                    <a
                      href="https://github.com/ahsan-sadi/book-nook-frontend"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline flex items-center gap-1"
                    >
                      GitHub Code <HiExternalLink />
                    </a>
                  </div>
                </div>
                <p className="mt-0.5 text-xs font-medium text-gray-500">
                  Tech Stack: Next.js, React, Tailwind CSS, MongoDB, Better
                  Auth, Framer Motion
                </p>
                <ul className="mt-2 list-disc list-inside space-y-1 text-xs text-gray-700 sm:text-sm">
                  <li>
                    Built a community lending library with add, borrow, and
                    return flows tracking seven-day loans per copy.
                  </li>
                  <li>
                    Kept the catalogue, new-arrivals feed, and My Borrows view
                    consistent after every action, with category browsing.
                  </li>
                  <li>
                    Crafted animated, mobile-first sections that explain the
                    three-step borrow cycle with Framer Motion.
                  </li>
                </ul>
              </div>

              {/* Project 3 */}
              <div className="border-l-2 border-amber-700 py-0.5 pl-4 print:break-inside-avoid">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900">
                    Bazar Dor - Daily Market Price Tracker
                    <span className="rounded border border-amber-100 bg-amber-50 px-2 py-0.5 font-mono text-xs font-normal text-amber-700">
                      Data Dashboard
                    </span>
                  </h3>
                  <div className="flex items-center gap-3 text-xs font-semibold text-amber-700">
                    <a
                      href="https://bazar-dor-next-a-7-mk1z.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline flex items-center gap-1"
                    >
                      Live Demo <HiExternalLink />
                    </a>
                    <span>•</span>
                    <a
                      href="https://github.com/ahsan-sadi/BAZAR-DOR-NEXT-A-7"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline flex items-center gap-1"
                    >
                      GitHub Code <HiExternalLink />
                    </a>
                  </div>
                </div>
                <p className="mt-0.5 text-xs font-medium text-gray-500">
                  Tech Stack: Next.js, React, Tailwind CSS, HeroUI, MongoDB,
                  Better Auth
                </p>
                <ul className="mt-2 list-disc list-inside space-y-1 text-xs text-gray-700 sm:text-sm">
                  <li>
                    Built a Bangla daily market price board covering 30+
                    essentials with per-item change percentages and category
                    filters.
                  </li>
                  <li>
                    Surfaced biggest gainers/losers and per-product detail with
                    averages plus min/max ranges for fast comparison.
                  </li>
                  <li>
                    Handled Bangla localization of prices, units, and dates
                    consistently across server and client rendering.
                  </li>
                </ul>
              </div>

              {/* Project 4 */}
              <div className="border-l-2 border-amber-700 py-0.5 pl-4 print:break-inside-avoid">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900">
                    FitLog - Workout Library & Planner
                    <span className="rounded border border-amber-100 bg-amber-50 px-2 py-0.5 font-mono text-xs font-normal text-amber-700">
                      Fitness Web App
                    </span>
                  </h3>
                  <div className="flex items-center gap-3 text-xs font-semibold text-amber-700">
                    <a
                      href="https://fit-log-ahsan-sadi.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline flex items-center gap-1"
                    >
                      Live Demo <HiExternalLink />
                    </a>
                    <span>•</span>
                    <a
                      href="https://github.com/ahsan-sadi/FIT-LOG-AHSAN-SADI"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline flex items-center gap-1"
                    >
                      GitHub Code <HiExternalLink />
                    </a>
                  </div>
                </div>
                <p className="mt-0.5 text-xs font-medium text-gray-500">
                  Tech Stack: Next.js, React, Tailwind CSS, DaisyUI, React
                  Toastify, React Icons
                </p>
                <ul className="mt-2 list-disc list-inside space-y-1 text-xs text-gray-700 sm:text-sm">
                  <li>
                    Built a dark workout library of twelve lifts across every
                    major muscle group with equipment, duration, calorie, and
                    rating data.
                  </li>
                  <li>
                    Added muscle-group filtering and a daily plan builder that
                    persists saved lifts between sessions.
                  </li>
                  <li>
                    Delivered a high-contrast, phone-first interface tuned for
                    quick use between sets.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section: Education */}
          <section className="mb-6">
            <h2 className="font-display mb-3 flex items-center gap-2 border-b border-gray-200 pb-1 text-lg font-bold uppercase tracking-wider text-gray-900">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-700"></span>
              Education
            </h2>

            <div className="space-y-3">
              <div className="flex flex-col text-sm print:break-inside-avoid sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display font-bold text-gray-900">
                    B.Sc. in Computer Science &amp; Engineering (CSE)
                  </h3>
                  <p className="text-xs text-gray-600 sm:text-sm">
                    Your University / College Name, City
                  </p>
                </div>
                <div className="mt-1 text-xs font-medium text-gray-500 sm:mt-0 sm:text-right sm:text-sm">
                  <span>Graduation Year: 2025 / 2026</span>
                  <span className="block font-semibold text-amber-700">
                    CGPA: 3.50+ / 4.00
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                <strong className="font-semibold text-gray-700">
                  Relevant Coursework:
                </strong>{" "}
                Data Structures &amp; Algorithms, Object-Oriented Programming,
                Database Management Systems, Web Engineering, Software
                Architecture.
              </p>
            </div>
          </section>

          {/* Section: Certifications & Training */}
          <section className="mb-6">
            <h2 className="font-display mb-3 flex items-center gap-2 border-b border-gray-200 pb-1 text-lg font-bold uppercase tracking-wider text-gray-900">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-700"></span>
              Certifications &amp; Training
            </h2>

            <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-3 print:border-gray-300 print:bg-transparent print:break-inside-avoid">
                <h4 className="font-semibold text-gray-900">
                  Complete Web Development Bootcamp (MERN)
                </h4>
                <p className="mt-0.5 text-xs text-gray-500">
                  Online Learning Academy (6-Month Intensive)
                </p>
                <p className="mt-1 text-xs text-gray-600">
                  Completed 60+ assignments, built 10+ real-world web apps using
                  React, Tailwind CSS, Node, and MongoDB.
                </p>
              </div>

              <div className="rounded-lg border border-gray-100 bg-gray-50 p-3 print:border-gray-300 print:bg-transparent print:break-inside-avoid">
                <h4 className="font-semibold text-gray-900">
                  Responsive Web Design &amp; JavaScript Algorithms
                </h4>
                <p className="mt-0.5 text-xs text-gray-500">
                  freeCodeCamp Certification
                </p>
                <p className="mt-1 text-xs text-gray-600">
                  Demonstrated mastery in semantic HTML5, CSS Flexbox/Grid, and
                  algorithmic JavaScript problem-solving.
                </p>
              </div>
            </div>
          </section>

          {/* Section: Soft Skills & Languages */}
          <section>
            <h2 className="font-display mb-3 flex items-center gap-2 border-b border-gray-200 pb-1 text-lg font-bold uppercase tracking-wider text-gray-900">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-700"></span>
              Soft Skills &amp; Languages
            </h2>

            <div className="grid grid-cols-1 gap-4 text-xs text-gray-700 sm:grid-cols-2 sm:text-sm print:break-inside-avoid">
              <div>
                <span className="mb-1 block font-semibold text-gray-900">
                  Soft Skills:
                </span>
                <p>
                  Problem Solving, Collaborative Teamwork, Fast Learner &amp;
                  Adaptability, Time Management, Attention to Detail.
                </p>
              </div>
              <div>
                <span className="mb-1 block font-semibold text-gray-900">
                  Languages:
                </span>
                <p>Bengali (Native), English (Professional Working Proficiency).</p>
              </div>
            </div>
          </section>
        </div>
      </Reveal>
    </main>
  );
};

export default Resume;
