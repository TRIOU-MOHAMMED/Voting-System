const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const { sendVerificationCode } = require("./email.service");

const verificationCodes = new Map();

const AuthService = {
  sendVerificationCode: async ({ email }) => {
    if (!email) {
      throw new Error("Email is required");
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = Date.now() + 10 * 60 * 1000;
    verificationCodes.set(email, { code, expiresAt });
    await sendVerificationCode(email, code);
    return { success: true };
  },

  register: async ({ username, email, password, code }) => {
    const record = verificationCodes.get(email);
    if (!record || record.code !== code || record.expiresAt < Date.now()) {
      throw new Error("Invalid or expired verification code");
    }

    const existing = await User.findByEmail(email);
    if (existing) {
      throw new Error("Email already registered");
    }

    const hash = await bcrypt.hash(password, 10);
    await User.create(username, email, hash);
    verificationCodes.delete(email);
    return { message: "User registered successfully" };
  },

  login: async ({ email, password }) => {
        const user = await User.findByEmail(email);
        if (!user) throw new Error("User not found");

        const match = await bcrypt.compare(password, user.password);
        if (!match) throw new Error("Incorrect password");

        const token = generateToken(user.id, user.role);
        return { token, user };
    },

    update: async ({ username, email, oldPass, newPass, id }) => {

    const user = await User.findById(id);
    if (!user) throw new Error("User not found");

    const newUsername = username || user.username;
    const newEmail = email || user.email;

    let newPassword = user.password;

    if (oldPass && newPass) {
      const validOld = await bcrypt.compare(oldPass, user.password);
      if (!validOld) throw new Error("Old password is incorrect");

      newPassword = await bcrypt.hash(newPass, 10);
    }

    await User.updateProfile(id, newUsername, newEmail, newPassword);

    return { message: "Profile updated successfully" };
  },

  findById: async (id) => {
        const user = await User.findById(id);
        
        if (!user) throw new Error("User not found");

        const { password, ...userWithoutPassword } = user;

        return { 
            success: true, 
            user: userWithoutPassword 
        };
    }
};

module.exports = AuthService;
