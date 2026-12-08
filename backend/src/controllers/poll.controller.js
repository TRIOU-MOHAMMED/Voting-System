const PollService = require("../services/poll.service");

exports.createPoll = async (req, res, next) => {
  try {
    const pollData = {
      ...req.body,
      created_by: req.user.id,
    };

    const result = await PollService.create(pollData);

    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

exports.getAllPolls = async (req, res, next) => {
  try {
    const result = await PollService.getAll();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

exports.getPollById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await PollService.getById(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

exports.getMyPolls = async (req, res, next) => {
  try {
    const result = await PollService.getByUserId(req.user.id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

exports.getActivePolls = async (req, res, next) => {
  try {
    const result = await PollService.getActive();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

exports.getPollResults = async (req, res, next) => {
  try {
    const { id } = req.params;

    const pollResponse = await PollService.getById(id);
    const poll = pollResponse.poll;

    const isOwner = poll.created_by === req.user.id;
    const isClosed = poll.status === "closed";

    if (!isOwner && !isClosed) {
      const hasVoted = await PollService.checkVote(id, req.user.id);

      if (!hasVoted) {
        return res.status(403).json({
          success: false,
          error: "You must vote on this poll to view live results",
        });
      }
    }

    const result = await PollService.getResults(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

exports.getPollResultsAsync = async (req, res) => {
  const pollId = req.params.id;
  const { option } = req.body;
  try {
    await db.vote(pollId, option, req.user.id);
    const results = await getPollResults(pollId);
    const io = req.app.get("io");
    broadcastPollUpdate(io, pollId, results);
    res.json({ success: true, results });
  } catch (err) {
    next(error);
  }
};

exports.checkpollVoted = async (req, res, next) => {
  const userId = req.user.id;
  const pollId = req.params.id;
  try {
    const response = await PollService.checkVote(pollId, userId);
    res.json({ voted: response });
  } catch (err) {
    next(error);
  }
};
exports.getPollVoted = async (req, res, next) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = req.user.id;

    const result = await PollService.getPollsVoted(userId);

    return res.status(200).json({
      success: true,
      polls: result,
    });
  } catch (err) {
    console.error("getPollVoted error:", err);
    next(err); 
  }
};
exports.getRecentActivity = async (req, res, next) => {
  try {
    const userId = req.user.id; 
    const polls = await PollService.getRecentActivity(userId);
    res.json({ polls });
  } catch (error) {
    console.error("Error fetching recent activity:", error);
    next(error);
  }
};

exports.getStatistic = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const stats = await PollService.getStatistic(userId);
    return res.json({ success: true, statistics: stats });
  } catch (error) {
    console.error("Error fetching statistics:", error);
    next(error);
  }
};

exports.getUserPollsActivity = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const polls = await PollService.getUserPollsActivity(userId);
    res.json({
      success: true,
      polls,
    });
  } catch (error) {
    next(error);
  }
};

