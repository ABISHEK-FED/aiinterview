import express from "express";
import { sendMessage, streamMessage, getMessages } from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/:interviewId", getMessages);
router.post("/:interviewId/stream", streamMessage);
router.post("/:interviewId", sendMessage);

export default router;