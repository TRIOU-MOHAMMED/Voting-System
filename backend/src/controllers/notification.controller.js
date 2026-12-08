const notificationsService = require("../services/notification.service");

const notificationsController = {
  getUserNotifications: async (req, res) => {
    try {
      const userId = req.user.id;
      const result = await notificationsService.getUserNotifications(userId);

      return res.status(200).json(result);
    } catch (error) {
      console.error("Error getting notifications:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to get notifications",
      });
    }
  },

  addNotification: async (req, res) => {
    try {
      const data = req.body;

      const result = await notificationsService.addNotification(data);

      return res.status(201).json(result);
    } catch (error) {
      console.error("Error adding notification:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to add notification",
      });
    }
  },

  markAsRead: async (req, res) => {
    try {
      const { notificationId } = req.params;
      const result = await notificationsService.markAsRead(notificationId);

      return res.status(200).json(result);
    } catch (error) {
      console.error("Error marking notification as read:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to mark notification as read",
      });
    }
  },
  markAllAsRead: async (req, res) => {
    try {
      const userId = req.user.id;
      const result = await notificationsService.markAllAsRead(userId);
      return res.status(200).json(result);
    } catch (error) {
      console.error("Error marking notification as read:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to mark notification as read",
      });
    }
  },

  deleteNotification: async (req, res) => {
    try {
      const { notificationId } = req.params;

      const result = await notificationsService.deleteNotification(
        notificationId
      );

      return res.status(200).json(result);
    } catch (error) {
      console.error("Error deleting notification:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to delete notification",
      });
    }
  },
  NotReadNotificationsCount: async (req, res, next) => {
    try {
      const id = req.user.id; 
      const count = await notificationsService.NotReadNotificationsCount(id);

      return res.json({ count });
    } catch (error) {
      console.error("Error fetching unread notifications count:", error);
      next(error); 
    }
  },
};

module.exports = notificationsController;
