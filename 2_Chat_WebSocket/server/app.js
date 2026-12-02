import { Server } from "socket.io";
import express from "express";

const app = express();

const PORT = process.env.PORT || 3001;

const httpServer = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

const io = new Server(httpServer, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  console.log(`User ${socket.id} connected`);

  socket.emit("message", "Welcome to the chat");

  socket.broadcast.emit(
    "message",
    `User ${socket.id.substring(0, 5)} connected`,
  );

  socket.on("disconnect", () => {
    socket.broadcast.emit(
      "message",
      `User ${socket.id.substring(0, 5)} disconnected`,
    );
  });

  socket.on("activity", (name) => {
    socket.broadcast.emit("activity", name);
  });

  socket.on("message", (data) => {
    io.emit("message", `${socket.id.substring(0, 5)}: ${data}`);
  });
});
