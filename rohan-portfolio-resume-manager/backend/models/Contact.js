const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      maxlength: [100, "Full name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^[\w.+-]+@[\w-]+\.[a-zA-Z]{2,}$/, "Please enter a valid email"],
    },
    phone: {
      type: String,
      trim: true,
      maxlength: [20, "Phone number looks invalid"],
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      maxlength: [150, "Subject cannot exceed 150 characters"],
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      maxlength: [3000, "Message cannot exceed 3000 characters"],
    },
    preferredContact: {
      type: String,
      enum: ["email", "phone", "whatsapp"],
      default: "email",
    },
    status: {
      type: String,
      enum: ["unread", "read", "responded", "archived"],
      default: "unread",
    },
    ipAddress: { type: String, select: false },
  },
  { timestamps: true }
);

contactSchema.index({ createdAt: -1 });
contactSchema.index({ status: 1 });

module.exports = mongoose.model("Contact", contactSchema);
