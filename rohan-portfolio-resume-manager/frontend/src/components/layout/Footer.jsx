import { Github, Linkedin, Instagram, Mail, ArrowUp } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

const Footer = () => {
  const year = new Date().getFullYear();
  const { content } = usePortfolio();
  const { profile } = content;

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display font-bold text-lg text-slate-100">
            {profile.name.toUpperCase()}<span className="text-emerald-400">.</span>
          </p>
          <p className="mt-3 text-sm text-slate-400 max-w-xs">{profile.tagline}</p>
        </div>

        <div className="font-mono text-sm">
          <p className="section-label mb-3">--quick-links</p>
          <ul className="space-y-2 text-slate-400">
            {["about", "skills", "projects", "contact"].map((id) => (
              <li key={id}>
                <button onClick={() => scrollTo(id)} className="hover:text-emerald-400 transition-colors capitalize">
                  {id}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="section-label mb-3">--contact</p>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>{profile.location}</li>
            <li>
              <a href={`mailto:${profile.email}`} className="hover:text-emerald-400 transition-colors">
                {profile.email}
              </a>
            </li>
          </ul>
          <div className="flex gap-3 mt-4">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 rounded-md glass hover:text-emerald-400 transition-colors">
              <Github size={16} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-md glass hover:text-emerald-400 transition-colors">
              <Linkedin size={16} />
            </a>
            <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="p-2 rounded-md glass hover:text-emerald-400 transition-colors">
              <Instagram size={16} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="p-2 rounded-md glass hover:text-emerald-400 transition-colors">
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-mono">
          <p>© {year} {profile.name}. Designed and developed by {profile.name}.</p>
          <button onClick={scrollTop} className="flex items-center gap-1 hover:text-emerald-400 transition-colors" aria-label="Back to top">
            back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
