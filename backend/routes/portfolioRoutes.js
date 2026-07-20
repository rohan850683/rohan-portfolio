const express = require("express");
const {
  getPortfolio,
  updatePortfolio,
  updateAnimationSettings,
} = require("../controllers/portfolioController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/", getPortfolio);
router.put("/", protect, updatePortfolio);
router.patch("/animations", protect, updateAnimationSettings);

module.exports = router;
