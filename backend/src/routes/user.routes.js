const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/auth.controller");

router.put("/update", AuthController.update);
router.get('/profile', AuthController.findById);

module.exports = router;