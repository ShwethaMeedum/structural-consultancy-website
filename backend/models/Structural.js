import mongoose from "mongoose";

const structuralSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    desc: String,
    image: String,
  },
  { timestamps: true }
);

export default mongoose.model("Structural", structuralSchema);
