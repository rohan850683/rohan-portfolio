const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: "main", immutable: true },
    filename: { type: String, trim: true, maxlength: 180, required: true },
    mimeType: { type: String, enum: ["application/pdf"], default: "application/pdf" },
    size: { type: Number, min: 1, max: 5 * 1024 * 1024, required: true },
    data: { type: Buffer, required: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);
