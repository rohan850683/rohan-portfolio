import { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Layers } from "lucide-react";
import Modal from "./Modal";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";

const ProjectCard = ({ project, featured = false }) => {
  const [open, setOpen] = useState(false);
  const { settings, active, reveal } = usePortfolioAnimations();

  return (
    <>
      <motion.div
        {...reveal()}
        className={`group glass rounded-xl overflow-hidden hover:border-emerald-400/30 transition-all duration-300 ${
          active && settings.cardHover ? "hover:-translate-y-1" : ""
        } ${
          featured ? "lg:grid lg:grid-cols-2" : ""
        }`}
      >
        <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-base-800 to-base-900 ${featured ? "min-h-[280px]" : "h-44"}`}>
          <div className="absolute inset-0 bg-grid-pattern bg-[size:28px_28px] opacity-20" />
          {project.image ? (
            <img src={project.image} alt={`${project.name} preview`} className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <span className="relative font-mono text-xs text-slate-500">preview / screenshot</span>
          )}
          {featured && (
            <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-emerald-500 text-base-950 text-xs font-semibold font-mono">
              Featured
            </span>
          )}
        </div>

        <div className="p-6">
          <h3 className="font-display font-semibold text-xl text-slate-100">{project.name}</h3>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">{project.tagline}</p>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {(project.tech || []).slice(0, featured ? 10 : 5).map((t) => (
              <span key={t} className="px-2 py-0.5 rounded text-xs font-mono bg-cyan-500/10 text-cyan-400">
                {t}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mt-5">
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <ExternalLink size={15} /> Live Demo
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-slate-100 transition-colors"
            >
              <Github size={15} /> Repository
            </a>
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-emerald-400 transition-colors"
            >
              <Layers size={15} /> View Details
            </button>
          </div>
        </div>
      </motion.div>

      <Modal open={open} onClose={() => setOpen(false)} title={project.name}>
        <div className="space-y-4">
          <p className="text-sm text-slate-400">{project.tagline}</p>

          <div>
            <p className="section-label mb-2">features</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-slate-300">
              {(project.features || []).map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="text-emerald-400">›</span> {f}
                </li>
              ))}
            </ul>
          </div>

          {project.architecture && (
            <div>
              <p className="section-label mb-2">architecture</p>
              <div className="space-y-2">
                {project.architecture.map((a) => (
                  <div key={a.layer} className="text-sm">
                    <span className="font-mono text-cyan-400">{a.layer}:</span>{" "}
                    <span className="text-slate-400">{a.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <a href={project.demo} target="_blank" rel="noreferrer" className="text-sm font-semibold text-emerald-400 hover:text-emerald-300">
              Open Live Demo →
            </a>
            <a href={project.github} target="_blank" rel="noreferrer" className="text-sm font-semibold text-slate-300 hover:text-slate-100">
              View Source →
            </a>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ProjectCard;
