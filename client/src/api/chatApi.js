import api from "./axios";

export const getMessages = (interviewId) => api.get(`/chat/${interviewId}`);

const API_URL = import.meta.env.VITE_API_URL || "/api";

const parseSSEStream = async (response, { onToken, onDone, onError }) => {
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || "Stream request failed");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const parts = buffer.split("\n\n");
    buffer = parts.pop() || "";

    for (const part of parts) {
      const line = part.trim();
      if (!line.startsWith("data: ")) continue;

      const data = JSON.parse(line.slice(6));
      if (data.type === "token") onToken(data.content);
      else if (data.type === "done") onDone(data);
      else if (data.type === "error") onError(data.message);
    }
  }
};

export const sendMessageStream = async (interviewId, content, callbacks) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/chat/${interviewId}/stream`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify({ content }),
  });

  await parseSSEStream(response, callbacks);
};
