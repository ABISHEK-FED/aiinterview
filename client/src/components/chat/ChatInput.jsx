import { useState } from "react";
import Button from "../ui/Button";

export default function ChatInput({ onSend, disabled }) {
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim() || disabled) return;
    onSend(content.trim());
    setContent("");
  };

  return (
    <form className="chat-input" onSubmit={handleSubmit}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type your answer..."
        rows={3}
        disabled={disabled}
      />
      <Button type="submit" disabled={disabled || !content.trim()}>
        Send
      </Button>
    </form>
  );
}
