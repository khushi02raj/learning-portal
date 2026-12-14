const { Server } = require("socket.io");

let io;

const initializeRealtime = (httpServer, allowedOrigins) => {
  io = new Server(httpServer, {
    cors: {
      origin: allowedOrigins,
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    socket.on("disconnect", () => {
      // Connection cleanup can be added here later.
    });
  });

  return io;
};

const emitEvent = (eventName, payload) => {
  if (!io) return;
  io.emit(eventName, payload);
};

module.exports = { initializeRealtime, emitEvent };
