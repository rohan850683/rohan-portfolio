import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Modal from "../ui/Modal";
import { usePortfolio } from "../../context/PortfolioContext";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";

const Certifications = () => {
  const [active, setActive] = useState(null);
  const { content } = usePortfolio();
  const certifications = content.certifications || [];
  const { reveal } = usePortfolioAnimations();

  return (
    <section id="certifications" className="py-24 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          flag="certifications"
          title="Certifications"
          description="Credentials that back up my interest in cybersecurity and data-driven development."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              {...reveal(i)}
              className="glass rounded-xl p-5 flex flex-col hover:border-emerald-400/30 transition-colors"
            >
              <div className="p-2.5 rounded-md bg-cyan-500/10 text-cyan-400 w-fit mb-4">
                <Award size={20} />
              </div>
              <h3 className="font-display font-semibold text-slate-100 text-sm leading-snug">{cert.title}</h3>
              <p className="text-xs text-slate-500 mt-2">{cert.issuer}</p>
              <p className="text-xs font-mono text-emerald-400 mt-1">{cert.date}</p>
              <button
                onClick={() => setActive(cert)}
                className="mt-4 text-xs font-semibold text-slate-400 hover:text-emerald-400 transition-colors self-start"
              >
                View Certificate →
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <Modal open={!!active} onClose={() => setActive(null)} title={active?.title || ""}>
        {active && (
          <div className="space-y-4">
            {active.image ? (
              <img src={active.image} alt={active.title} className="w-full max-h-[60vh] object-contain rounded-lg bg-base-800" />
            ) : (
              <div className="aspect-video rounded-lg bg-base-800 flex items-center justify-center text-slate-500 text-xs font-mono">Certificate image not added</div>
            )}
            <p className="text-sm text-slate-400">
              Issued by <span className="text-slate-200">{active.issuer}</span> · {active.date}
            </p>
            {active.credentialUrl ? (
              <a
                href={active.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
              >
                <ExternalLink size={15} /> Verify Credential
              </a>
            ) : (
              <p className="text-xs text-slate-500 font-mono">Credential link not yet added.</p>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
};

export default Certifications;
