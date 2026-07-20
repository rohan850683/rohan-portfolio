import { Mail, Phone, Github, Linkedin, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import ContactForm from "../ui/ContactForm";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";

const Contact = () => {
  const { content } = usePortfolio();
  const { profile } = content;
  const { settings, active, reveal } = usePortfolioAnimations();
  const directOptions = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", value: "Chat directly", href: profile.whatsapp },
    { icon: Linkedin, label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com/, ""), href: profile.linkedin },
    { icon: Github, label: "GitHub", value: profile.github.replace(/^https?:\/\/(www\.)?github\.com/, ""), href: profile.github },
  ];

  return (
    <section id="contact" className="py-24 px-5 md:px-8">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        flag="contact"
        title="Let's Work Together"
        description="Have an internship, project or just want to talk tech? Reach out below."
      />

      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3">
          <ContactForm />
        </div>

        <motion.div
          {...reveal(1)}
          className="lg:col-span-2 space-y-3"
        >
          {directOptions.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className={`flex items-center gap-4 glass rounded-lg p-4 hover:border-emerald-400/30 transition-all ${active && settings.cardHover ? "hover:-translate-y-0.5" : ""}`}
            >
              <div className="p-2.5 rounded-md bg-emerald-500/10 text-emerald-400">
                <Icon size={18} />
              </div>
              <div>
                <p className="text-xs font-mono text-slate-500">{label}</p>
                <p className="text-sm text-slate-200">{value}</p>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </div>
    </section>
  );
};

export default Contact;
