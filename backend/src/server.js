const app = require("./app");
const http = require("http");
const { Server } = require("socket.io");
const config = require("./config/env");
const startPollScheduler = require('./jobs/pollEndJob')

const server = http.createServer(app);



const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
  transports: ["websocket", "polling"], 
});

io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);

  socket.on("joinPoll", (pollId) => {
    socket.join(`poll-${pollId}`);
    console.log(`Client ${socket.id} joined poll-${pollId}`);
  });

    socket.on("registerUser", (userId) => {
      socket.join(`user-${userId}`);
      console.log(`User ${userId} joined their private room: user-${userId}`);
    });

  socket.on("leavePoll", (pollId) => {
    socket.leave(`poll-${pollId}`);
    console.log(`Client ${socket.id} left poll-${pollId}`);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

app.set("io", io);
startPollScheduler(io);

const PORT = config.port || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
