import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";

const Experience = () => {
  const { content } = usePortfolio();
  const journey = content.journey || [];
  const { reveal } = usePortfolioAnimations();

  return (
    <section id="experience" className="py-24 px-5 md:px-8">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        flag="experience"
        title="Learning & Development Journey"
        description="As a student, this timeline reflects real projects, certifications and technical growth rather than formal employment."
      />

      <div className="relative max-w-2xl">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/50 via-cyan-500/30 to-transparent" />
        <div className="space-y-8">
          {journey.map((item, i) => (
            <motion.div
              key={item.title}
              {...reveal(i)}
              className="relative pl-8"
            >
              <span className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-base-950 border-2 border-emerald-400" />
              <p className="font-mono text-xs text-emerald-400">{item.period}</p>
              <h3 className="font-display font-semibold text-slate-100 mt-1">{item.title}</h3>
              <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
    </section>
  );
};

export default Experience;
