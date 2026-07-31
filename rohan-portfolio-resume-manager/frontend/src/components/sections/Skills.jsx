import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";

const levelColor = {
  Strong: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  Intermediate: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  Familiar: "bg-slate-500/15 text-slate-400 border-slate-500/30",
};

const Skills = () => {
  const { content } = usePortfolio();
  const { skillCategories } = content;
  const { reveal } = usePortfolioAnimations();

  return (
    <section id="skills" className="py-24 px-5 md:px-8">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        flag="skills"
        title="Technical Skills"
        description="Tools and technologies I use to build, secure and ship web applications."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillCategories.map((cat, i) => (
          <motion.div
            key={cat.category}
            {...reveal(i)}
            className="glass rounded-xl p-5 hover:border-emerald-400/30 transition-colors"
          >
            <h3 className="font-display font-semibold text-slate-100 mb-4">{cat.category}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono border ${levelColor[skill.level] || levelColor.Familiar}`}
                  title={skill.level}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 mt-8 font-mono text-xs text-slate-500">
        {Object.entries(levelColor).map(([level, cls]) => (
          <span key={level} className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-sm border ${cls}`} /> {level}
          </span>
        ))}
      </div>
    </div>
    </section>
  );
};

export default Skills;
