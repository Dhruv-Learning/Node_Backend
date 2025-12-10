//server.js

const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./config/db");
connectDB();

const authRoutes = require("./Routes/authRoute");
const chatRoutes = require("./Routes/chatRoute");
const userRoutes = require("./Routes/UserRoute");
const messageRoutes = require("./Routes/messageRoute");

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/auth", authRoutes);
app.use("/chat", chatRoutes);
app.use("/users", userRoutes);
app.use("/messages", messageRoutes);

// SOCKET STORAGE
let onlineUsers = {};

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

// SOCKET.IO
io.on("connection", (socket) => {
  console.log("Socket Connected:", socket.id);

  // user joins
  socket.on("addUser", (userId) => {
    onlineUsers[userId] = socket.id;
    io.emit("onlineUsers", onlineUsers);
  });

  // typing event
  socket.on("typing", ({ senderId, receiverId }) => {
    const receiverSocket = onlineUsers[receiverId];
    if (receiverSocket) {
      io.to(receiverSocket).emit("typing", { senderId });
    }
  });

  // send message
  socket.on("sendMessage", ({ senderId, receiverId, message }) => {
    const receiverSocket = onlineUsers[receiverId];

    if (receiverSocket) {
      io.to(receiverSocket).emit("receiveMessage", {
        senderId,
        message,
        status: "sent",
        time: new Date(),
      });
    }
  });

  // delivered
  socket.on("delivered", ({ messageId, receiverId }) => {
    const receiverSocket = onlineUsers[receiverId];
    if (receiverSocket) {
      io.to(receiverSocket).emit("delivered", { messageId });
    }
  });

  // seen
  socket.on("seen", ({ messageId, receiverId }) => {
    const receiverSocket = onlineUsers[receiverId];
    if (receiverSocket) {
      io.to(receiverSocket).emit("seen", { messageId });
    }
  });

  // disconnect
  socket.on("disconnect", () => {
    for (let id in onlineUsers) {
      if (onlineUsers[id] === socket.id) delete onlineUsers[id];
    }
    io.emit("onlineUsers", onlineUsers);
    console.log("User disconnected");
  });
});

server.listen(5000, () => console.log("Server running on 5000"));