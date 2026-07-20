const express = require("express");
const router = express.Router();
const {
  createContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");
const { protect } = require("../middleware/auth");
const { contactLimiter } = require("../middleware/rateLimiter");
const { contactValidationRules, idParamRule } = require("../utils/validators");

router.post("/", contactLimiter, contactValidationRules, createContact);
router.get("/", protect, getContacts);
router.get("/:id", protect, idParamRule, getContactById);
router.patch("/:id", protect, idParamRule, updateContact);
router.delete("/:id", protect, idParamRule, deleteContact);

module.exports = router;
