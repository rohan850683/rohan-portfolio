export const ANIMATION_DEFAULTS = {
  enabled: true,
  revealStyle: "fade-up",
  speed: "normal",
  intensity: "balanced",
  staggerChildren: true,
  cardHover: true,
  ambientMotion: true,
  customCursor: true,
  pageLoader: true,
  respectReducedMotion: true,
};

const durationBySpeed = { fast: 0.3, normal: 0.5, slow: 0.75 };
const distanceByIntensity = { subtle: 10, balanced: 20, bold: 34 };
const scaleByIntensity = { subtle: 0.985, balanced: 0.96, bold: 0.91 };
const staggerBySpeed = { fast: 0.04, normal: 0.075, slow: 0.11 };

export const normalizeAnimationSettings = (settings = {}) => ({
  ...ANIMATION_DEFAULTS,
  ...(settings || {}),
});

export const getAnimationDefinition = (rawSettings, index = 0, active = true) => {
  const settings = normalizeAnimationSettings(rawSettings);
  if (!active || !settings.enabled) {
    return {
      hidden: { opacity: 1, x: 0, y: 0, scale: 1 },
      visible: { opacity: 1, x: 0, y: 0, scale: 1 },
      transition: { duration: 0 },
    };
  }

  const distance = distanceByIntensity[settings.intensity] || distanceByIntensity.balanced;
  const hiddenByStyle = {
    "fade-up": { opacity: 0, y: distance },
    fade: { opacity: 0 },
    "slide-left": { opacity: 0, x: -distance },
    scale: { opacity: 0, scale: scaleByIntensity[settings.intensity] || scaleByIntensity.balanced },
  };

  return {
    hidden: hiddenByStyle[settings.revealStyle] || hiddenByStyle["fade-up"],
    visible: { opacity: 1, x: 0, y: 0, scale: 1 },
    transition: {
      duration: durationBySpeed[settings.speed] || durationBySpeed.normal,
      delay: settings.staggerChildren
        ? index * (staggerBySpeed[settings.speed] || staggerBySpeed.normal)
        : 0,
      ease: [0.22, 1, 0.36, 1],
    },
  };
};
