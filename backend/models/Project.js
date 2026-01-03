import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    // Short description used by admin and frontend
    desc: {
      type: String,
      trim: true,
    },
    // Primary image URL for display
    image: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      enum: ["Structural", "Architectural", "General"],
      default: "General",
    },
    location: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    metrics: {
      type: String,
      trim: true,
    },
    // Store Cloudinary image URLs here
    images: [
      {
        type: String,
      },
    ],
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
