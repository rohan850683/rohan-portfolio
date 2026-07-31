import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, ArrowRight, Download, Mail } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";
import { getResumeDownloadUrl } from "../../utils/resume";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Hero = () => {
  const { content } = usePortfolio();
  const { profile } = content;
  const { enter } = usePortfolioAnimations();

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 px-5 md:px-8">
    <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-14 items-center">
      <div>
        <motion.span
          {...enter(0)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-mono text-emerald-400 mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {profile.availability || "Available for opportunities"}
        </motion.span>

        <motion.h1 {...enter(1)} className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-slate-100">
          Hi, I'm <span className="text-gradient">{profile.name}</span>
        </motion.h1>

        <motion.p {...enter(2)} className="mt-4 text-xl sm:text-2xl font-display text-slate-300">
          {profile.title} <span className="text-slate-500">&</span> {profile.secondaryTitle}
        </motion.p>

        <motion.p {...enter(3)} className="mt-5 text-slate-400 max-w-lg leading-relaxed">
          {profile.tagline}
        </motion.p>

        <motion.div {...enter(4)} className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => scrollTo("projects")}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-emerald-500 text-base-950 font-semibold text-sm hover:bg-emerald-400 hover:shadow-glow transition-all"
          >
            View My Work <ArrowRight size={16} />
          </button>
          <a
            href={getResumeDownloadUrl(profile.resumeUrl)}
            download
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md glass text-slate-200 font-semibold text-sm hover:border-emerald-400/40 transition-all"
          >
            <Download size={16} /> Download Resume
          </a>
          <button
            onClick={() => scrollTo("contact")}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-slate-300 font-semibold text-sm hover:text-emerald-400 transition-all"
          >
            <Mail size={16} /> Contact Me
          </button>
        </motion.div>

        <motion.div {...enter(5)} className="mt-9 flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-slate-500 hover:text-emerald-400 transition-colors">
            <Github size={20} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-slate-500 hover:text-emerald-400 transition-colors">
            <Linkedin size={20} />
          </a>
          <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-slate-500 hover:text-emerald-400 transition-colors">
            <Instagram size={20} />
          </a>
        </motion.div>
      </div>

      <motion.div
        {...enter(3)}
        className="relative space-y-5"
      >
        {profile.image && (
          <div className="relative mx-auto w-48 h-48 sm:w-56 sm:h-56 rounded-full p-1 bg-gradient-to-br from-emerald-400 to-cyan-400 shadow-glow">
            <img
              src={profile.image}
              alt={`${profile.name} profile`}
              className="w-full h-full rounded-full object-cover border-4 border-base-950"
            />
          </div>
        )}
        <div className="glass rounded-xl overflow-hidden shadow-2xl shadow-black/40">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5">
            <span className="w-3 h-3 rounded-full bg-red-400/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
            <span className="w-3 h-3 rounded-full bg-emerald-400/70" />
            <span className="ml-3 font-mono text-xs text-slate-500">{profile.name?.toLowerCase()}@portfolio: ~/about-me</span>
          </div>
          <div className="p-6 font-mono text-sm leading-relaxed">
            <p className="text-slate-500">// developer.json</p>
            <p className="mt-2"><span className="text-cyan-400">const</span> <span className="text-emerald-400">rohan</span> = {"{"}</p>
            <p className="pl-4"><span className="text-slate-300">role:</span> <span className="text-amber-300">"{profile.title}"</span>,</p>
            <p className="pl-4"><span className="text-slate-300">focus:</span> <span className="text-amber-300">"{profile.secondaryTitle}"</span>,</p>
            <p className="pl-4"><span className="text-slate-300">stack:</span> [<span className="text-amber-300">"React"</span>, <span className="text-amber-300">"Node"</span>, <span className="text-amber-300">"Express"</span>, <span className="text-amber-300">"MongoDB"</span>],</p>
            <p className="pl-4"><span className="text-slate-300">status:</span> <span className="text-amber-300">"open_to_internships"</span></p>
            <p>{"}"};</p>
            <p className="mt-3 text-slate-500">// {profile.education.degree}</p>
            <p className="text-slate-500">// {profile.education.college} · class of {profile.education.graduation}</p>
          </div>
        </div>
        <div className="absolute -inset-6 -z-10 bg-emerald-500/10 blur-3xl rounded-full" />
      </motion.div>
    </div>
    </section>
  );
};

export default Hero;
