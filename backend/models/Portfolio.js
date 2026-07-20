const mongoose = require("mongoose");

const options = { _id: false };
const shortText = { type: String, trim: true, maxlength: 300, default: "" };
const longText = { type: String, trim: true, maxlength: 3000, default: "" };

const skillSchema = new mongoose.Schema({ name: shortText, level: { type: String, enum: ["Strong", "Intermediate", "Familiar"], default: "Familiar" } }, options);
const skillCategorySchema = new mongoose.Schema({ category: shortText, skills: { type: [skillSchema], default: [] } }, options);
const architectureSchema = new mongoose.Schema({ layer: shortText, detail: longText }, options);
const projectSchema = new mongoose.Schema({
  name: shortText,
  tagline: longText,
  image: { type: String, maxlength: 1500000, default: "" },
  tech: { type: [String], default: [] },
  features: { type: [String], default: [] },
  github: shortText,
  demo: shortText,
  architecture: { type: [architectureSchema], default: [] },
}, options);
const certificationSchema = new mongoose.Schema({ title: shortText, issuer: shortText, date: shortText, image: shortText, credentialUrl: shortText }, options);
const journeySchema = new mongoose.Schema({ period: shortText, title: shortText, description: longText }, options);
const serviceSchema = new mongoose.Schema({ title: shortText, description: longText }, options);
const educationEntrySchema = new mongoose.Schema({ degree: shortText, institution: shortText, period: shortText }, options);
const animationSettingsSchema = new mongoose.Schema(
  {
    enabled: { type: Boolean, default: true },
    revealStyle: {
      type: String,
      enum: ["fade-up", "fade", "slide-left", "scale"],
      default: "fade-up",
    },
    speed: { type: String, enum: ["fast", "normal", "slow"], default: "normal" },
    intensity: {
      type: String,
      enum: ["subtle", "balanced", "bold"],
      default: "balanced",
    },
    staggerChildren: { type: Boolean, default: true },
    cardHover: { type: Boolean, default: true },
    ambientMotion: { type: Boolean, default: true },
    customCursor: { type: Boolean, default: true },
    pageLoader: { type: Boolean, default: true },
    respectReducedMotion: { type: Boolean, default: true },
  },
  options
);

const portfolioSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: "main", immutable: true },
    profile: {
      name: shortText,
      title: shortText,
      secondaryTitle: shortText,
      tagline: longText,
      availability: shortText,
      image: { type: String, maxlength: 1500000, default: "" },
      location: shortText,
      email: shortText,
      phone: shortText,
      whatsapp: shortText,
      github: shortText,
      linkedin: shortText,
      instagram: shortText,
      resumeUrl: shortText,
      education: { degree: shortText, college: shortText, graduation: shortText },
      interests: { type: [String], default: [] },
    },
    about: { type: [String], default: [] },
    skillCategories: { type: [skillCategorySchema], default: [] },
    projects: { featured: { type: projectSchema, default: () => ({}) }, others: { type: [projectSchema], default: [] } },
    educationEntries: { type: [educationEntrySchema], default: [] },
    certifications: { type: [certificationSchema], default: [] },
    journey: { type: [journeySchema], default: [] },
    services: { type: [serviceSchema], default: [] },
    animations: { type: animationSettingsSchema, default: () => ({}) },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Portfolio", portfolioSchema);
