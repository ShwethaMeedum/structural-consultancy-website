import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import inquiryRoutes from "./api/inquiryAPI.js";
import projectRoutes from "./api/projectAPI.js";
import adminRoutes from "./api/adminAPI.js";
import teamRoutes from "./api/teamAPI.js";
import structuralRoutes from "./api/structuralAPI.js";
import architectureRoutes from "./api/architectureAPI.js";
import packageRoutes from "./api/packageAPI.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/admin", adminRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/structural", structuralRoutes);
app.use("/api/architecture", architectureRoutes);
app.use("/api/packages", packageRoutes);

connectDB();

// API routes
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/projects", projectRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
