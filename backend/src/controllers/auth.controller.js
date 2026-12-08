const AuthService = require("../services/auth.service");

const User = require("../models/user.model");
const bcrypt = require("bcryptjs"); 
const jwt = require("jsonwebtoken");

const authController = {
  sendVerificationCode: async (req, res, next) => {
    try {
      const result = await AuthService.sendVerificationCode(req.body);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  },
  findById: async (req, res, next) => {
    try {
      const result = await AuthService.findById(req.user.id);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  },
  update: async (req, res, next) => {
    try {
      const result = await AuthService.update({
        ...req.body,
        id: req.user.id,
      });

      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  },
  register: async (req, res, next) => {
    try {
      const result = await AuthService.register(req.body);
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  },

  login: async (req, res, next) => {
    try {
      const result = await AuthService.login(req.body);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  },
  googleCallback: async (req, res) => {
    try {
      const user = req.user;
      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
          username: user.username,
          role: user.role,
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );
      res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}`);
    } catch (error) {
      console.error("Google callback error:", error);
      res.redirect(`${process.env.FRONTEND_URL}/login?error=token_failed`);
    }
  },
};

module.exports = authController;
