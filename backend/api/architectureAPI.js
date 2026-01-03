import express from "express";
import multer from "multer";
import { protect } from "../middleware/authMiddleware.js";
import {
  getArchitecture,
  addArchitecture,
  updateArchitecture,
  deleteArchitecture,
} from "../controllers/architectureController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/", getArchitecture);
router.post("/", protect, upload.single("image"), addArchitecture);
router.put("/:id", protect, updateArchitecture);
router.delete("/:id", protect, deleteArchitecture);

export default router;
