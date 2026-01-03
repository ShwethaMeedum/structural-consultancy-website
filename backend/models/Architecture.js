import mongoose from "mongoose";

const architectureSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    desc: String,
    image: String,
  },
  { timestamps: true }
);

export default mongoose.model("Architecture", architectureSchema);
