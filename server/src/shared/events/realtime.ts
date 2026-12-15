import { Server } from "socket.io";
import type { Server as HttpServer } from "node:http";

let io: Server | undefined;

const initializeRealtime = (
  httpServer: HttpServer,
  allowedOrigins: string[],
) => {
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

const emitEvent = (eventName: string, payload: unknown) => {
  if (!io) return;
  io.emit(eventName, payload);
};

export { initializeRealtime, emitEvent };
