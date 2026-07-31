import { MessageCircle } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

const WhatsAppButton = () => {
  const { content } = usePortfolio();
  return (
    <a
    href={content.profile.whatsapp}
    target="_blank"
    rel="noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-emerald-500 text-base-950 flex items-center justify-center shadow-glow hover:bg-emerald-400 hover:scale-105 transition-all"
  >
    <MessageCircle size={24} />
    </a>
  );
};

export default WhatsAppButton;
