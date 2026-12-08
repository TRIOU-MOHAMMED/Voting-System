const express = require("express");
const notificationsController  = require("../controllers/notification.controller");
const router = express.Router();

router.get("/", notificationsController.getUserNotifications);
router.post("/", notificationsController.addNotification);
router.put("/:notificationId/read", notificationsController.markAsRead);
router.put("/read_all", notificationsController.markAllAsRead);
router.get("/unread-count", notificationsController.NotReadNotificationsCount);
router.delete("/:notificationId", notificationsController.deleteNotification);
module.exports = router;
