const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const session = require("express-session");
const passport = require("./config/passport"); 
const config = require("./config/env");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: config.clientUrl,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "your-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

app.use("/api/auth", require("./routes/auth.routes"));

const authMiddleware = require("./middlewares/auth.middleware");
app.use("/api/polls", authMiddleware, require("./routes/poll.routes"));
app.use("/api/user", authMiddleware, require("./routes/user.routes"));
app.use("/api/votes", authMiddleware, require("./routes/vote.routes"));
app.use(
  "/api/notifications",
  authMiddleware,
  require("./routes/notification.route")
);


app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
  });
});

module.exports = app;