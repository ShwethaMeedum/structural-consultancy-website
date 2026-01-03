import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
  name: String,
  role: String,
  email: String,
  image: String,
  department: {
    type: String,
    enum: ["Structural", "Architectural", "General"],
    default: "General",
  },
});

export default mongoose.model("Team", teamSchema);
