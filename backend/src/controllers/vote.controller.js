const PollService = require("../services/poll.service");
const { broadcastPollUpdate } = require("../services/realTime.service");
const VoteService = require("../services/vote.service");

exports.vote = async (req, res, next) => {
  try {
    const result = await VoteService.vote({
      ...req.body,
      user_id: req.user.id
    });
    
    const io = req.app.get("io");
    const data = await PollService.getResults(req.body.poll_id);
    const poll = await PollService.getById(req.body.poll_id);
     broadcastPollUpdate(io, req.body.poll_id, data.results, poll);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};
