import api from "./api";

export const getUserNotifications = () => api.get(`/notifications/`);
export const MarkNotificationAsRead = (id) => api.put(`/notifications/${id}/read`);
export const MarkAllNotificationAsRead = () =>api.put(`/notifications/read_all`);
export const DeleteNotification = (id) => api.delete(`/notifications/${id}`);
export const NotReadNotificationsCount = () => api.get(`/notifications/unread-count`);
