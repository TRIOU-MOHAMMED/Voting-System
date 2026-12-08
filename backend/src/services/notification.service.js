const notification = require("../models/notification.model");

const notificationsService = {
  getUserNotifications: async (userId) => {
    console.log("from service:", userId);
    const notifications = await notification.getUserNotifications(userId);
    return { success: true, notifications };
  },
  addNotification: async (data) => {
    const n = await notification.addNotification(data);
    return n;
  },

  markAsRead: async (notificationId) => {
    const result = await notification.markAsRead(notificationId);
    return { success: result > 0 };
  },
  markAllAsRead: async (UserId) => {
    const result = await notification.markAllAsRead(UserId);
    return { success: result > 0 };
  },

  deleteNotification: async (notificationId) => {
    const result = await notification.deleteNotification(notificationId);
    return { success: result > 0 };
  },
  NotReadNotificationsCount: async (userId) => {
    const result = await notification.NotReadNotificationsCount(userId);
    return result;
  },
};

module.exports = notificationsService;
