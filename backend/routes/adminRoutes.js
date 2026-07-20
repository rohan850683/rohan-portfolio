const express = require("express");
const router = express.Router();
const { login, getMe, getStats } = require("../controllers/adminController");
const { protect } = require("../middleware/auth");
const { loginLimiter } = require("../middleware/rateLimiter");
const { loginValidationRules } = require("../utils/validators");

router.post("/login", loginLimiter, loginValidationRules, login);
router.get("/me", protect, getMe);
router.get("/stats", protect, getStats);

module.exports = router;
