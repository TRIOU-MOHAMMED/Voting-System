import api from "./api";

export const login = (data) => api.post("/auth/login", data);
export const register = (data) => api.post("/auth/register", data);
export const sendVerificationCode = (email) => api.post("/auth/send-code", { email });
export const getProfile = () => api.get("/user/profile");
export const updateProfile = (data) => api.put("/user/update", data);
