import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatDate";

export default function InterviewCard({ interview }) {
  return (
    <Link to={`/interview/${interview._id}`} className="interview-card">
      <div className="interview-card-header">
        <h3>{interview.jobRole}</h3>
        <span className={`badge badge-${interview.status}`}>
          {interview.status}
        </span>
      </div>
      <p className="interview-meta">
        Difficulty: <strong>{interview.difficulty}</strong>
      </p>
      {interview.score != null && (
        <p className="interview-score">Score: {interview.score}/10</p>
      )}
      <p className="interview-date">{formatDate(interview.createdAt)}</p>
    </Link>
  );
}
