import api from "./axios";

export const createInterview = (formData) =>
  api.post("/interviews", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const getInterviews = () => api.get("/interviews");
export const getInterview = (id) => api.get(`/interviews/${id}`);
export const completeInterview = (id) => api.patch(`/interviews/${id}/complete`);
