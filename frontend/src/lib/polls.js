import api from "./api";

export const getvotedpolls = () => api.get(`/polls/my-votes`);
export const createPoll = (data) => api.post("/polls/create", data);
export const getAllPolls = () => api.get("/polls");
export const getUserPollsActivity = () => api.get("/polls/my-activity");
export const getActivePolls = () => api.get("/polls/active");
export const getStatistic = () => api.get(`/polls/my-stats`);
export const getPollById = (id) => api.get(`/polls/${id}`);
export const getMyPolls = () => api.get("/polls/my");
export const getPollResults = (id) => api.get(`/polls/${id}/results`);
export const checkVote = (id) => api.get(`/polls/${id}/status`);
export const getMyVotes = () => api.get(`/polls/my-votes`);
export const getRecentActivity = () => api.get(`/polls/recent-activity`);



