import http from "node:http";
import app from "./app.js";
import env from "./config/env.js";
import { connectDb } from "./config/db.js";
import { initializeRealtime } from "./shared/events/realtime.js";

const startServer = async () => {
  try {
    await connectDb(env.mongoUri);

    const server = http.createServer(app);
    initializeRealtime(server, env.clientOrigins);

    server.listen(env.port, () => {
      console.log(`API listening on port ${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
};

startServer();