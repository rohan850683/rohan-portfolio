const { body, param, validationResult } = require("express-validator");

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

const contactValidationRules = [
  body("fullName").trim().notEmpty().withMessage("Full name is required").isLength({ max: 100 }),
  body("email").trim().isEmail().withMessage("A valid email is required").normalizeEmail(),
  body("phone").optional({ checkFalsy: true }).trim().isLength({ max: 20 }),
  body("subject").trim().notEmpty().withMessage("Subject is required").isLength({ max: 150 }),
  body("message").trim().notEmpty().withMessage("Message is required").isLength({ max: 3000 }),
  body("preferredContact").optional().isIn(["email", "phone", "whatsapp"]),
  handleValidation,
];

const loginValidationRules = [
  body("email").trim().isEmail().withMessage("A valid email is required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
  handleValidation,
];

const idParamRule = [param("id").isMongoId().withMessage("Invalid ID"), handleValidation];

module.exports = { contactValidationRules, loginValidationRules, idParamRule };
