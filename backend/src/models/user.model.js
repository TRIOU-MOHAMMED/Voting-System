const db = require("../config/database");

const User = {
  create: async (username, email, password) => {
    const sql =
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    const [result] = await db.query(sql, [username, email, password]);
    return result;
  },

  findByEmail: async (email) => {
    const sql = "SELECT * FROM users WHERE email = ?";
    const [rows] = await db.query(sql, [email]);
    return rows[0];
  },

  findById: async (id) => {
    const sql = "SELECT * FROM users WHERE id = ?";
    const [rows] = await db.query(sql, [id]);
    return rows[0];
  },

  updateProfile: async (id, username, email, password) => {
    const sql = `UPDATE users SET username = ?, email = ?, password = ? WHERE id = ?`;
    const [result] = await db.query(sql, [username, email, password, id]);
    return result;
  },
  findByGoogleId: async (googleId) => {
    const sql = "SELECT * FROM users WHERE google_id = ?";
    const [rows] = await db.query(sql, [googleId]);
    return rows[0];
  },

  createWithGoogle: async (username, email, googleId) => {
    const randomPassword = require("crypto").randomBytes(32).toString("hex");
    const sql =
      "INSERT INTO users (username, email, password, google_id) VALUES (?, ?, ?, ?)";
    const [result] = await db.query(sql, [
      username,
      email,
      randomPassword,
      googleId,
    ]);
    return result;
  },

  linkGoogleAccount: async (id, googleId) => {
    const sql = "UPDATE users SET google_id = ? WHERE id = ?";
    const [result] = await db.query(sql, [googleId, id]);
    return result;
  },
};

module.exports = User;
