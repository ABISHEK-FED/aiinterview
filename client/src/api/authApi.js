import api from "./axios";

export const register = (data) => api.post("/auth/register");
export const login = (data) => api.post("/auth/login");
export const getMe = () => api.get("/auth/me");
