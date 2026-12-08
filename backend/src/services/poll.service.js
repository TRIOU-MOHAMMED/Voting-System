const Poll = require("../models/poll.model");

const PollService = {
  create: async (data) => {
    const {
      question,
      option1,
      option2,
      option3,
      option4,
      end_time,
      duration,
      duration_unit,
      created_by,
    } = data;

    if (!question || !option1 || !option2 || !created_by) {
      throw new Error("Missing required fields");
    }

    let calculatedEndTime;

    if (duration && duration_unit) {
      const now = new Date();
      const durationInMinutes =
        duration_unit === "hours" ? duration * 60 : duration;
      calculatedEndTime = new Date(now.getTime() + durationInMinutes * 60000);
    } else if (end_time) {
      calculatedEndTime = new Date(end_time);
    } else {
      throw new Error("Either 'duration' OR 'end_time' must be provided");
    }

    if (calculatedEndTime <= new Date()) {
      throw new Error("End time must be in the future");
    }

    const result = await Poll.create({
      question,
      option1,
      option2,
      option3,
      option4,
      end_time: calculatedEndTime,
      created_by,
    });

    return {
      success: true,
      message: "Poll created successfully",
      poll_id: result.insertId,
      end_time: calculatedEndTime,
    };
  },

  getAll: async () => {
    const polls = await Poll.getAll();
    return { success: true, polls };
  },

  getById: async (id) => {
    const poll = await Poll.getById(id);
    if (!poll) {
      throw new Error("Poll not found");
    }
    return { success: true, poll };
  },

  getByUserId: async (userId) => {
    const polls = await Poll.getByUserId(userId);
    return { success: true, polls };
  },

  getActive: async () => {
    const polls = await Poll.getActive();
    return { success: true, polls };
  },

  getResults: async (pollId) => {
    const poll = await Poll.getById(pollId);
    if (!poll) {
      throw new Error("Poll not found");
    }

    const Vote = require("../models/vote.model");
    const voteCounts = await Vote.getVoteCounts(pollId);
    const totalVotes = await Vote.getTotalVotes(pollId);

    const options = [
      { name: poll.option1, value: poll.option1 },
      { name: poll.option2, value: poll.option2 },
      { name: poll.option3, value: poll.option3 },
      { name: poll.option4, value: poll.option4 },
    ].filter((opt) => opt.value);

    const results = options.map((opt) => {
      const voteData = voteCounts.find((v) => v.option_selected === opt.value);
      const count = voteData ? voteData.count : 0;
      const percentage =
        totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
      return {
        option: opt.value,
        votes: count,
        percentage,
      };
    });

    return {
      success: true,
      poll: {
        id: poll.id,
        question: poll.question,
        description: poll.description || null,
        end_time: poll.end_time,
        status: poll.status,
        created_at: poll.created_at,
      },
      results,
      totalVotes,
    };
  },
  checkVote: async (pollId, userId) => {
    const rows = await Poll.getVoted(pollId, userId);
    if (rows.length !== 0) {
      return true;
    }
    return false;
  },
  getPollsVoted: async (userId) => {
    const rows = await Poll.getPollVoted(userId);
    return rows;
  },
  getPollsToClose: async () => {
    const rows = await Poll.getPollsToClose();
    console.log(rows);
    return rows;
  },
  closeAndMarkNotified: async (pollId) => {
    await Poll.closeAndMarkNotified(pollId);
  },
  getVotersEmails: async (pollId) => {
    const rows = await Poll.getVotersEmails(pollId);
    return rows.map((r) => r.email);
  },
  getRecentActivity: async (userId) => {
    const rows = await Poll.getRecentActivity(userId);
    return rows;
  },
  getStatistic: async (userId) => {
    const stats = await Poll.getStatistic(userId);
    return stats;
  },
  getUserPollsActivity: async (userId) => {
    const polls = await Poll.getUserRelatedPolls(userId);
    return polls;
  },
};

module.exports = PollService;
