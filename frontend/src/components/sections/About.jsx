import { motion } from "framer-motion";
import { MapPin, GraduationCap, CalendarClock, Sparkles } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";

const About = () => {
  const { content } = usePortfolio();
  const { profile, about } = content;
  const { reveal } = usePortfolioAnimations();
  const infoItems = [
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: GraduationCap, label: "Education", value: profile.education.degree },
    { icon: CalendarClock, label: "Graduation", value: profile.education.graduation },
    { icon: Sparkles, label: "Availability", value: profile.availability },
  ];

  return (
    <section id="about" className="py-24 px-5 md:px-8">
    <div className="max-w-7xl mx-auto">
      <SectionHeading flag="about" title="About Me" />

      <div className="grid lg:grid-cols-5 gap-12">
        <motion.div
          {...reveal(0)}
          className="lg:col-span-3 space-y-4 text-slate-400 leading-relaxed"
        >
          {about.map((paragraph, index) => <p key={`${paragraph.slice(0, 24)}-${index}`}>{paragraph}</p>)}

          <div className="flex flex-wrap gap-2 pt-2">
            {profile.interests.map((interest) => (
              <span key={interest} className="px-3 py-1.5 rounded-full glass text-xs font-mono text-emerald-400">
                {interest}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          {...reveal(1)}
          className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
        >
          {infoItems.map(({ icon: Icon, label, value }) => (
            <div key={label} className="glass rounded-lg p-4 flex items-start gap-3">
              <div className="p-2 rounded-md bg-emerald-500/10 text-emerald-400">
                <Icon size={18} />
              </div>
              <div>
                <p className="text-xs font-mono text-slate-500 uppercase tracking-wide">{label}</p>
                <p className="text-sm text-slate-200 mt-0.5">{value}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
    </section>
  );
};

export default About;
