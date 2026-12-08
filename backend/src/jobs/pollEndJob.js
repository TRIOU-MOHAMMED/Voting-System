const cron = require("node-cron");
const {
  closeAndMarkNotified,
  getPollsToClose,
  getResults,
  getVotersEmails,
} = require("../services/poll.service");
const { sendPollResults } = require("../services/email.service");
const { addNotification, NotReadNotificationsCount } = require("../services/notification.service");

module.exports = (io) => {
  cron.schedule("* * * * *", async () => {
    console.log("Cron is running"); 

    const polls = await getPollsToClose();
    for (const poll of polls) {
      try {
        await closeAndMarkNotified(poll.poll_id);
        const results = await getResults(poll.poll_id);
        io.to(`poll-${poll.poll_id}`).emit("poll_closed", {
          pollId: poll.poll_id,
        });
         const notification = await addNotification({
           user_id: poll.creator_id,
           titre: "Sondage terminé",
           message: `Le sondage "${poll.question}" est terminé. Vous pouvez consulter les résultats.`,
           id_poll: poll.poll_id,
         });
        const count = await NotReadNotificationsCount(poll.creator_id);
        io.to(`user-${poll.creator_id}`).emit("poll_closed", {
          pollId: poll.poll_id,
          pollName: poll.question,
          results,
          notification,
          count,
        });

        const voterIds = poll.voter_ids
          ? poll.voter_ids.split(",").map((id) => Number(id))
          : [];
        voterIds.forEach(async (userId) => {
          const notification = await addNotification({
            user_id: userId,
            titre: "Sondage terminé",
            message: `Le sondage "${poll.question}" est terminé. Vous pouvez consulter les résultats.`,
            id_poll: poll.poll_id,
          });
          const count = await NotReadNotificationsCount(userId);
          io.to(`user-${userId}`).emit("poll_closed", {
            pollId: poll.poll_id,
            pollName: poll.question,
            results,
            notification,
            count,
          });
        });
        const voterEmails = await getVotersEmails(poll.poll_id);
        console.log("this emales",voterEmails);
        await sendPollResults(voterEmails, poll); 

        const creatorEmail = poll.creator_email; 
        await sendPollResults([creatorEmail], poll);

        console.log(`Poll ${poll.poll_id} closed & notifications sent`);
      } catch (err) {
        console.error("Poll close error:", err);
      }
    }
  });
};
