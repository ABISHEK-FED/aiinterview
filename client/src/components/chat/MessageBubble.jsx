export default function MessageBubble({ message, streaming = false }) {
  const isUser = message.sender === "user";

  return (
    <div className={`message-bubble ${isUser ? "user" : "assistant"} ${streaming ? "streaming" : ""}`}>
      <div className="message-sender">{isUser ? "You" : "AI Interviewer"}</div>
      <div className="message-content">
        {message.content}
        {streaming && <span className="stream-cursor">▋</span>}
      </div>
    </div>
  );
}
