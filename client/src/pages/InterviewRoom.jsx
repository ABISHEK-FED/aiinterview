import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getInterview } from "../api/interviewApi";
import { getMessages, sendMessageStream } from "../api/chatApi";
import ChatWindow from "../components/chat/ChatWindow";
import Loader from "../components/ui/Loader";
import Button from "../components/ui/Button";

export default function InterviewRoom() {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [interviewRes, messagesRes] = await Promise.all([
          getInterview(id),
          getMessages(id),
        ]);
        setInterview(interviewRes.data);
        setMessages(messagesRes.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load interview");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSend = async (content) => {
    setSending(true);
    setStreamingContent("");
    setError("");

    const userMessage = {
      _id: `temp-user-${Date.now()}`,
      sender: "user",
      content,
    };
    setMessages((prev) => [...prev, userMessage]);

    try {
      await sendMessageStream(id, content, {
        onToken: (token) => {
          setStreamingContent((prev) => prev + token);
        },
        onDone: ({ message, interview: updatedInterview }) => {
          setMessages((prev) => [
            ...prev.filter((m) => m._id !== userMessage._id),
            { _id: `user-${Date.now()}`, sender: "user", content },
            message,
          ]);
          setStreamingContent("");
          setInterview(updatedInterview);
        },
        onError: (msg) => {
          setError(msg);
          setStreamingContent("");
        },
      });
    } catch (err) {
      setError(err.message || "Failed to send message");
      setStreamingContent("");
    } finally {
      setSending(false);
    }
  };

  if (loading) return <Loader text="Loading interview room..." />;

  if (error && !interview) {
    return (
      <div className="page">
        <p className="error">{error}</p>
        <Link to="/dashboard">
          <Button>Back to Dashboard</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="page interview-room">
      <div className="interview-room-header">
        <div>
          <h1>{interview.jobRole}</h1>
          <p>
            Difficulty: <strong>{interview.difficulty}</strong> · Status:{" "}
            <span className={`badge badge-${interview.status}`}>
              {interview.status}
            </span>
            {interview.resumeFileName && (
              <> · Resume: <strong>{interview.resumeFileName}</strong></>
            )}
          </p>
        </div>
        <Link to="/dashboard">
          <Button variant="secondary">Back</Button>
        </Link>
      </div>
      {error && <p className="error">{error}</p>}
      <ChatWindow
        messages={messages}
        onSend={handleSend}
        loading={sending}
        streamingContent={streamingContent}
        interviewCompleted={interview.status === "completed"}
      />
    </div>
  );
}
