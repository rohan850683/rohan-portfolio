const Portfolio = require("../models/Portfolio");
const defaultPortfolio = require("../data/defaultPortfolio");

const ANIMATION_KEYS = [
  "enabled",
  "revealStyle",
  "speed",
  "intensity",
  "staggerChildren",
  "cardHover",
  "ambientMotion",
  "customCursor",
  "pageLoader",
  "respectReducedMotion",
];

const MAX_COUNTS = {
  about: 8,
  skillCategories: 12,
  skillsPerCategory: 30,
  otherProjects: 20,
  educationEntries: 10,
  certifications: 30,
  journey: 20,
  services: 20,
};

const rejectOversizedContent = (content) => {
  if (!content || typeof content !== "object" || Array.isArray(content)) return "Portfolio content is required";
  if ((content.about || []).length > MAX_COUNTS.about) return "Too many About paragraphs";
  if ((content.skillCategories || []).length > MAX_COUNTS.skillCategories) return "Too many skill categories";
  if ((content.skillCategories || []).some((item) => (item.skills || []).length > MAX_COUNTS.skillsPerCategory)) return "Too many skills in a category";
  if ((content.projects?.others || []).length > MAX_COUNTS.otherProjects) return "Too many projects";
  for (const key of ["educationEntries", "certifications", "journey", "services"]) {
    if ((content[key] || []).length > MAX_COUNTS[key]) return `Too many ${key}`;
  }
  if (content.profile?.image?.startsWith("data:image/") && content.profile.image.length > 1500000) return "Profile image must be smaller than 1 MB";
  return null;
};

// @route GET /api/portfolio
// @access Public
const getPortfolio = async (req, res, next) => {
  try {
    const portfolio = await Portfolio.findOne({ key: "main" }).lean();
    const data = portfolio
      ? {
          ...defaultPortfolio,
          ...portfolio,
          animations: { ...defaultPortfolio.animations, ...(portfolio.animations || {}) },
        }
      : defaultPortfolio;
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/portfolio
// @access Private (admin)
const updatePortfolio = async (req, res, next) => {
  try {
    const content = req.body.content;
    const validationError = rejectOversizedContent(content);
    if (validationError) return res.status(400).json({ success: false, message: validationError });

    const update = {
      profile: content.profile,
      about: content.about,
      skillCategories: content.skillCategories,
      projects: content.projects,
      educationEntries: content.educationEntries,
      certifications: content.certifications,
      journey: content.journey,
      services: content.services,
      animations: content.animations,
      updatedBy: req.admin._id,
    };

    const portfolio = await Portfolio.findOneAndUpdate(
      { key: "main" },
      { $set: update, $setOnInsert: { key: "main" } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).lean();

    res.json({ success: true, message: "Portfolio updated successfully", data: portfolio });
  } catch (error) {
    next(error);
  }
};

// @route PATCH /api/portfolio/animations
// @access Private (admin)
const updateAnimationSettings = async (req, res, next) => {
  try {
    const settings = req.body.settings;
    if (!settings || typeof settings !== "object" || Array.isArray(settings)) {
      return res.status(400).json({ success: false, message: "Animation settings are required" });
    }

    const sanitizedSettings = ANIMATION_KEYS.reduce((result, key) => {
      if (Object.prototype.hasOwnProperty.call(settings, key)) result[key] = settings[key];
      return result;
    }, {});

    const portfolio = await Portfolio.findOneAndUpdate(
      { key: "main" },
      {
        $set: { animations: sanitizedSettings, updatedBy: req.admin._id },
        $setOnInsert: { key: "main" },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).lean();

    res.json({
      success: true,
      message: "Animation settings updated successfully",
      data: {
        ...portfolio,
        animations: { ...defaultPortfolio.animations, ...(portfolio.animations || {}) },
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPortfolio, updatePortfolio, updateAnimationSettings };
