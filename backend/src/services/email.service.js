const { transporter } = require("../utils/mailter");

const sendPollResults = async (emails, poll) => {
  console.log("this pollhhhh", poll);
  if (!emails || emails.length === 0) return;

  const subject = "📊 Résultats du sondage disponibles !";
  const resultsUrl = `http://localhost:3000/results/${poll.poll_id}`;
  const message = `
Bonjour,

Le sondage "${poll.question}" est terminé.

Voir les résultats ici : ${resultsUrl}

Merci,
VoteFlow
`;

  for (const email of emails) {
    try {
      await transporter.sendMail({
        from: `"VoteFlow" <${process.env.EMAIL_USER}>`,
        to: email,
        subject,
        text: message,
      });
      console.log("Email envoyé à", email);
    } catch (error) {
      console.error("Erreur d’envoi à", email, error.message);
    }
  }
};

const sendVerificationCode = async (email, code) => {
  console.log(process.env.EMAIL_USER);
  await transporter.sendMail({
    from: `"VoteFlow" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Verify your VoteFlow account",
    text: `Your verification code is: ${code}`,
  });
};

module.exports = { transporter, sendPollResults, sendVerificationCode };
