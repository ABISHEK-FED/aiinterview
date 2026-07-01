import mongoose from "mongoose";
import Interview from "../models/Interview.js";
import Message from "../models/Message.js";
import { buildSystemPrompt } from "../utils/interviewPrompt.js";
import { extractResumeText, truncateResume } from "../utils/resumeParser.js";
import { createGroqCompletion } from "../utils/aiChat.js";

export const createInterview = async (req, res) => {
  try {
    const { jobRole, difficulty = "medium" } = req.body;

    if (!jobRole) {
      return res.status(400).json({ message: "Job role is required" });
    }

    let resumeText = "";
    let resumeFileName = "";

    if (req.file) {
      resumeFileName = req.file.originalname;
      const rawText = await extractResumeText(req.file);
      resumeText = truncateResume(rawText);

      if (!resumeText) {
        return res.status(400).json({ message: "Could not extract text from resume" });
      }
    }

    const interview = await Interview.create({
      user: req.user._id,
      jobRole,
      difficulty,
      resumeText,
      resumeFileName,
    });

    const systemPrompt = buildSystemPrompt({
      jobRole,
      difficulty,
      resumeText,
    });

    const completion = await createGroqCompletion([
      { role: "system", content: systemPrompt },
    ]);

    const greeting = completion.choices[0].message.content;

    await Message.create({
      interview: interview._id,
      sender: "assistant",
      content: greeting,
    });

    res.status(201).json({
      interview,
      greeting,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const completeInterview = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid interview ID" });
    }

    const interview = await Interview.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    interview.status = "completed";
    await interview.save();

    res.json(interview);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const getInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(interviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const getInterview = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid interview ID" });
    }

    const interview = await Interview.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    res.json(interview);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
