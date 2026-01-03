import express from "express";
import multer from "multer";
import { protect } from "../middleware/authMiddleware.js";
import {
  getProjects,
  addProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";
import { getProject } from "../controllers/projectController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/", getProjects);
router.get("/:id", getProject);
router.post("/", protect, upload.single("image"), addProject);
router.put("/:id", protect, updateProject);
router.delete("/:id", protect, deleteProject);

export default router;
