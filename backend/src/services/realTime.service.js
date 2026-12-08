module.exports.broadcastPollUpdate = (io, pollId, results,poll) => {
    io.to(`poll-${pollId}`).emit("poll_updated", {
      pollId,
      results,
      poll,
    });
};
