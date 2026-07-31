import { motion } from "framer-motion";
import { Code2, Smartphone, Plug, Database, Rocket, ShieldCheck } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";

const icons = [Code2, Smartphone, Plug, Database, Rocket, ShieldCheck];

const Services = () => {
  const { content } = usePortfolio();
  const services = content.services || [];
  const { reveal } = usePortfolioAnimations();

  return (
    <section id="services" className="py-24 px-5 md:px-8">
    <div className="max-w-7xl mx-auto">
      <SectionHeading flag="services" title="What I Can Help With" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((service, i) => {
          const Icon = icons[i % icons.length];
          return (
            <motion.div
              key={service.title}
              {...reveal(i)}
              className="glass rounded-xl p-5 hover:border-emerald-400/30 transition-colors"
            >
              <div className="p-2.5 rounded-md bg-emerald-500/10 text-emerald-400 w-fit mb-4">
                <Icon size={20} />
              </div>
              <h3 className="font-display font-semibold text-slate-100">{service.title}</h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">{service.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
    </section>
  );
};

export default Services;
