import express from "express";
import {
  createInterview,
  getInterviews,
  getInterview,
  completeInterview,
} from "../controllers/interviewController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadResume, handleUploadError } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", uploadResume.single("resume"), handleUploadError, createInterview);
router.get("/", getInterviews);
router.get("/:id", getInterview);
router.patch("/:id/complete", completeInterview);

export default router;