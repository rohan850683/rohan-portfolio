import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";

const Education = () => {
  const { content } = usePortfolio();
  const education = content.educationEntries || [];
  const { reveal } = usePortfolioAnimations();

  return (
    <section id="education" className="py-24 px-5 md:px-8">
    <div className="max-w-7xl mx-auto">
      <SectionHeading flag="education" title="Education" />

      <div className="space-y-4 max-w-2xl">
        {education.map((edu, i) => (
          <motion.div
            key={edu.degree}
            {...reveal(i)}
            className="glass rounded-xl p-5 flex items-start gap-4"
          >
            <div className="p-2.5 rounded-md bg-emerald-500/10 text-emerald-400">
              <GraduationCap size={20} />
            </div>
            <div>
              <h3 className="font-display font-semibold text-slate-100">{edu.degree}</h3>
              <p className="text-sm text-slate-400 mt-1">{edu.institution}</p>
              {edu.period && <p className="text-xs font-mono text-emerald-400 mt-1">{edu.period}</p>}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
    </section>
  );
};

export default Education;
