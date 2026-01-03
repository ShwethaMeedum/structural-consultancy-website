import express from "express";
import multer from "multer";
import { protect } from "../middleware/authMiddleware.js";
import { getTeam, addMember, deleteMember, updateMember } from "../controllers/teamController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/", getTeam);
router.post("/", protect, upload.single("image"), addMember);
router.put("/:id", protect, updateMember);
router.delete("/:id", protect, deleteMember);

export default router;
