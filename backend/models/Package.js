import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String }, // Structural Design, Architectural Design, Quantity Surveying, Value Packages
    leadTime: { type: String },
    bullets: [{ type: String }],
    featured: { type: Boolean, default: false },
    description: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Package", packageSchema);
