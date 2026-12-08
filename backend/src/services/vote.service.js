const Vote = require("../models/vote.model");
const Poll = require("../models/poll.model");

const VoteService = {
  vote: async ({ poll_id, user_id, option_selected }) => {
    if (!poll_id || !user_id || !option_selected) {
      throw new Error("Missing required fields");
    }

    const poll = await Poll.getById(poll_id);
    if (!poll) throw new Error("Poll not found");

    if (poll.status !== "active") {
      throw new Error("Poll is closed");
    }

    const existing = await Vote.findUserVote(poll_id, user_id);
    if (existing) {
      throw new Error("User has already voted");
    }

    const validOptions = [
      poll.option1,
      poll.option2,
      poll.option3,
      poll.option4
    ].filter(Boolean);

    if (!validOptions.includes(option_selected)) {
      throw new Error("Invalid option selected");
    }

    await Vote.create(poll_id, user_id, option_selected);

    return { message: "Vote submitted successfully" };
  }
  
};

module.exports = VoteService;
