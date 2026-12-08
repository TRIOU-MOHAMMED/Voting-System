const db = require('../config/database')

const Vote = {

  create: async (poll_id, user_id, option_selected) => {
    const sql = `
      INSERT INTO votes (poll_id, user_id, option_selected)
      VALUES (?, ?, ?)
    `;
    const [result] = await db.query(sql, [
      poll_id,
      user_id,
      option_selected
    ]);

    return result;
  },

  findUserVote: async (poll_id, user_id) => {
    const sql = `
      SELECT * FROM votes
      WHERE poll_id = ? AND user_id = ?
    `;
    const [rows] = await db.query(sql, [poll_id, user_id]);
    return rows[0];
  },

  getVoteCounts: async (poll_id) => {
    const sql = `
      SELECT option_selected, COUNT(*) as count
      FROM votes
      WHERE poll_id = ?
      GROUP BY option_selected
    `;
    const [rows] = await db.query(sql, [poll_id]);
    return rows;
  },

  getTotalVotes: async (poll_id) => {
    const sql = `
      SELECT COUNT(*) as total
      FROM votes
      WHERE poll_id = ?
    `;
    const [rows] = await db.query(sql, [poll_id]);
    return rows[0]?.total || 0;
  }

}

module.exports = Vote;