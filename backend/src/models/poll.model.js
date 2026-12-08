const db = require("../config/database");

const Poll = {
  create: async (data) => {
    const {
      question,
      option1,
      option2,
      option3,
      option4,
      end_time,
      created_by,
    } = data;
    const sql =
      "INSERT INTO polls (question , option1 , option2, option3, option4, end_time, created_by) VALUES (?, ?, ?, ?, ?, ?, ?);";
    const [result] = await db.query(sql, [
      question,
      option1,
      option2,
      option3 ?? null,
      option4 ?? null,
      end_time,
      created_by,
    ]);
    return result;
  },

  getById: async (id) => {
    const sql = "SELECT * FROM polls WHERE id = ?";
    const [rows] = await db.query(sql, [id]);
    return rows[0];
  },

  getAll: async () => {
    const sql = "SELECT * FROM polls ORDER BY created_at DESC";
    const [rows] = await db.query(sql);
    return rows;
  },

  getByUserId: async (userId) => {
    const sql =
      "SELECT * FROM polls WHERE created_by = ? ORDER BY created_at DESC";
    const [rows] = await db.query(sql, [userId]);
    return rows;
  },

  getActive: async () => {
    const sql =
      "SELECT p.*,count(v.id) as total_votes FROM polls p left join votes v on v.poll_id = p.id WHERE end_time > NOW() AND status = 'active' group by p.id ORDER BY p.created_at DESC";
    const [rows] = await db.query(sql);
    return rows;
  },
  getVoted: async (pollId, userId) => {
    const sql = "SELECT * FROM votes WHERE poll_id = ? AND user_id = ?";
    const [rows] = await db.query(sql, [pollId, userId]);
    return rows;
  },
  getPollVoted: async (userId) => {
    const sql = `SELECT p.*,
              COUNT(v_all.id) AS total_votes
              FROM polls p JOIN votes v_user 
              ON v_user.poll_id = p.id AND v_user.user_id = ?
              LEFT JOIN votes v_all  ON v_all.poll_id = p.id
              GROUP BY p.id`;
    const [rows] = await db.query(sql, [userId]);
    return rows;
  },
  getPollsToClose: async () => {
    const sql = `SELECT 
      p.id AS poll_id,
      p.question,
      p.created_by AS creator_id,
      u.email AS creator_email, 
      GROUP_CONCAT(v.user_id) AS voter_ids
    FROM polls p
    INNER JOIN users u ON p.created_by = u.id 
    LEFT JOIN votes v ON v.poll_id = p.id
    WHERE p.end_time <= NOW()
      AND p.status = 'active'
      AND p.notified = FALSE
    GROUP BY p.id, u.email
  `;
    const [rows] = await db.query(sql);
    return rows;
  },
  closeAndMarkNotified: async (pollId) => {
    await db.query(
      `UPDATE polls
    SET status = 'closed', notified = TRUE
    WHERE id = ? AND notified = FALSE`,
      [pollId]
    );
  },
  getVotersEmails: async (pollId) => {
    const [rows] = await db.query(
      `
    SELECT DISTINCT u.email
    FROM users u
    JOIN votes v ON v.user_id = u.id
    WHERE v.poll_id = ?
  `,
      [pollId]
    );
    return rows;
  },
  getRecentActivity: async (userId) => {
    const sql = `
   SELECT 
    p.*,
    COUNT(v_all.id) AS total_votes
FROM polls p
LEFT JOIN votes v_user ON p.id = v_user.poll_id AND v_user.user_id = 18
LEFT JOIN votes v_all ON p.id = v_all.poll_id
WHERE p.created_by = 18 OR v_user.user_id = 18
GROUP BY p.id
ORDER BY GREATEST(p.created_at, IFNULL(MAX(v_user.voted_at), 0)) DESC
LIMIT 3;
  `;
    const [rows] = await db.query(sql, [userId, userId]);
    return rows;
  },
  getStatistic: async (userId) => {
    const sql = `
      SELECT
          COUNT(DISTINCT p.id) AS totalPolls,
          SUM(CASE WHEN p.status = 'active' THEN 1 ELSE 0 END) AS activePolls,
          COUNT(v.id) AS totalVotes
      FROM polls p
      LEFT JOIN votes v ON p.id = v.poll_id
      WHERE p.created_by = ?
    `;
    const [rows] = await db.query(sql, [userId]);
    return rows[0];
  },
  getUserRelatedPolls: async (userId) => {
    const sql = `
      SELECT 
        p.id,
        p.question,
        p.status,
        p.created_at,
        p.created_by,
        COUNT(v2.id) AS total_votes
      FROM polls p
      LEFT JOIN votes v1 ON p.id = v1.poll_id AND v1.user_id = ?
      LEFT JOIN votes v2 ON p.id = v2.poll_id
      WHERE p.created_by = ? OR v1.user_id = ?
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `;

    const [rows] = await db.query(sql, [userId, userId, userId]);
    return rows;
  },
};
module.exports = Poll;
