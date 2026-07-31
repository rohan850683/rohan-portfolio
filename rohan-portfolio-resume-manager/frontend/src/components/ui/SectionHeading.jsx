import { motion } from "framer-motion";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";

const SectionHeading = ({ flag, title, description, align = "left" }) => {
  const { reveal } = usePortfolioAnimations();

  return (
    <motion.div
      {...reveal()}
      className={`mb-12 ${align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}`}
    >
      <p className="section-label mb-2">--{flag}</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-100">{title}</h2>
      {description && <p className="mt-3 text-slate-400 leading-relaxed">{description}</p>}
    </motion.div>
  );
};

export default SectionHeading;
