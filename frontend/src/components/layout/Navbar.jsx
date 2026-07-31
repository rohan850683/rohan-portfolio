import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useActiveSection } from "../../hooks/useActiveSection";
import { usePortfolio } from "../../context/PortfolioContext";
import { getResumeDownloadUrl } from "../../utils/resume";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { content } = usePortfolio();
  const { profile } = content;
  const active = useActiveSection(NAV_LINKS.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg shadow-black/20" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => scrollTo("home")}
          className="font-display font-bold text-lg tracking-tight text-slate-100 dark:text-slate-100"
        >
          {profile.name.toUpperCase()}<span className="text-emerald-400">.</span>
        </button>

        <ul className="hidden lg:flex items-center gap-1 font-mono text-sm">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => scrollTo(link.id)}
                className={`px-3 py-2 rounded-md transition-colors relative ${
                  active === link.id ? "text-emerald-400" : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {active === link.id && <span className="text-emerald-500">--</span>}
                {link.label.toLowerCase()}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-md text-slate-400 hover:text-emerald-400 hover:bg-white/5 transition-colors"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={getResumeDownloadUrl(profile.resumeUrl)}
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-500 text-base-950 font-semibold text-sm hover:bg-emerald-400 transition-colors"
          >
            <Download size={16} /> Resume
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button onClick={toggleTheme} aria-label="Toggle theme" className="p-2 text-slate-400">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="p-2 text-slate-100">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden glass overflow-hidden"
          >
            <ul className="flex flex-col p-4 gap-1 font-mono text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className={`w-full text-left px-3 py-3 rounded-md ${
                      active === link.id ? "text-emerald-400 bg-white/5" : "text-slate-300"
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={getResumeDownloadUrl(profile.resumeUrl)}
                  download
                  className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-emerald-500 text-base-950 font-semibold"
                >
                  <Download size={16} /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
