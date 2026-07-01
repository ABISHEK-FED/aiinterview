import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getInterviews } from "../api/interviewApi";
import InterviewList from "../components/interview/InterviewList";
import Loader from "../components/ui/Loader";
import Button from "../components/ui/Button";

export default function Dashboard() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const { data } = await getInterviews();
        setInterviews(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load interviews");
      } finally {
        setLoading(false);
      }
    };
    fetchInterviews();
  }, []);

  if (loading) return <Loader text="Loading interviews..." />;

  return (
    <div className="page dashboard">
      <div className="page-header">
        <h1>Your Interviews</h1>
        <Link to="/interview/new">
          <Button>New Interview</Button>
        </Link>
      </div>
      {error && <p className="error">{error}</p>}
      <InterviewList interviews={interviews} />
    </div>
  );
}
