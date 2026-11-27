import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { HiMail, HiArrowUp } from "react-icons/hi";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-white/10 text-zinc-400 print:hidden mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-3">
            <Link
              to="/"
              className="font-display text-xl font-extrabold text-zinc-50 flex items-center gap-2.5 group"
            >
              <span className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center text-ink font-display font-extrabold shadow-lg shadow-gold/25 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                A
              </span>
              <span>
                Ahsan<span className="text-gradient-brand">-Sadi</span>
              </span>
            </Link>
            <p className="text-sm text-zinc-500 max-w-md leading-relaxed">
              Passionate Fresher Web Developer specializing in building clean, responsive, and user-centric web applications with React.js and modern technologies.
            </p>
            <div className="pt-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-xs text-zinc-500 font-medium">
                Open to Junior Frontend / Full-Stack Opportunities
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-zinc-50 uppercase tracking-widest">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/#home" className="hover:text-gold transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="/#about" className="hover:text-gold transition-colors duration-300">
                  About Me
                </a>
              </li>
              <li>
                <a href="/#skills" className="hover:text-gold transition-colors duration-300">
                  Skills
                </a>
              </li>
              <li>
                <a href="/#projects" className="hover:text-gold transition-colors duration-300">
                  Featured Projects
                </a>
              </li>
              <li>
                <Link to="/resume" className="text-gold font-semibold hover:underline">
                  Resume / CV &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Socials */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-zinc-50 uppercase tracking-widest">
              Get in Touch
            </h4>
            <p className="text-sm text-zinc-500">
              Have a question or looking to hire? Feel free to reach out anytime.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:bg-gold/10 hover:text-gold hover:-translate-y-1 flex items-center justify-center text-zinc-300 transition-all duration-300"
              >
                <FaGithub className="text-base" />
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:bg-gold/10 hover:text-gold hover:-translate-y-1 flex items-center justify-center text-zinc-300 transition-all duration-300"
              >
                <FaLinkedin className="text-base" />
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter Profile"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:bg-gold/10 hover:text-gold hover:-translate-y-1 flex items-center justify-center text-zinc-300 transition-all duration-300"
              >
                <FaTwitter className="text-base" />
              </a>
              <a
                href="mailto:youremail@example.com"
                aria-label="Send Email"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:bg-gold/10 hover:text-gold hover:-translate-y-1 flex items-center justify-center text-zinc-300 transition-all duration-300"
              >
                <HiMail className="text-base" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            &copy; {new Date().getFullYear()} Ahsan-Sadi. Designed &amp; Built with React &amp; Tailwind CSS.
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-gold hover:-translate-y-0.5 font-medium transition-all duration-300 cursor-pointer"
          >
            <span>Back to top</span>
            <HiArrowUp className="text-sm" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
