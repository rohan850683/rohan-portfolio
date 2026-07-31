const express = require("express");
const {
  getPortfolio,
  updatePortfolio,
  updateAnimationSettings,
  getResumeMetadata,
  getResume,
  uploadResume,
} = require("../controllers/portfolioController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/resume/meta", protect, getResumeMetadata);
router.get("/resume", getResume);
router.put(
  "/resume",
  protect,
  express.raw({ type: ["application/pdf", "application/x-pdf"], limit: "5mb" }),
  uploadResume
);
router.get("/", getPortfolio);
router.put("/", protect, updatePortfolio);
router.patch("/animations", protect, updateAnimationSettings);

module.exports = router;
