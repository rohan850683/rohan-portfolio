import { useReducedMotion } from "framer-motion";
import { usePortfolio } from "../context/PortfolioContext";
import {
  getAnimationDefinition,
  normalizeAnimationSettings,
} from "../utils/animationSettings";

export const usePortfolioAnimations = () => {
  const { content } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();
  const settings = normalizeAnimationSettings(content.animations);
  const active =
    settings.enabled && !(settings.respectReducedMotion && prefersReducedMotion);

  const reveal = (index = 0) => {
    const definition = getAnimationDefinition(settings, index, active);
    return {
      initial: definition.hidden,
      whileInView: definition.visible,
      viewport: { once: true, margin: "-60px" },
      transition: definition.transition,
    };
  };

  const enter = (index = 0) => {
    const definition = getAnimationDefinition(settings, index, active);
    return {
      initial: definition.hidden,
      animate: definition.visible,
      transition: definition.transition,
    };
  };

  return { settings, active, reveal, enter };
};
