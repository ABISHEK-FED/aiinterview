import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

export default function ChatWindow({
  messages,
  onSend,
  loading,
  streamingContent,
  interviewCompleted,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, streamingContent]);

  return (
    <div className="chat-window">
      <div className="chat-messages">
        {messages.map((msg) => (
          <MessageBubble key={msg._id} message={msg} />
        ))}
        {streamingContent && (
          <MessageBubble
            message={{ sender: "assistant", content: streamingContent }}
            streaming
          />
        )}
        <div ref={bottomRef} />
      </div>
      {!interviewCompleted && (
        <ChatInput onSend={onSend} disabled={loading} />
      )}
      {interviewCompleted && (
        <div className="chat-completed">
          Interview completed. Check your dashboard for feedback.
        </div>
      )}
    </div>
  );
}
