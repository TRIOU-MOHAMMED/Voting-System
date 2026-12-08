const express = require("express");
const router = express.Router();
const VoteController = require("../controllers/vote.controller");

router.post("/vote", VoteController.vote);

module.exports = router;
