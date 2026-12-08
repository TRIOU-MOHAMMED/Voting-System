const express = require("express");
const router = express.Router();
const pollController = require("../controllers/poll.controller");

router.post("/create", pollController.createPoll);
router.get("/", pollController.getAllPolls);
router.get("/active", pollController.getActivePolls);
router.get("/my", pollController.getMyPolls);
router.get("/my-votes", pollController.getPollVoted);
router.get("/recent-activity", pollController.getRecentActivity);
router.get("/my-activity", pollController.getUserPollsActivity);
router.get("/my-stats", pollController.getStatistic);
router.get("/my/:id", pollController.getPollResultsAsync);
router.get("/:id/results", pollController.getPollResults);
router.get("/:id", pollController.getPollById);
router.get("/:id/status", pollController.checkpollVoted);




module.exports = router;