import InterviewCard from "./InterviewCard";
import EmptyState from "../ui/EmptyState";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

export default function InterviewList({ interviews }) {
  if (!interviews.length) {
    return (
      <EmptyState
        title="No interviews yet"
        description="Start your first mock interview to practice."
        action={
          <Link to="/interview/new">
            <Button>Start Interview</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="interview-list">
      {interviews.map((interview) => (
        <InterviewCard key={interview._id} interview={interview} />
      ))}
    </div>
  );
}
