import Interview from "../models/Interview.js";
import Message from "../models/Message.js";
import groq from "../config/groq.js";
import { buildSystemPrompt, parseInterviewComplete } from "../utils/interviewPrompt.js";

const MODEL = "llama-3.3-70b-versatile";

export const getInterviewForUser = async (interviewId, userId) => {
  return Interview.findOne({ _id: interviewId, user: userId });
};

export const buildChatMessages = async (interview) => {
  const messages = await Message.find({ interview: interview._id }).sort({
    createdAt: 1,
  });

  const systemPrompt = buildSystemPrompt({
    jobRole: interview.jobRole,
    difficulty: interview.difficulty,
    resumeText: interview.resumeText,
  });

  return [
    { role: "system", content: systemPrompt },
    ...messages.map((msg) => ({
      role: msg.sender === "user" ? "user" : "assistant",
      content: msg.content,
    })),
  ];
};

export const finalizeAssistantReply = async (interview, aiReply) => {
  const assistantMessage = await Message.create({
    interview: interview._id,
    sender: "assistant",
    content: aiReply,
  });

  const { isComplete, score } = parseInterviewComplete(aiReply);
  if (isComplete) {
    interview.status = "completed";
    if (score !== null) interview.score = score;
    interview.feedback = aiReply;
    await interview.save();
  }

  return { assistantMessage, interview };
};

export const createGroqStream = (chatMessages) =>
  groq.chat.completions.create({
    model: MODEL,
    messages: chatMessages,
    stream: true,
  });

export const createGroqCompletion = (chatMessages) =>
  groq.chat.completions.create({
    model: MODEL,
    messages: chatMessages,
    max_tokens: 800,
  });
