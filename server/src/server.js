const http = require("http");
const app = require("./app");
const env = require("./config/env");
const { connectDb } = require("./config/db");
const { initializeRealtime } = require("./shared/events/realtime");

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
