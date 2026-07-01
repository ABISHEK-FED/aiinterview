import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

export default function Home() {
  return (
    <section className="hero">
      <h1>AI Interviewer</h1>
      <p>
        Practice technical interviews with an AI-powered interviewer.
        Choose your role, pick a difficulty, and get instant feedback.
      </p>
      <div className="hero-actions">
        <Link to="/register">
          <Button>Get Started</Button>
        </Link>
        <Link to="/login">
          <Button variant="secondary">Login</Button>
        </Link>
      </div>
    </section>
  );
}
