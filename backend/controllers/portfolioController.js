const Portfolio = require("../models/Portfolio");
const Resume = require("../models/Resume");
const defaultPortfolio = require("../data/defaultPortfolio");

const MAX_RESUME_SIZE = 5 * 1024 * 1024;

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

const buildResumeUrl = (req) => `${req.protocol}://${req.get("host")}/api/portfolio/resume`;

const sanitizeFilename = (value) => {
  let decoded = value || "Rohan_Resume.pdf";
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // Keep the original value if it was not URI encoded.
  }

  const withoutPath = decoded.split(/[\\/]/).pop();
  const cleaned = withoutPath.replace(/[^a-zA-Z0-9._() -]/g, "_").replace(/\s+/g, " ").trim();
  return (cleaned || "Rohan_Resume.pdf").slice(0, 180);
};

const resumeMetadata = (resume, req) => ({
  exists: true,
  filename: resume.filename,
  mimeType: resume.mimeType,
  size: resume.size,
  updatedAt: resume.updatedAt,
  url: buildResumeUrl(req),
});

// @route GET /api/portfolio
// @access Public
const getPortfolio = async (req, res, next) => {
  try {
    const [portfolio, resume] = await Promise.all([
      Portfolio.findOne({ key: "main" }).lean(),
      Resume.findOne({ key: "main" }).select("_id").lean(),
    ]);
    const savedData = portfolio
      ? {
          ...defaultPortfolio,
          ...portfolio,
          animations: { ...defaultPortfolio.animations, ...(portfolio.animations || {}) },
        }
      : defaultPortfolio;
    const data = {
      ...savedData,
      profile: {
        ...defaultPortfolio.profile,
        ...(savedData.profile || {}),
        resumeUrl: resume ? buildResumeUrl(req) : savedData.profile?.resumeUrl,
      },
    };
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/portfolio/resume/meta
// @access Private (admin)
const getResumeMetadata = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ key: "main" })
      .select("filename mimeType size updatedAt")
      .lean();

    res.json({
      success: true,
      data: resume ? resumeMetadata(resume, req) : { exists: false },
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/portfolio/resume
// @access Public
const getResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ key: "main" }).lean();
    if (!resume) {
      return res.status(404).json({ success: false, message: "Resume has not been uploaded yet" });
    }

    const pdfBuffer = Buffer.isBuffer(resume.data)
      ? resume.data
      : Buffer.from(resume.data?.buffer || resume.data);
    const disposition = req.query.download === "1" ? "attachment" : "inline";
    const encodedFilename = encodeURIComponent(resume.filename);

    res.set({
      "Content-Type": "application/pdf",
      "Content-Length": pdfBuffer.length,
      "Content-Disposition": `${disposition}; filename="Rohan_Resume.pdf"; filename*=UTF-8''${encodedFilename}`,
      "Cache-Control": "no-store, max-age=0",
      "Last-Modified": new Date(resume.updatedAt).toUTCString(),
      "X-Content-Type-Options": "nosniff",
    });
    return res.send(pdfBuffer);
  } catch (error) {
    return next(error);
  }
};

// @route PUT /api/portfolio/resume
// @access Private (admin)
const uploadResume = async (req, res, next) => {
  try {
    if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
      return res.status(400).json({ success: false, message: "Please select a PDF resume" });
    }
    if (req.body.length > MAX_RESUME_SIZE) {
      return res.status(413).json({ success: false, message: "Resume must be smaller than 5 MB" });
    }
    if (req.body.subarray(0, 1024).indexOf(Buffer.from("%PDF-")) === -1) {
      return res.status(400).json({ success: false, message: "Only a valid PDF resume can be uploaded" });
    }

    const filename = sanitizeFilename(req.get("x-resume-filename"));
    if (!filename.toLowerCase().endsWith(".pdf")) {
      return res.status(400).json({ success: false, message: "Resume filename must end with .pdf" });
    }

    const resume = await Resume.findOneAndUpdate(
      { key: "main" },
      {
        $set: {
          filename,
          mimeType: "application/pdf",
          size: req.body.length,
          data: req.body,
          updatedBy: req.admin._id,
        },
        $setOnInsert: { key: "main" },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).select("filename mimeType size updatedAt").lean();

    res.json({
      success: true,
      message: "Resume replaced successfully",
      data: resumeMetadata(resume, req),
    });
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

module.exports = {
  getPortfolio,
  updatePortfolio,
  updateAnimationSettings,
  getResumeMetadata,
  getResume,
  uploadResume,
};
