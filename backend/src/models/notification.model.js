const db = require("../config/database");

const notificationModel = {
  getUserNotifications: async (userId) => {
    const sql = `
      SELECT n.*, p.question AS poll_name, p.created_by AS poll_user_id
FROM notifications AS n
    JOIN polls AS p ON n.id_poll = p.id
WHERE
    n.user_id = ?
ORDER BY n.created_at DESC;
    `;
    const [rows] = await db.query(sql, [userId]);
    return rows;
  },

  addNotification: async ({
    user_id,
    titre,
    message,
    is_read = 0,
    id_poll,
  }) => {
    const insertSql = `
    INSERT INTO notifications 
    (user_id, titre, message, is_read, created_at, id_poll)
    VALUES (?, ?, ?, ?, NOW(), ?)
  `;

    const [result] = await db.query(insertSql, [
      user_id,
      titre,
      message,
      is_read,
      id_poll,
    ]);

    const insertedId = result.insertId;
    const [rows] = await db.query(
      `SELECT n.*, p.question AS poll_name, p.created_by AS poll_user_id
FROM notifications AS n
    JOIN polls AS p ON n.id_poll = p.id
WHERE
    n.id = ?
ORDER BY n.created_at DESC`,
      [insertedId]
    );

    return rows[0]; 
  },

  markAsRead: async (notificationId) => {
    const sql = `UPDATE notifications SET is_read = 1 WHERE id =  ?`;
    const [result] = await db.query(sql, [notificationId]);
    return result.affectedRows;
  },
  markAllAsRead: async (UserId) => {
    const sql = `UPDATE notifications n join users u on n.user_id = u.id SET n.is_read = 1 WHERE u.id =  ?`;
    const [result] = await db.query(sql, [UserId]);
    return result.affectedRows;
  },

  deleteNotification: async (notificationId) => {
    const sql = `DELETE FROM notifications WHERE id = ?`;
    const [result] = await db.query(sql, [notificationId]);
    return result.affectedRows;
  },
  NotReadNotificationsCount: async (userId) => {
    const sql = `select count(*) as count FROM notifications WHERE user_id = ? and is_read = false`;
    const [result] = await db.query(sql, [userId]);
    return result[0].count
  },
};

module.exports = notificationModel;
