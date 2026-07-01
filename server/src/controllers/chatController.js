import Interview from "../models/Interview.js";
import Message from "../models/Message.js";
import {
  getInterviewForUser,
  buildChatMessages,
  finalizeAssistantReply,
  createGroqStream,
  createGroqCompletion,
} from "../utils/aiChat.js";

export const sendMessage = async (req, res) => {
  const { content } = req.body;

  if (!content?.trim()) {
    return res.status(400).json({ message: "Message content is required" });
  }

  const interview = await getInterviewForUser(
    req.params.interviewId,
    req.user._id
  );

  if (!interview) {
    return res.status(404).json({ message: "Interview not found" });
  }

  if (interview.status === "completed") {
    return res.status(400).json({ message: "Interview is already completed" });
  }

  await Message.create({
    interview: interview._id,
    sender: "user",
    content: content.trim(),
  });

  const chatMessages = await buildChatMessages(interview);
  const completion = await createGroqCompletion(chatMessages);
  const aiReply = completion.choices[0].message.content;

  const { assistantMessage, interview: updatedInterview } =
    await finalizeAssistantReply(interview, aiReply);

  res.json({
    message: assistantMessage,
    interview: updatedInterview,
  });
};

export const streamMessage = async (req, res) => {
  const { content } = req.body;

  if (!content?.trim()) {
    return res.status(400).json({ message: "Message content is required" });
  }

  const interview = await getInterviewForUser(
    req.params.interviewId,
    req.user._id
  );

  if (!interview) {
    return res.status(404).json({ message: "Interview not found" });
  }

  if (interview.status === "completed") {
    return res.status(400).json({ message: "Interview is already completed" });
  }

  await Message.create({
    interview: interview._id,
    sender: "user",
    content: content.trim(),
  });

  const chatMessages = await buildChatMessages(interview);

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();

  let fullContent = "";

  try {
    const stream = await createGroqStream(chatMessages);

    for await (const chunk of stream) {
      const token = chunk.choices[0]?.delta?.content || "";
      if (token) {
        fullContent += token;
        res.write(`data: ${JSON.stringify({ type: "token", content: token })}\n\n`);
      }
    }

    const { assistantMessage, interview: updatedInterview } =
      await finalizeAssistantReply(interview, fullContent);

    res.write(
      `data: ${JSON.stringify({
        type: "done",
        message: assistantMessage,
        interview: updatedInterview,
      })}\n\n`
    );
    res.end();
  } catch (error) {
    console.error("Stream error:", error);
    res.write(
      `data: ${JSON.stringify({ type: "error", message: error.message })}\n\n`
    );
    res.end();
  }
};

export const getMessages = async (req, res) => {
  const interview = await getInterviewForUser(
    req.params.interviewId,
    req.user._id
  );

  if (!interview) {
    return res.status(404).json({ message: "Interview not found" });
  }

  const messages = await Message.find({ interview: interview._id }).sort({
    createdAt: 1,
  });

  res.json(messages);
};
