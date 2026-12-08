import api from "./api";

export const vote = (data) => api.post("/votes/vote", data);
