import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createInterview } from "../../api/interviewApi";
import { JOB_ROLES, DIFFICULTY_LEVELS } from "../../utils/constants";
import Button from "../ui/Button";

export default function InterviewSetup() {
  const [jobRole, setJobRole] = useState(JOB_ROLES[0]);
  const [difficulty, setDifficulty] = useState("medium");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setResume(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("jobRole", jobRole);
      formData.append("difficulty", difficulty);
      if (resume) formData.append("resume", resume);

      const { data } = await createInterview(formData);
      navigate(`/interview/${data.interview._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to start interview");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="interview-setup" onSubmit={handleSubmit}>
      <h2>Start New Interview</h2>
      {error && <p className="error">{error}</p>}

      <div className="form-group">
        <label htmlFor="jobRole">Job Role</label>
        <select
          id="jobRole"
          value={jobRole}
          onChange={(e) => setJobRole(e.target.value)}
        >
          {JOB_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="difficulty">Difficulty</label>
        <select
          id="difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          {DIFFICULTY_LEVELS.map((level) => (
            <option key={level.value} value={level.value}>
              {level.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="resume">Resume (optional)</label>
        <input
          id="resume"
          type="file"
          accept=".pdf,.txt"
          onChange={handleFileChange}
          className="file-input"
        />
        <p className="form-hint">
          Upload PDF or TXT. AI will ask personalized questions from your resume.
        </p>
        {resume && <p className="file-selected">Selected: {resume.name}</p>}
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? "Starting interview..." : "Start Interview"}
      </Button>
    </form>
  );
}
