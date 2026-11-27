import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiX, HiDocumentText } from "react-icons/hi";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Experience", id: "experience" },
  { name: "Education", id: "education" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  // Shadow and active section detection when scrolling on home page
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (!isHomePage) return;

      const sections = navLinks.map((link) =>
        document.getElementById(link.id)
      );

      sections.forEach((section) => {
        if (!section) return;

        const top = section.offsetTop - 100;
        const height = section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < top + height) {
          setActive(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 print:hidden ${
        scrolled || !isHomePage
          ? "bg-ink/80 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_40px_-16px_rgba(0,0,0,0.8)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between h-20 px-6">
        {/* Brand */}
        <Link to="/" className="group flex items-center gap-2.5" onClick={closeMenu}>
          <span className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center text-ink font-display font-extrabold text-lg shadow-lg shadow-gold/25 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            A
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-zinc-50">
            Ahsan<span className="text-gradient-brand">-Sadi</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const href = isHomePage ? `#${link.id}` : `/#${link.id}`;
            const isLinkActive = isHomePage && active === link.id;

            return (
              <li key={link.id}>
                <a
                  href={href}
                  className={`relative px-3.5 py-2 rounded-lg text-sm transition-all duration-200 ${
                    isLinkActive
                      ? "text-gold font-semibold"
                      : "text-zinc-400 hover:text-zinc-50 hover:bg-white/5"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-gradient-brand transition-all duration-300 ${
                      isLinkActive ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                    }`}
                  ></span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right CTA (Resume Button) */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/resume"
            className="btn-shine inline-flex items-center gap-2 bg-gradient-brand text-ink px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-gold/25 hover:shadow-gold/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <HiDocumentText className="text-lg" />
            Resume
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden text-2xl text-zinc-200 p-2 rounded-lg hover:bg-white/10 transition focus:outline-none"
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden bg-ink/95 backdrop-blur-xl border-b border-white/10 overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[28rem] py-6 px-6" : "max-h-0 py-0 px-6"
        }`}
      >
        <ul className="flex flex-col gap-2">
          {navLinks.map((link, i) => {
            const href = isHomePage ? `#${link.id}` : `/#${link.id}`;
            const isLinkActive = isHomePage && active === link.id;

            return (
              <li
                key={link.id}
                className={`transition-all duration-300 ${
                  menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
                }`}
                style={{ transitionDelay: menuOpen ? `${60 + i * 45}ms` : "0ms" }}
              >
                <a
                  href={href}
                  onClick={closeMenu}
                  className={`block px-3 py-2.5 rounded-lg text-base font-medium transition ${
                    isLinkActive
                      ? "text-gold bg-gold/10 font-semibold"
                      : "text-zinc-300 hover:text-zinc-50 hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            );

          })}

          {/* Mobile Resume Button */}
          <li
            className={`pt-3 border-t border-white/10 transition-all duration-300 ${
              menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
            }`}
            style={{ transitionDelay: menuOpen ? "400ms" : "0ms" }}
          >
            <Link
              to="/resume"
              onClick={closeMenu}
              className="w-full flex items-center justify-center gap-2 bg-gradient-brand text-ink py-3 rounded-xl font-bold shadow-lg shadow-gold/25 transition"
            >
              <HiDocumentText className="text-xl" />
              View Full Resume
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
